"use client";

import { useRouter } from "next/navigation";
import { useCallback, useLayoutEffect, useRef, useState, type SubmitEvent } from "react";
import Toast from "@/components/Toast";
import { createClient } from "@/utils/supabase/client";

const DEFAULT_ERROR = "회원가입에 실패했습니다. 잠시 후 다시 시도해 주세요.";

/** Supabase 오류 코드별 안내 문구. 없는 코드는 기본 문구를 보여줌 */
const ERROR_MESSAGES: Record<string, string> = {
  user_already_exists: "이미 가입된 이메일입니다.",
  email_exists: "이미 가입된 이메일입니다.",
  email_address_invalid: "사용할 수 없는 이메일 주소입니다.",
  email_address_not_authorized: "인증 메일을 보낼 수 없는 이메일 주소입니다.",
  validation_failed: "이메일 형식을 확인해 주세요.",
  weak_password: "비밀번호가 너무 약합니다. 더 길고 복잡하게 입력해 주세요.",
  over_email_send_rate_limit: "인증 메일 발송 한도를 넘었습니다. 잠시 후 다시 시도해 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  signup_disabled: "지금은 회원가입을 할 수 없습니다.",
  email_provider_disabled: "이메일 회원가입이 꺼져 있습니다.",
};

export default function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  /** 페이지를 벗어날 때마다 증가. 가입 중에 벗어났는지 확인하는 데 사용 */
  const leaveCount = useRef(0);
  /** 화면이 다시 그려지기 전에 들어오는 중복 요청까지 막음 */
  const savingRef = useRef(false);

  // 페이지를 벗어나도 상태가 유지되므로, 입력한 값(특히 비밀번호)은 비움
  useLayoutEffect(
    () => () => {
      leaveCount.current += 1;
      setEmail("");
      setPassword("");
      setPasswordConfirm("");
      setToast(null);
    },
    [],
  );

  const closeToast = useCallback(() => setToast(null), []);

  function showError(message: string) {
    setToast((prev) => ({ id: (prev?.id ?? 0) + 1, message }));
  }

  const filled = email.trim() !== "" && password !== "" && passwordConfirm !== "";

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingRef.current || !filled) return;

    if (password !== passwordConfirm) {
      showError("비밀번호가 일치하지 않습니다.");
      return;
    }

    savingRef.current = true;
    setSaving(true);
    setToast(null);
    const startedAt = leaveCount.current;
    try {
      const { data, error } = await createClient().auth.signUp({ email: email.trim(), password });
      if (error) throw error;
      // 기다리는 동안 다른 페이지로 이동했다면 그대로 둠
      if (leaveCount.current !== startedAt) return;
      // 이메일 확인을 켠 경우, 이미 가입된 이메일은 오류 대신 identities 가 빈 사용자를 돌려줌
      if (data.user?.identities?.length === 0) {
        showError(ERROR_MESSAGES.user_already_exists);
        return;
      }
      router.push("/");
    } catch (error) {
      console.error(error);
      if (leaveCount.current === startedAt) {
        const code = (error as { code?: string }).code ?? "";
        showError(ERROR_MESSAGES[code] ?? DEFAULT_ERROR);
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
          onChange={(event) => setEmail(event.target.value)}
          className="field"
        />
        <input
          type="password"
          autoComplete="new-password"
          aria-label="비밀번호"
          placeholder="비밀번호"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="field"
        />
        <input
          type="password"
          autoComplete="new-password"
          aria-label="비밀번호 확인"
          placeholder="비밀번호 확인"
          value={passwordConfirm}
          onChange={(event) => setPasswordConfirm(event.target.value)}
          className="field"
        />
        <button
          type="submit"
          disabled={saving || !filled}
          className="btn-primary mt-3 px-5 py-3 text-base"
        >
          {saving ? "가입 중..." : "회원가입"}
        </button>
      </form>
    </>
  );
}
