import type { Metadata } from "next";
import Link from "next/link";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <>
      <LoginForm />
      <p className="text-center text-[13px] text-[var(--text-sub)]">
        계정이 없으신가요?{" "}
        <Link href="/signup" className="logo-link font-bold text-[var(--accent)]">
          회원가입
        </Link>
      </p>
    </>
  );
}
