import { NextResponse } from "next/server"

import { createSupabaseServerClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  const supabase = createSupabaseServerClient()
  const requestUrl = new URL(request.url)
  const origin = requestUrl.origin
  const next = requestUrl.searchParams.get("next") ?? "/"

  const callbackUrl = new URL("/auth/callback", origin)
  if (next) {
    callbackUrl.searchParams.set("next", next)
  }
  callbackUrl.searchParams.set("provider", "google")

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: callbackUrl.toString(),
      scopes: "openid email profile",
      queryParams: {
        // 强制重新选择账号，避免静默登录错误账号
        prompt: "select_account",
        access_type: "offline",
      },
    },
  })

  if (error || !data?.url) {
    const loginRedirect = new URL("/login", origin)
    loginRedirect.searchParams.set("status", "error")
    loginRedirect.searchParams.set("message", "Google 登录出错，请稍后再试。")
    return NextResponse.redirect(loginRedirect)
  }

  return NextResponse.redirect(data.url)
}
