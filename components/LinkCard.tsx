import type { LinkItem } from "@/lib/links";

export default function LinkCard({ link }: { link: LinkItem }) {
  const host = new URL(link.url).hostname.replace(/^www\./, "");

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col overflow-hidden rounded-xl border border-foreground/10 transition-shadow hover:shadow-lg"
    >
      <div
        aria-hidden
        className="flex h-32 items-center justify-center bg-foreground/5 text-4xl font-bold uppercase opacity-60"
      >
        {host[0]}
      </div>
      <div className="flex flex-col gap-1 p-4">
        <h2 className="truncate font-semibold">{link.title}</h2>
        <p className="line-clamp-2 text-sm opacity-70">{link.description}</p>
        <span className="truncate text-xs opacity-50">{host}</span>
      </div>
    </a>
  );
}
