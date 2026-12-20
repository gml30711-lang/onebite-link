"use client";

import { notFound } from "next/navigation";
import { useFolders } from "@/components/FolderProvider";
import LinkGrid from "@/components/LinkGrid";
import { links } from "@/lib/links";

export default function FolderView({ folderId }: { folderId: string }) {
  const { folders } = useFolders();
  const folder = folders.find((folder) => folder.id === folderId);
  if (!folder) notFound();

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold leading-snug break-words">{folder.name}</h1>
      <LinkGrid links={links.filter((link) => link.folderId === folderId)} />
    </>
  );
}
