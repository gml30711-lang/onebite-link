"use client";

import { useState, type SubmitEvent } from "react";
import { useFolders } from "@/components/FolderProvider";
import FolderSelect from "@/components/FolderSelect";
import Modal from "@/components/Modal";
import type { LinkItem } from "@/lib/links";

type EditLinkModalProps = {
  link: LinkItem;
  onSave: (changes: Pick<LinkItem, "folderId" | "title" | "description">) => void;
  onClose: () => void;
};

export default function EditLinkModal({ link, onSave, onClose }: EditLinkModalProps) {
  const { folders } = useFolders();
  const [selectedId, setFolderId] = useState(link.folderId);
  const [title, setTitle] = useState(link.title);
  const [description, setDescription] = useState(link.description);
  // 링크가 있던 폴더가 삭제됐다면 다시 고르게 함
  const folderId = folders.some((folder) => folder.id === selectedId) ? selectedId : "";
  const incomplete = folderId === "" || title.trim() === "";

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (incomplete) return;
    onSave({ folderId, title: title.trim(), description: description.trim() });
    onClose();
  }

  return (
    <Modal title="링크 수정" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <FolderSelect folders={folders} value={folderId} onChange={setFolderId} />
        <input
          required
          aria-label="제목"
          placeholder="제목"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="field"
        />
        <textarea
          rows={3}
          aria-label="설명"
          placeholder="설명"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="field resize-none"
        />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-secondary px-5 py-3">
            취소
          </button>
          <button type="submit" disabled={incomplete} className="btn-primary px-5 py-3">
            저장
          </button>
        </div>
      </form>
    </Modal>
  );
}
