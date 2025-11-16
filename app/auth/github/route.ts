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
  callbackUrl.searchParams.set("provider", "github")

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "github",
    options: {
      redirectTo: callbackUrl.toString(),
      scopes: "read:user user:email",
      queryParams: {
        // 强制 GitHub 再次显示授权确认，避免静默跳过
        prompt: "consent",
      },
    },
  })

  if (error || !data?.url) {
    const loginRedirect = new URL("/login", origin)
    loginRedirect.searchParams.set("status", "error")
    loginRedirect.searchParams.set("message", "GitHub 登录出错，请稍后再试。")
    return NextResponse.redirect(loginRedirect)
  }

  return NextResponse.redirect(data.url)
}
