"use client";

import { useState } from "react";

type LinkThumbnailProps = {
  src?: string;
  /** 이미지가 없거나 불러오지 못했을 때 보여줄 글자 */
  fallback: string;
};

export default function LinkThumbnail({ src, fallback }: LinkThumbnailProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      aria-hidden
      className="flex h-28 shrink-0 items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--hover-bg)] text-4xl font-bold uppercase text-[var(--accent)]"
    >
      {src && !failed ? (
        // 썸네일 도메인을 미리 알 수 없어 next/image 대신 img 를 사용
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          // 화면이 준비되기 전에 실패한 이미지는 onError 가 불리지 않아 직접 확인
          ref={(image) => {
            if (image?.complete && image.naturalWidth === 0) setFailed(true);
          }}
          className="size-full object-cover"
        />
      ) : (
        fallback
      )}
    </div>
  );
}
