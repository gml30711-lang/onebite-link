import { notFound } from "next/navigation";
import { Suspense } from "react";
import LinkGrid from "@/components/LinkGrid";
import { folders, links } from "@/lib/links";

export function generateStaticParams() {
  return folders.map((folder) => ({ folderId: folder.id }));
}

export default function FolderPage({ params }: PageProps<"/folder/[folderId]">) {
  return (
    <Suspense>
      {params.then(({ folderId }) => {
        if (!folders.some((folder) => folder.id === folderId)) notFound();
        return <LinkGrid links={links.filter((link) => link.folderId === folderId)} />;
      })}
    </Suspense>
  );
}
