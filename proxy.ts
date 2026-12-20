import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/utils/supabase/middleware";

/** 로그인한 사용자만 볼 수 있는 페이지: 인덱스, 폴더별, 새 링크 */
function isProtected(pathname: string) {
  return pathname === "/" || pathname === "/new" || pathname.startsWith("/folder/");
}

export async function proxy(request: NextRequest) {
  const { response, isLoggedIn } = await updateSession(request);
  if (isLoggedIn || !isProtected(request.nextUrl.pathname)) return response;

  const redirect = NextResponse.redirect(new URL("/login", request.url));
  // 갱신하거나 지운 인증 쿠키와 캐시 방지 헤더를 리다이렉트에도 전달
  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  for (const name of ["cache-control", "expires", "pragma"]) {
    const value = response.headers.get(name);
    if (value) redirect.headers.set(name, value);
  }
  return redirect;
}

export const config = {
  matcher: [
    // "1.png" 같은 폴더 주소가 아래의 이미지 제외 규칙에 걸려 검사를 건너뛰지 않도록 따로 지정
    "/folder/:path*",
    // 정적 파일과 이미지는 제외
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
