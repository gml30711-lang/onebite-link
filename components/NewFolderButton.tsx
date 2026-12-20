"use client";

import { useRef } from "react";
import NewFolderModal from "@/components/NewFolderModal";

export default function NewFolderButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="btn-secondary px-3.5 py-1.5 text-sm"
      >
        + 새 폴더
      </button>
      <NewFolderModal ref={dialogRef} />
    </>
  );
}
