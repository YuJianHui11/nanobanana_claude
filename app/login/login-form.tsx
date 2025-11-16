'use client'

import * as React from "react"
import { useFormState, useFormStatus } from "react-dom"

import { sendEmailOtp, verifyEmailOtp } from "./actions"
import { initialState, type LoginActionState } from "./state"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "发送中..." : "发送验证码"}
    </Button>
  )
}

export function EmailLoginForm() {
  const [requestState, requestAction] = useFormState(sendEmailOtp, initialState)
  const [verifyState, verifyAction] = useFormState(verifyEmailOtp, initialState)
  const [email, setEmail] = React.useState(requestState.email ?? "")

  React.useEffect(() => {
    if (requestState.status === "sent" && requestState.email) {
      setEmail(requestState.email)
    }
  }, [requestState])

  return (
    <div className="space-y-8">
      <form action={requestAction} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">邮箱地址</Label>
          <Input
            required
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p className="text-muted-foreground text-xs">
            我们会发送 6 位验证码到你的邮箱，用于安全登录。
          </p>
        </div>

        <div className="space-y-3">
          <SubmitButton />
          <StatusAlert state={requestState} />
        </div>
      </form>

      <form action={verifyAction} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="token">验证码</Label>
          <Input
            required
            id="token"
            name="token"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={10}
            placeholder="请输入邮箱收到的验证码"
            autoComplete="one-time-code"
          />
          <input type="hidden" name="email" value={email} />
          <p className="text-muted-foreground text-xs">
            没收到邮件？请检查垃圾箱或重新发送验证码。
          </p>
        </div>

        <div className="space-y-3">
          <Button type="submit" className="w-full" disabled={!email}>
            验证并登录
          </Button>
          <StatusAlert state={verifyState} />
        </div>
      </form>
    </div>
  )
}

function StatusAlert({ state }: { state: LoginActionState }) {
  if (state.status === "idle") return null
  const isError = state.status === "error"
  const titles: Record<LoginActionState["status"], string> = {
    idle: "",
    sent: "验证码已发送",
    verified: "登录成功",
    error: "操作失败",
  }

  return (
    <Alert variant={isError ? "destructive" : "default"}>
      <AlertTitle>{titles[state.status]}</AlertTitle>
      <AlertDescription>{state.message}</AlertDescription>
    </Alert>
  )
}
