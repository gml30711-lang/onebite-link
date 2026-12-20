import LinkGrid from "@/components/LinkGrid";
import { links } from "@/lib/links";

export default function Home() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold leading-snug">전체 링크</h1>
      <LinkGrid links={links} />
    </>
  );
}
