"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { createClient } from "@/utils/supabase/client";

/** 로그인한 사용자의 id. 아직 확인 전이면 null */
const UserIdContext = createContext<string | null>(null);

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // 구독하면 현재 세션을 바로 알려주고, 다른 탭에서 계정이 바뀌어도 알려줌
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
      // 로그아웃되었거나 세션이 없으면 보여줄 데이터가 없으므로 로그인 페이지로 이동
      if (!session) window.location.replace("/login");
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return <UserIdContext value={userId}>{children}</UserIdContext>;
}

export function useUserId() {
  return useContext(UserIdContext);
}
