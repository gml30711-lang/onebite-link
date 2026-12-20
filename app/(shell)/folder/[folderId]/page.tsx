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
        const folder = folders.find((folder) => folder.id === folderId);
        if (!folder) notFound();
        return (
          <>
            <h1 className="mb-6 text-2xl font-bold leading-snug">{folder.name}</h1>
            <LinkGrid links={links.filter((link) => link.folderId === folderId)} />
          </>
        );
      })}
    </Suspense>
  );
}
