"use client";

import { useCallback, useLayoutEffect, useRef, useState, type SubmitEvent } from "react";
import Toast from "@/components/Toast";
import { createClient } from "@/utils/supabase/client";

const DEFAULT_ERROR = "메일을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.";

/** Supabase 오류 코드별 안내 문구. 없는 코드는 기본 문구를 보여줌 */
const ERROR_MESSAGES: Record<string, string> = {
  email_address_invalid: "사용할 수 없는 이메일 주소입니다.",
  email_address_not_authorized: "메일을 보낼 수 없는 이메일 주소입니다.",
  validation_failed: "이메일 형식을 확인해 주세요.",
  over_email_send_rate_limit: "메일 발송 한도를 넘었습니다. 잠시 후 다시 시도해 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
};

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  /** 페이지를 벗어날 때마다 증가. 발송 중에 벗어났는지 확인하는 데 사용 */
  const leaveCount = useRef(0);
  /** 화면이 다시 그려지기 전에 들어오는 중복 요청까지 막음 */
  const savingRef = useRef(false);

  // 페이지를 벗어나도 상태가 유지되므로, 입력값과 안내는 비움
  useLayoutEffect(
    () => () => {
      leaveCount.current += 1;
      setEmail("");
      setSent(false);
      setToast(null);
    },
    [],
  );

  const closeToast = useCallback(() => setToast(null), []);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingRef.current || email.trim() === "") return;

    savingRef.current = true;
    setSaving(true);
    setSent(false);
    setToast(null);
    const startedAt = leaveCount.current;
    try {
      const { error } = await createClient().auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      if (leaveCount.current === startedAt) setSent(true);
    } catch (error) {
      console.error(error);
      if (leaveCount.current === startedAt) {
        const code = (error as { code?: string }).code ?? "";
        setToast((prev) => ({
          id: (prev?.id ?? 0) + 1,
          message: ERROR_MESSAGES[code] ?? DEFAULT_ERROR,
        }));
      }
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <>
      {toast && <Toast key={toast.id} message={toast.message} onClose={closeToast} />}
      {/* 형식 오류도 토스트로 안내하도록 브라우저 기본 검사는 끔 */}
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          autoComplete="email"
          aria-label="이메일"
          placeholder="이메일"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setSent(false);
          }}
          className="field"
        />
        <button
          type="submit"
          disabled={saving || email.trim() === ""}
          className="btn-primary mt-3 px-5 py-3 text-base"
        >
          {saving ? "발송 중..." : "비밀번호 리셋 링크 발송"}
        </button>
        {/* 가입 여부가 드러나지 않도록, 가입하지 않은 이메일에도 같은 안내를 보여줌 */}
        {sent && (
          <p role="status" className="break-keep text-center text-[13px] text-[var(--text-sub)]">
            가입된 이메일이라면 재설정 링크가 발송됩니다. 이 브라우저에서 링크를 열어 주세요.
          </p>
        )}
      </form>
    </>
  );
}
