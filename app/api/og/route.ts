import type { NextRequest } from "next/server";
import { BlockedUrlError, getOpenGraph, parseHttpUrl } from "@/lib/og";

/** GET /api/og?url=https://... : 링크의 오픈 그래프 정보를 반환 */
export async function GET(request: NextRequest) {
  const target = parseHttpUrl(request.nextUrl.searchParams.get("url") ?? "");
  if (!target) {
    return Response.json({ error: "http 또는 https 주소를 입력해 주세요." }, { status: 400 });
  }

  try {
    return Response.json(await getOpenGraph(target));
  } catch (error) {
    if (error instanceof BlockedUrlError) {
      return Response.json({ error: error.message }, { status: 400 });
    }
    return Response.json({ error: "링크 정보를 가져오지 못했습니다." }, { status: 502 });
  }
}
