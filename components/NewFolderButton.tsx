"use client";

import { useState } from "react";
import FolderNameModal from "@/components/FolderNameModal";
import { useFolders } from "@/components/FolderProvider";

export default function NewFolderButton() {
  const { addFolder, isAdding, status } = useFolders();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        // 불러오기 전에는 이름 중복을 확인할 수 없고, 저장 중에는 또 추가할 수 없음
        disabled={status !== "ready" || isAdding}
        onClick={() => setIsOpen(true)}
        className="btn-secondary px-3.5 py-1.5 text-sm"
      >
        + 새 폴더
      </button>
      {isOpen && (
        <FolderNameModal title="새 폴더" onSave={addFolder} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
