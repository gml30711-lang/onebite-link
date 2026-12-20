import { lookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";

export type OpenGraph = {
  /** 사용자가 요청한 링크 주소 */
  url: string;
  title: string;
  description: string;
  /** 썸네일 이미지의 절대 주소. 없으면 빈 문자열 */
  thumbnail: string;
};

/** 가져올 수 없는 주소일 때 던지는 에러 */
export class BlockedUrlError extends Error {}

const TIMEOUT_MS = 8000;
const MAX_BYTES = 2 * 1024 * 1024;
const MAX_REDIRECTS = 5;

// 서버를 통해 내부망에 접근하지 못하도록 막는 주소 대역
const blocked = new BlockList();
for (const [network, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["224.0.0.0", 3],
] as const) {
  blocked.addSubnet(network, prefix, "ipv4");
}

// IPv6 는 공인 대역(2000::/3)만 허용
const publicV6 = new BlockList();
publicV6.addSubnet("2000::", 3, "ipv6");

export function parseHttpUrl(value: string, base?: URL) {
  try {
    const url = new URL(value, base);
    return url.protocol === "http:" || url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

async function assertPublicHost(url: URL) {
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const addresses = isIP(host)
    ? [{ address: host, family: isIP(host) }]
    : await lookup(host, { all: true });
  const isPrivate = addresses.some(({ address, family }) =>
    family === 6 ? !publicV6.check(address, "ipv6") : blocked.check(address, "ipv4"),
  );
  if (isPrivate) throw new BlockedUrlError("접근할 수 없는 주소입니다.");
}

/** 리다이렉트할 때마다 주소를 다시 검사하면서 HTML 응답을 받아옴 */
async function fetchPage(start: URL) {
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  let url = start;

  for (let count = 0; count <= MAX_REDIRECTS; count++) {
    await assertPublicHost(url);
    const response = await fetch(url, {
      redirect: "manual",
      signal,
      headers: {
        accept: "text/html,application/xhtml+xml",
        "accept-language": "ko-KR,ko;q=0.9,en;q=0.8",
        "user-agent": "Mozilla/5.0 (compatible; OneBiteLinkBot/1.0)",
      },
    });

    const location = response.headers.get("location");
    if (response.status >= 300 && response.status < 400 && location) {
      await response.body?.cancel();
      const next = parseHttpUrl(location, url);
      if (!next) throw new BlockedUrlError("접근할 수 없는 주소입니다.");
      url = next;
      continue;
    }

    const type = response.headers.get("content-type") ?? "";
    if (!response.ok || !type.includes("html")) {
      await response.body?.cancel();
      throw new Error(`HTML 문서를 가져오지 못했습니다. (${response.status})`);
    }
    return { response, url };
  }

  throw new Error("리다이렉트가 너무 많습니다.");
}

/** 앞부분만 읽고, 문서에 적힌 문자 인코딩(EUC-KR 등)으로 해석 */
async function readHtml(response: Response) {
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = response.body?.getReader();
  while (reader && size < MAX_BYTES) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.length;
  }
  await reader?.cancel();

  const buffer = Buffer.concat(chunks);
  const charset =
    /charset=["']?([\w-]+)/i.exec(response.headers.get("content-type") ?? "")?.[1] ??
    /<meta[^>]+charset=["']?([\w-]+)/i.exec(buffer.subarray(0, 4096).toString("latin1"))?.[1];
  try {
    return new TextDecoder(charset ?? "utf-8").decode(buffer);
  } catch {
    return new TextDecoder().decode(buffer);
  }
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  middot: "·",
  ndash: "–",
  mdash: "—",
  hellip: "…",
};

function decodeEntities(text: string) {
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
    if (entity[0] !== "#") return ENTITIES[entity.toLowerCase()] ?? match;
    const hex = entity[1].toLowerCase() === "x";
    const code = parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
    return code <= 0x10ffff ? String.fromCodePoint(code) : match;
  });
}

function clean(text: string | undefined) {
  return decodeEntities(text ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseOpenGraph(html: string, pageUrl: URL) {
  const source = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/gi, "");
  const meta = new Map<string, string>();

  for (const [tag] of source.matchAll(/<meta\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)) {
    const attributes: Record<string, string> = {};
    for (const [, name, double, single, bare] of tag.matchAll(
      /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g,
    )) {
      attributes[name.toLowerCase()] = double ?? single ?? bare;
    }
    const key = (attributes.property ?? attributes.name)?.toLowerCase();
    const content = clean(attributes.content);
    if (key && content && !meta.has(key)) meta.set(key, content);
  }

  const pick = (...keys: string[]) => keys.map((key) => meta.get(key)).find(Boolean) ?? "";
  const image = pick("og:image", "og:image:url", "og:image:secure_url", "twitter:image");

  return {
    title:
      pick("og:title", "twitter:title") || clean(/<title[^>]*>([^<]*)<\/title>/i.exec(source)?.[1]),
    description: pick("og:description", "twitter:description", "description"),
    thumbnail: image ? (parseHttpUrl(image, pageUrl)?.href ?? "") : "",
  };
}

export async function getOpenGraph(target: URL): Promise<OpenGraph> {
  const { response, url } = await fetchPage(target);
  return { url: target.href, ...parseOpenGraph(await readHtml(response), url) };
}
