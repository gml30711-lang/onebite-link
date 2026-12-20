import type { Metadata } from "next";
import Link from "next/link";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "회원가입",
  description: "가입하고 링크를 폴더별로 모아보세요.",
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
