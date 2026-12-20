"use client";

import { notFound } from "next/navigation";
import { useFolders } from "@/components/FolderProvider";
import LinkGrid from "@/components/LinkGrid";
import { useLinks } from "@/components/LinkProvider";

export default function FolderView({ folderId }: { folderId: string }) {
  const { folders, status, removedIds } = useFolders();
  const { links, status: linkStatus } = useLinks();
  const folder = folders.find((folder) => folder.id === folderId);
  if (!folder) {
    // 불러오기 전이나 실패했을 때는 없는 폴더인지 알 수 없음
    if (status !== "ready") return null;
    if (!removedIds.includes(folderId)) notFound();
    return <p className="py-16 text-center text-[var(--text-sub)]">삭제된 폴더입니다.</p>;
  }

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold leading-snug break-words">{folder.name}</h1>
      <LinkGrid
        links={links.filter((link) => link.folderId === folderId)}
        status={linkStatus}
      />
    </>
  );
}
