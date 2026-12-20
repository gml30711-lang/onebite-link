"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function LogoutButton() {
  const [leaving, setLeaving] = useState(false);

  async function handleClick() {
    setLeaving(true);
    // 이 브라우저만 로그아웃. 서버 요청이 실패해도 저장된 세션은 지워짐
    const { error } = await createClient().auth.signOut({ scope: "local" });
    if (error) console.error(error);
    // 화면에 남은 링크, 폴더 데이터까지 지우도록 클라이언트 라우터를 거치지 않고 새로 불러옴
    window.location.replace("/login");
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={leaving}
      className="nav-item cursor-pointer rounded-lg px-3 py-2 text-left text-[15px]"
    >
      {leaving ? "로그아웃 중..." : "로그아웃"}
    </button>
  );
}
