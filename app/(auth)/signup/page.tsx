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
      <p className="text-center text-[13px]">
        {/* 입력 중인 값이 사라지지 않도록 새 탭에서 엶 */}
        <Link href="/privacy" target="_blank" className="logo-link text-[var(--text-sub)]">
          개인정보 처리방침
        </Link>
      </p>
    </>
  );
}
