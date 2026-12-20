import type { ReactNode } from "react";

/** 로그인, 회원가입 화면. 헤더와 사이드바 없이 가운데에 내용만 보여줌 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center gap-6 px-4 py-8">
      <h1 className="text-center text-2xl font-bold leading-[1.3]">
        한입 <span className="text-[var(--accent)]">링크</span>
      </h1>
      {children}
    </main>
  );
}
