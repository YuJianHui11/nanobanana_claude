import type { Metadata } from "next"
import Link from "next/link"

import { EmailLoginForm } from "./login-form"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export const metadata: Metadata = {
  title: "登录 Nano Banana",
  description: "使用邮箱验证码登录并体验 Nano Banana 的 AI 功能",
}

type LoginPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolvedParams = searchParams ? await searchParams : undefined
  const status = normalizeParam(resolvedParams?.status)
  const statusMessage = normalizeParam(resolvedParams?.message)
  const alertContent = resolveStatusAlert(status, statusMessage)

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-6">
          {alertContent ? (
            <Alert variant={alertContent.variant}>
              <AlertTitle>{alertContent.title}</AlertTitle>
              <AlertDescription>{alertContent.description}</AlertDescription>
            </Alert>
          ) : null}

          <Card>
            <CardHeader>
              <CardTitle>登录 Nano Banana</CardTitle>
              <CardDescription>
                输入邮箱地址获取 6 位验证码，在此页面输入即可完成登录。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <EmailLoginForm />
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <span>首次登录将自动为你创建账号。</span>
              <Button variant="link" asChild className="px-0 text-sm">
                <Link href="/">返回首页</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

function normalizeParam(value?: string | string[]) {
  if (!value) return undefined
  return Array.isArray(value) ? value[0] : value
}

function resolveStatusAlert(
  status?: string,
  message?: string,
):
  | {
      title: string
      description: string
      variant: "default" | "destructive"
    }
  | null {
  if (!status) {
    return null
  }

  if (status === "verified") {
    return {
      title: "登录成功",
      description:
        message ?? "邮箱验证已完成，你现在可以安全地继续使用 Nano Banana。",
      variant: "default",
    }
  }

  if (status === "error") {
    return {
      title: "登录失败",
      description: message ?? "邮箱验证失败，请重试或重新发送登录邮件。",
      variant: "destructive",
    }
  }

  return null
}
