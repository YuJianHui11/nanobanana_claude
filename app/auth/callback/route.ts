import { NextResponse } from "next/server"

import { createSupabaseServerClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get("code")
  const nextParam = requestUrl.searchParams.get("next")
  const nextPath = nextParam && nextParam.startsWith("/") ? nextParam : "/"
  const successRedirect = new URL(nextPath, requestUrl.origin)
  const loginRedirect = new URL("/login", requestUrl.origin)

  if (!code) {
    loginRedirect.searchParams.set("status", "error")
    loginRedirect.searchParams.set("message", "缺少验证码，无法完成登录。")
    return NextResponse.redirect(loginRedirect)
  }

  const supabase = createSupabaseServerClient()
  const { error } = await supabase.auth.exchangeCodeForSession(code)

  if (error) {
    console.error("Supabase exchangeCodeForSession error", error)
    loginRedirect.searchParams.set("status", "error")
    loginRedirect.searchParams.set("message", "验证链接无效或已过期，请重新发送。")
    return NextResponse.redirect(loginRedirect)
  }

  return NextResponse.redirect(successRedirect)
}
