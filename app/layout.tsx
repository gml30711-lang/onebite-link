import type { Metadata } from "next";
import "./globals.css";

const siteName = "한입 링크";
/** 배포 주소. 썸네일 주소를 절대 경로로 만드는 데 사용 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

// og:title, og:description 은 적지 않아야 페이지별 title, description 이 사용됨
export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: siteName, template: `%s | ${siteName}` },
  description: "링크를 폴더별로 모아보는 북마크 서비스",
  openGraph: {
    type: "website",
    siteName,
    locale: "ko_KR",
    images: [{ url: "/thumbnail.png", width: 2400, height: 1260, alt: siteName }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
