import type { Metadata } from "next";
import AllLinks from "@/components/AllLinks";

export const metadata: Metadata = {
  title: "전체 링크",
  description: "저장한 모든 링크를 한눈에 모아보세요.",
};

export default function Home() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold leading-snug">전체 링크</h1>
      <AllLinks />
    </>
  );
}
