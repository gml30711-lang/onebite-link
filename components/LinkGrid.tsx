import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/lib/links";

export default function LinkGrid({ links }: { links: LinkItem[] }) {
  if (links.length === 0) {
    return <p className="py-16 text-center text-[var(--text-sub)]">등록된 링크가 없습니다.</p>;
  }

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-3">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} />
        </li>
      ))}
    </ul>
  );
}
