"use client";

import { useId, useState, type SubmitEvent } from "react";
import { useFolders } from "@/components/FolderProvider";
import Modal from "@/components/Modal";
import type { Folder } from "@/lib/links";

type FolderNameModalProps = {
  title: string;
  /** 이름을 수정할 폴더. 새로 만들 때는 생략 */
  folder?: Folder;
  onSave: (name: string) => void;
  onClose: () => void;
};

export default function FolderNameModal({ title, folder, onSave, onClose }: FolderNameModalProps) {
  const { folders } = useFolders();
  const [name, setName] = useState(folder?.name ?? "");
  const errorId = useId();

  const trimmed = name.trim();
  // 자기 자신의 이름은 중복으로 보지 않음
  const isDuplicate = folders.some((other) => other.id !== folder?.id && other.name === trimmed);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (trimmed === "" || isDuplicate) return;
    onSave(trimmed);
    onClose();
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <input
            maxLength={20}
            aria-label="폴더 이름"
            aria-invalid={isDuplicate}
            aria-describedby={isDuplicate ? errorId : undefined}
            placeholder="폴더 이름"
            value={name}
            onChange={(event) => setName(event.target.value)}
            onFocus={(event) => event.target.select()}
            className="field"
          />
          {isDuplicate && (
            <p id={errorId} className="text-[13px] text-[var(--error)]">
              이미 있는 폴더 이름입니다.
            </p>
          )}
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-secondary px-5 py-3">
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
    </Modal>
  );
}
