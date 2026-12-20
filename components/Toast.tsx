"use client";

import { useEffect } from "react";

type ToastProps = {
  message: string;
  onClose: () => void;
};

/** 화면 중앙 상단에 잠깐 나타나는 오류 알림. 같은 알림을 다시 띄우려면 key 를 바꿈 */
export default function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      role="alert"
      className="fixed top-4 left-1/2 z-50 w-max max-w-[calc(100%-32px)] -translate-x-1/2 rounded-lg border border-[var(--error)] bg-[var(--card)] px-4 py-3 text-center text-[13px] font-bold text-[var(--error)]"
    >
      {message}
    </div>
  );
}
