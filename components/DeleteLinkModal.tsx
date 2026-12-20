"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import type { LinkItem } from "@/lib/links";

type DeleteLinkModalProps = {
  link: LinkItem;
  onConfirm: () => Promise<void>;
  onClose: () => void;
};

export default function DeleteLinkModal({ link, onConfirm, onClose }: DeleteLinkModalProps) {
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleConfirm() {
    if (deleting) return;
    setDeleting(true);
    setFailed(false);
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      console.error(error);
      setFailed(true);
      setDeleting(false);
    }
  }

  return (
    <Modal title="링크 삭제" onClose={onClose}>
      <p className="break-words">&lsquo;{link.title}&rsquo; 링크를 정말 삭제할까요?</p>
      {failed && (
        <p role="alert" className="text-[13px] text-[var(--error)]">
          삭제하지 못했습니다. 다시 시도해 주세요.
        </p>
      )}
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onClose} className="btn-secondary px-5 py-3">
          취소
        </button>
        <button
          type="button"
          disabled={deleting}
          onClick={handleConfirm}
          className="btn-danger px-5 py-3"
        >
          {deleting ? "삭제 중..." : "삭제"}
        </button>
      </div>
    </Modal>
  );
}
