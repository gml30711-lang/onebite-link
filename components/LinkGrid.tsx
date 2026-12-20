import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/lib/links";

type LinkGridProps = {
  links: LinkItem[];
  status: "loading" | "ready" | "error";
};

export default function LinkGrid({ links, status }: LinkGridProps) {
  if (status === "error") {
    return (
      <p role="alert" className="py-16 text-center text-[var(--error)]">
        링크를 불러오지 못했습니다.
      </p>
    );
  }
  // 불러오기 전에 '등록된 링크가 없습니다'가 잠깐 보이지 않도록 함
  if (status === "loading") return null;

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
