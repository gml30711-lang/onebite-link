import type { Metadata } from "next";
import Link from "next/link";
import ForgotPasswordForm from "@/components/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "비밀번호 찾기",
  description: "가입한 이메일로 비밀번호 재설정 링크를 받으세요.",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <ForgotPasswordForm />
      <p className="text-center text-[13px]">
        <Link href="/login" className="logo-link font-bold text-[var(--accent)]">
          로그인으로 돌아가기
        </Link>
      </p>
    </>
  );
}
