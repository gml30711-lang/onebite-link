import type { Metadata } from "next";
import { Suspense } from "react";
import FolderView from "@/components/FolderView";
import { folders } from "@/lib/links";

export const metadata: Metadata = {
  title: "폴더",
  description: "폴더에 모아둔 링크를 확인하세요.",
};

export function generateStaticParams() {
  return folders.map((folder) => ({ folderId: folder.id }));
}

export default function FolderPage({ params }: PageProps<"/folder/[folderId]">) {
  return (
    <Suspense>
      {params.then(({ folderId }) => (
        <FolderView folderId={folderId} />
      ))}
    </Suspense>
  );
}
