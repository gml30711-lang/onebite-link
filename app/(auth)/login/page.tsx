import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <>
      <AuthForm>
        <input
          type="email"
          autoComplete="email"
          aria-label="이메일"
          placeholder="이메일"
          className="field"
        />
        <input
          type="password"
          autoComplete="current-password"
          aria-label="비밀번호"
          placeholder="비밀번호"
          className="field"
        />
        {/* 로그인 기능을 붙일 때 type="submit" 으로 변경 */}
        <button type="button" className="btn-primary mt-3 px-5 py-3 text-base">
          로그인
        </button>
      </AuthForm>
      <p className="text-center text-[13px] text-[var(--text-sub)]">
        계정이 없으신가요?{" "}
        <Link href="/signup" className="logo-link font-bold text-[var(--accent)]">
          회원가입
        </Link>
      </p>
    </>
  );
}
