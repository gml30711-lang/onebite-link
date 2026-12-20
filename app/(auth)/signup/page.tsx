import type { Metadata } from "next";
import Link from "next/link";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "회원가입 | 한입 링크",
};

export default function SignupPage() {
  return (
    <>
      <SignupForm />
      <p className="text-center text-[13px] text-[var(--text-sub)]">
        이미 계정이 있으신가요?{" "}
        <Link href="/login" className="logo-link font-bold text-[var(--accent)]">
          로그인
        </Link>
      </p>
    </>
  );
}
