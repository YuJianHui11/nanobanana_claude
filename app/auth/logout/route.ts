import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { createSupabaseServerClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  const supabase = createSupabaseServerClient()
  const { error } = await supabase.auth.signOut({ scope: "global" })

  const originUrl = new URL(request.url).origin
  const redirectUrl = new URL(error ? "/?logout=error" : "/", originUrl)

  const response = NextResponse.redirect(redirectUrl)

  // 额外清理 Supabase 会话 cookie，确保完全退出
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const projectRef = supabaseUrl?.match(/https?:\/\/(.*?)\.supabase\.co/)?.[1]
  const authCookieName = projectRef ? `sb-${projectRef}-auth-token` : undefined
  const cookieStore = await cookies()
  const targetNames = new Set([
    authCookieName,
    "supabase-auth-token",
    "sb-auth-token",
  ].filter(Boolean) as string[])

  cookieStore.getAll().forEach((cookie) => {
    if (targetNames.has(cookie.name) || cookie.name.startsWith("sb-")) {
      response.cookies.set(cookie.name, "", {
        path: "/",
        maxAge: 0,
      })
    }
  })

  return response
}
