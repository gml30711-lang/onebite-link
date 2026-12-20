import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";

/** GET /auth/callback : 소셜 로그인에서 돌아온 code 를 세션 쿠키로 바꿈 */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (code) {
    const supabase = createClient(await cookies());
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL("/", request.url));
    console.error(error);
  }

  // 동의를 취소했거나 code 교환에 실패한 경우
  return NextResponse.redirect(new URL("/login?error=oauth", request.url));
}
