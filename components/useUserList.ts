import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useUserId } from "@/components/AuthProvider";

type Status = "loading" | "ready" | "error";

type State<T> = {
  /** items 를 소유한 사용자 */
  owner: string | null;
  items: T[];
  status: Status;
};

/**
 * 로그인한 사용자의 목록을 불러오고, 계정이 바뀌면 다시 불러옴.
 * fetchList 와 compare 는 컴포넌트 밖에 정의한 함수를 넘겨야 함
 */
export function useUserList<T extends { id: string }>(
  fetchList: (userId: string) => Promise<T[]>,
  compare: (a: T, b: T) => number,
) {
  const userId = useUserId();
  const [state, setState] = useState<State<T>>({ owner: null, items: [], status: "loading" });
  /** 요청을 기다리는 동안 계정이 바뀌었는지 확인하는 데 사용 */
  const latestUserId = useRef(userId);

  useLayoutEffect(() => {
    latestUserId.current = userId;
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    let ignore = false;

    fetchList(userId).then(
      (loaded) => {
        if (ignore) return;
        setState((prev) => {
          // 처음 불러오는 동안 추가한 항목이 사라지지 않도록 합침
          const added =
            prev.owner === userId && prev.status !== "ready"
              ? prev.items.filter((item) => !loaded.some((other) => other.id === item.id))
              : [];
          return { owner: userId, items: [...loaded, ...added].sort(compare), status: "ready" };
        });
      },
      (error) => {
        console.error(error);
        if (ignore) return;
        setState((prev) => ({
          owner: userId,
          items: prev.owner === userId ? prev.items : [],
          status: "error",
        }));
      },
    );

    return () => {
      ignore = true;
    };
  }, [userId, fetchList, compare]);

  /** 요청을 보낸 계정이 그대로일 때만 목록을 바꿈 */
  function updateItems(update: (items: T[]) => T[]) {
    if (latestUserId.current !== userId) return;
    setState((prev) => {
      const base: State<T> =
        prev.owner === userId ? prev : { owner: userId, items: [], status: "loading" };
      return { ...base, items: update(base.items) };
    });
  }

  // 다른 계정의 데이터는 보여주지 않음
  const isCurrent = userId !== null && state.owner === userId;
  const items: T[] = isCurrent ? state.items : [];
  const status: Status = isCurrent ? state.status : "loading";

  return { items, status, updateItems };
}
