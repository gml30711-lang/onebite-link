"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import Toast from "@/components/Toast";
import { createClient } from "@/utils/supabase/client";

const ERROR_MESSAGE = "카카오 로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.";

export default function KakaoLoginButton() {
  const [pending, setPending] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  const showError = useCallback(() => {
    setToast((prev) => ({ id: (prev?.id ?? 0) + 1, message: ERROR_MESSAGE }));
  }, []);
  const closeToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    // 로그인에 실패해 돌아온 경우 한 번만 안내하고 주소는 정리
    const timer = setTimeout(() => {
      const url = new URL(window.location.href);
      if (url.searchParams.get("error") !== "oauth") return;
      url.searchParams.delete("error");
      window.history.replaceState(null, "", url);
      showError();
    });

    // 카카오 화면에서 뒤로 가기로 돌아오면 버튼을 다시 누를 수 있게 함
    const reset = () => setPending(false);
    window.addEventListener("pageshow", reset);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("pageshow", reset);
    };
  }, [showError]);

  // 페이지를 벗어나도 상태가 유지되므로 비움
  useLayoutEffect(
    () => () => {
      setPending(false);
      setToast(null);
    },
    [],
  );

  async function handleClick() {
    setPending(true);
    setToast(null);
    try {
      // 성공하면 브라우저가 카카오 로그인 화면으로 이동
      const { error } = await createClient().auth.signInWithOAuth({
        provider: "kakao",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
    } catch (error) {
      console.error(error);
      setPending(false);
      showError();
    }
  }

  return (
    <>
      {toast && <Toast key={toast.id} message={toast.message} onClose={closeToast} />}
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        className="logo-link -mt-3 w-full cursor-pointer rounded-lg disabled:cursor-wait disabled:opacity-60"
      >
        <Image
          src="/kakao_login_large_wide.png"
          alt="카카오 로그인"
          width={600}
          height={90}
          loading="eager"
          unoptimized
          className="h-auto w-full"
        />
      </button>
    </>
  );
}
