"use client";

import { useEffect, useRef } from "react";
import type { Folder } from "@/lib/links";

type DeleteFolderModalProps = {
  folder: Folder;
  onConfirm: () => void;
  onClose: () => void;
};

export default function DeleteFolderModal({ folder, onConfirm, onClose }: DeleteFolderModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="delete-folder-title"
      onClose={onClose}
      className="m-auto w-[calc(100%-32px)] max-w-sm rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--text)] backdrop:bg-black/40"
    >
      <div className="flex flex-col gap-3">
        <h2 id="delete-folder-title" className="text-lg font-bold leading-snug">
          폴더 삭제
        </h2>
        <p className="break-words">
          &lsquo;{folder.name}&rsquo; 폴더를 정말 삭제할까요?
        </p>
        <p className="text-[13px] text-[var(--text-sub)]">
          폴더에 저장된 링크는 전체 링크에 그대로 남습니다.
        </p>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => ref.current?.close()} className="btn-secondary px-5 py-3">
            취소
          </button>
          <button type="button" onClick={onConfirm} className="btn-danger px-5 py-3">
            삭제
          </button>
        </div>
      </div>
    </dialog>
  );
}
