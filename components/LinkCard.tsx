import type { LinkItem } from "@/lib/links";

export default function LinkCard({ link }: { link: LinkItem }) {
  const host = new URL(link.url).hostname.replace(/^www\./, "");

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border)]"
    >
      <div
        aria-hidden
        className="flex h-28 items-center justify-center border-b border-[var(--border)] bg-[var(--hover-bg)] text-4xl font-bold uppercase text-[var(--accent)]"
      >
        {host[0]}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="truncate text-lg font-bold leading-snug">{link.title}</h2>
        <p className="line-clamp-2 text-sm text-[var(--text-sub)]">{link.description}</p>
        <span className="mt-auto max-w-full self-start truncate rounded-md bg-[var(--hover-bg)] px-2 py-1 text-[13px] leading-snug text-[var(--accent)]">
          {host}
        </span>
      </div>
    </a>
  );
}
