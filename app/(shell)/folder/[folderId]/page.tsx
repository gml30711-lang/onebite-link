import { Suspense } from "react";
import FolderView from "@/components/FolderView";
import { folders } from "@/lib/links";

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
