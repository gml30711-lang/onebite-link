import type { Metadata } from "next";
import Link from "next/link";
import KakaoLoginButton from "@/components/KakaoLoginButton";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "로그인",
  description: "로그인하고 저장해 둔 링크를 확인하세요.",
};

export default function LoginPage() {
  return (
    <>
      <LoginForm />
      <KakaoLoginButton />
      <div className="flex flex-col gap-3 text-center text-[13px] text-[var(--text-sub)]">
        <p>
          <Link href="/forgot-password" className="logo-link font-bold text-[var(--accent)]">
            비밀번호 찾기
          </Link>
        </p>
        <p>
          계정이 없으신가요?{" "}
          <Link href="/signup" className="logo-link font-bold text-[var(--accent)]">
            회원가입
          </Link>
        </p>
      </div>
    </>
  );
}
