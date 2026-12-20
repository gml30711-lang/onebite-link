import type { Metadata } from "next";
import LinkForm from "@/components/LinkForm";

export const metadata: Metadata = {
  title: "링크 추가",
  description: "새 링크를 원하는 폴더에 저장하세요.",
};

export default function NewLinkPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold leading-snug">링크 추가</h1>
      <LinkForm />
    </>
  );
}
