'use server'

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { z } from "zod"

import { createSupabaseServerClient } from "@/lib/supabase/server"
import { type LoginActionState } from "./state"

const loginSchema = z.object({
  email: z.string().email("请输入有效的邮箱地址"),
})

export async function sendEmailOtp(
  _prevState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
  })

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "邮箱地址不正确",
    }
  }

  const supabase = createSupabaseServerClient()
  const headerStore = await headers()
  const origin =
    headerStore.get("origin") ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.NEXT_PUBLIC_APP_URL ??
    "http://localhost:3000"

  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: {
      // 显式声明邮箱验证码流程，避免退回魔法链接模板
      channel: "email",
      shouldCreateUser: true,
      emailRedirectTo: undefined,
      data: {
        login_type: "otp",
      },
    },
  } as any)

  if (error) {
    console.error("Supabase signInWithOtp error", error)
    return {
      status: "error",
      message: "发送登录邮件失败，请稍后再试。",
      email: parsed.data.email,
    }
  }

  return {
    status: "sent",
    message: "验证码已发送至邮箱，请在 5 分钟内输入。",
    email: parsed.data.email,
  }
}

const verifySchema = z.object({
  email: z.string().email("请输入有效的邮箱地址"),
  token: z
    .string()
    .trim()
    .min(4, "请输入验证码")
    .max(10, "请输入正确的验证码"),
})

export async function verifyEmailOtp(
  _prevState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const parsed = verifySchema.safeParse({
    email: formData.get("email"),
    token: formData.get("token"),
  })

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "请输入正确的验证码",
      email: typeof formData.get("email") === "string" ? (formData.get("email") as string) : undefined,
    }
  }

  const supabase = createSupabaseServerClient()
  const { error } = await supabase.auth.verifyOtp({
    email: parsed.data.email,
    token: parsed.data.token,
    type: "email",
  })

  if (error) {
    console.error("Supabase verifyOtp error", error)
    return {
      status: "error",
      message: "验证码无效或已过期，请重试。",
      email: parsed.data.email,
    }
  }

  // 验证成功后，Supabase 会在响应中设置会话 cookie，这里直接重定向到首页
  redirect("/?login=success")
}
