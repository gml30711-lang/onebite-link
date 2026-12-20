"use client";

import Modal from "@/components/Modal";
import type { Folder } from "@/lib/links";

type DeleteFolderModalProps = {
  folder: Folder;
  onConfirm: () => void;
  onClose: () => void;
};

export default function DeleteFolderModal({ folder, onConfirm, onClose }: DeleteFolderModalProps) {
  return (
    <Modal title="폴더 삭제" onClose={onClose}>
      <p className="break-words">&lsquo;{folder.name}&rsquo; 폴더를 정말 삭제할까요?</p>
      <p className="text-[13px] text-[var(--text-sub)]">
        폴더에 저장된 링크는 전체 링크에 그대로 남습니다.
      </p>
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
