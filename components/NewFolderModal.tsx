"use client";

import { useState, type Ref, type SubmitEvent } from "react";
import { useFolders } from "@/components/FolderProvider";

export default function NewFolderModal({ ref }: { ref: Ref<HTMLDialogElement> }) {
  const { folders, addFolder } = useFolders();
  const [name, setName] = useState("");

  const trimmed = name.trim();
  const isDuplicate = folders.some((folder) => folder.name === trimmed);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (trimmed === "" || isDuplicate) return;
    addFolder(trimmed);
    event.currentTarget.closest("dialog")?.close();
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="new-folder-title"
      // 취소, 저장, Esc 어느 쪽으로 닫아도 입력값을 비움
      onClose={() => setName("")}
      className="m-auto w-[calc(100%-32px)] max-w-sm rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--text)] backdrop:bg-black/40"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h2 id="new-folder-title" className="text-lg font-bold leading-snug">
          새 폴더
        </h2>
        <div className="flex flex-col gap-1">
          <input
            autoFocus
            maxLength={20}
            aria-label="폴더 이름"
            aria-invalid={isDuplicate}
            aria-describedby={isDuplicate ? "new-folder-error" : undefined}
            placeholder="폴더 이름"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="field"
          />
          {isDuplicate && (
            <p id="new-folder-error" className="text-[13px] text-[var(--error)]">
              이미 있는 폴더 이름입니다.
            </p>
          )}
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={(event) => event.currentTarget.closest("dialog")?.close()}
            className="btn-secondary px-5 py-3"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={trimmed === "" || isDuplicate}
            className="btn-primary px-5 py-3"
          >
            저장
          </button>
        </div>
      </form>
    </dialog>
  );
}
