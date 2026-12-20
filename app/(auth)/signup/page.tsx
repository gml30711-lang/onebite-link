import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "회원가입 | 한입 링크",
};

export default function SignupPage() {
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
          autoComplete="new-password"
          aria-label="비밀번호"
          placeholder="비밀번호"
          className="field"
        />
        <input
          type="password"
          autoComplete="new-password"
          aria-label="비밀번호 확인"
          placeholder="비밀번호 확인"
          className="field"
        />
        {/* 회원가입 기능을 붙일 때 type="submit" 으로 변경 */}
        <button type="button" className="btn-primary mt-3 px-5 py-3 text-base">
          회원가입
        </button>
      </AuthForm>
      <p className="text-center text-[13px] text-[var(--text-sub)]">
        이미 계정이 있으신가요?{" "}
        <Link href="/login" className="logo-link font-bold text-[var(--accent)]">
          로그인
        </Link>
      </p>
    </>
  );
}
