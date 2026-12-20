"use client";

import { useId, useState, type SubmitEvent } from "react";
import { useFolders } from "@/components/FolderProvider";
import Modal from "@/components/Modal";
import type { Folder } from "@/lib/links";

type FolderNameModalProps = {
  title: string;
  /** 이름을 수정할 폴더. 새로 만들 때는 생략 */
  folder?: Folder;
  onSave: (name: string) => void | Promise<void>;
  onClose: () => void;
};

export default function FolderNameModal({ title, folder, onSave, onClose }: FolderNameModalProps) {
  const { folders } = useFolders();
  const [name, setName] = useState(folder?.name ?? "");
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const errorId = useId();

  const trimmed = name.trim();
  // 자기 자신의 이름은 중복으로 보지 않음. 저장 중에는 방금 추가한 이름이 목록에 있을 수 있음
  const isDuplicate =
    !saving && folders.some((other) => other.id !== folder?.id && other.name === trimmed);
  const error = isDuplicate
    ? "이미 있는 폴더 이름입니다."
    : failed
      ? "저장하지 못했습니다. 다시 시도해 주세요."
      : "";

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || trimmed === "" || isDuplicate) return;
    setSaving(true);
    setFailed(false);
    try {
      await onSave(trimmed);
      onClose();
    } catch (error) {
      console.error(error);
      setFailed(true);
      setSaving(false);
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <input
            maxLength={20}
            aria-label="폴더 이름"
            aria-invalid={error !== ""}
            aria-describedby={error ? errorId : undefined}
            placeholder="폴더 이름"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setFailed(false);
            }}
            onFocus={(event) => event.target.select()}
            className="field"
          />
          {error && (
            <p id={errorId} role="alert" className="text-[13px] text-[var(--error)]">
              {error}
            </p>
          )}
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-secondary px-5 py-3">
            취소
          </button>
          <button
            type="submit"
            disabled={saving || trimmed === "" || isDuplicate}
            className="btn-primary px-5 py-3"
          >
            {saving ? "저장 중..." : "저장"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
