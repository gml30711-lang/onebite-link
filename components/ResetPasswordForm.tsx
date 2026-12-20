"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type SubmitEvent,
} from "react";
import Toast from "@/components/Toast";
import { createClient } from "@/utils/supabase/client";

const DEFAULT_ERROR = "비밀번호를 바꾸지 못했습니다. 잠시 후 다시 시도해 주세요.";

/** Supabase 오류 코드별 안내 문구. 없는 코드는 기본 문구를 보여줌 */
const ERROR_MESSAGES: Record<string, string> = {
  same_password: "기존과 다른 비밀번호를 입력해 주세요.",
  weak_password: "비밀번호가 너무 약합니다. 더 길고 복잡하게 입력해 주세요.",
  session_not_found: "링크가 만료되었습니다. 리셋 링크를 다시 받아 주세요.",
  session_expired: "링크가 만료되었습니다. 리셋 링크를 다시 받아 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
};

export default function ResetPasswordForm() {
  const router = useRouter();
  /** 리셋 링크로 로그인됐는지 확인하는 상태 */
  const [link, setLink] = useState<"checking" | "valid" | "invalid">("checking");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  /** 페이지를 벗어날 때마다 증가. 저장 중에 벗어났는지 확인하는 데 사용 */
  const leaveCount = useRef(0);
  /** 화면이 다시 그려지기 전에 들어오는 중복 요청까지 막음 */
  const savingRef = useRef(false);

  useEffect(() => {
    let ignore = false;
    // 만료된 링크는 주소에 오류를 담아 돌아옴. 클라이언트를 만들기 전에 읽어 둠
    const failed = /[?#&]error(_code)?=/.test(window.location.search + window.location.hash);

    async function checkLink() {
      // getSession 은 주소의 code 를 세션으로 바꾸는 작업이 끝난 뒤에 응답함
      const { data } = await createClient().auth.getSession();
      if (!ignore) setLink(!failed && data.session ? "valid" : "invalid");
    }

    checkLink();
    return () => {
      ignore = true;
    };
  }, []);

  // 페이지를 벗어나도 상태가 유지되므로, 입력한 비밀번호는 비움
  useLayoutEffect(
    () => () => {
      leaveCount.current += 1;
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

  const filled = password !== "" && passwordConfirm !== "";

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
      const { error } = await createClient().auth.updateUser({ password });
      if (error) throw error;
      // 리셋 링크로 이미 로그인된 상태이므로 바로 인덱스로 이동
      if (leaveCount.current === startedAt) router.push("/");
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

  if (link === "checking") {
    return (
      <p role="status" className="text-center text-[13px] text-[var(--text-sub)]">
        링크를 확인하는 중...
      </p>
    );
  }

  if (link === "invalid") {
    return (
      <div className="flex flex-col gap-3 text-center">
        <p role="alert" className="text-[13px] text-[var(--error)]">
          링크가 만료되었거나 올바르지 않습니다. 메일을 요청한 브라우저에서 열어 주세요.
        </p>
        <Link href="/forgot-password" className="btn-primary px-5 py-3 text-base">
          리셋 링크 다시 받기
        </Link>
      </div>
    );
  }

  return (
    <>
      {toast && <Toast key={toast.id} message={toast.message} onClose={closeToast} />}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="password"
          autoComplete="new-password"
          aria-label="새 비밀번호"
          placeholder="새 비밀번호"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="field"
        />
        <input
          type="password"
          autoComplete="new-password"
          aria-label="새 비밀번호 확인"
          placeholder="새 비밀번호 확인"
          value={passwordConfirm}
          onChange={(event) => setPasswordConfirm(event.target.value)}
          className="field"
        />
        <button
          type="submit"
          disabled={saving || !filled}
          className="btn-primary mt-3 px-5 py-3 text-base"
        >
          {saving ? "변경 중..." : "비밀번호 변경"}
        </button>
      </form>
    </>
  );
}
