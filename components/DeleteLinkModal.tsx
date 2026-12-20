"use client";

import Modal from "@/components/Modal";
import type { LinkItem } from "@/lib/links";

type DeleteLinkModalProps = {
  link: LinkItem;
  onConfirm: () => void;
  onClose: () => void;
};

export default function DeleteLinkModal({ link, onConfirm, onClose }: DeleteLinkModalProps) {
  return (
    <Modal title="링크 삭제" onClose={onClose}>
      <p className="break-words">&lsquo;{link.title}&rsquo; 링크를 정말 삭제할까요?</p>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onClose} className="btn-secondary px-5 py-3">
          취소
        </button>
        <button type="button" onClick={onConfirm} className="btn-danger px-5 py-3">
          삭제
        </button>
      </div>
    </Modal>
  );
}
