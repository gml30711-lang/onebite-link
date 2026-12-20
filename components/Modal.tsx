"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type ModalProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

/** 화면에 나타나는 즉시 열리는 가운데 모달. 닫히면 onClose 를 호출 */
export default function Modal({ title, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[calc(100%-32px)] max-w-sm rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--text)] backdrop:bg-black/40"
    >
      <div className="flex flex-col gap-3">
        <h2 id={titleId} className="text-lg font-bold leading-snug">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
