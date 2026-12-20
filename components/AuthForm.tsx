"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export default function AuthForm({ children }: { children: ReactNode }) {
  const formRef = useRef<HTMLFormElement>(null);

  // 페이지를 벗어나도 상태가 유지되므로, 입력한 값(특히 비밀번호)은 비움
  useLayoutEffect(() => {
    const form = formRef.current;
    return () => form?.reset();
  }, []);

  return (
    <form ref={formRef} className="flex flex-col gap-3">
      {children}
    </form>
  );
}
