"use client";

import { useState } from "react";
import FolderNameModal from "@/components/FolderNameModal";
import { useFolders } from "@/components/FolderProvider";

export default function NewFolderButton() {
  const { addFolder } = useFolders();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className="btn-secondary px-3.5 py-1.5 text-sm">
        + 새 폴더
      </button>
      {isOpen && (
        <FolderNameModal title="새 폴더" onSave={addFolder} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
