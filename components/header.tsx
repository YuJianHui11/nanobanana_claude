import Link from "next/link"

import { unstable_noStore as noStore } from "next/cache"

import { Button } from "@/components/ui/button"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { HeaderSignInMenu } from "@/components/header-signin"

export async function Header() {
  // 强制每次请求都重新获取用户信息，避免使用缓存后的旧状态
  noStore()

  const supabase = createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  const meta = user?.user_metadata ?? {}
  const displayName =
    // GitHub 提供的用户名字段
    (meta.user_name as string | undefined) ??
    (meta.username as string | undefined) ??
    (meta.preferred_username as string | undefined) ??
    // 兜底用邮箱前缀
    user?.email?.split("@")[0] ??
    null

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🍌</span>
          <span className="text-xl font-bold text-foreground">Nano Banana</span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="#editor"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Image Editor
          </Link>
          <Link
            href="#showcase"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Showcase
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Pricing
          </Link>
          <Link
            href="#api"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            API
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {displayName ? (
            <>
              <div className="border-border text-foreground flex items-center gap-2 rounded-full border px-4 py-1 text-sm font-medium">
                <span className="size-6 rounded-full bg-primary/10 text-center text-xs leading-6 text-primary">
                  {displayName.slice(0, 1)?.toUpperCase()}
                </span>
                <span className="max-w-[140px] truncate">{displayName}</span>
              </div>
              <Button asChild variant="ghost" size="sm">
                <Link href="/auth/logout">Log out</Link>
              </Button>
            </>
          ) : (
            <HeaderSignInMenu />
          )}
          <Button
            asChild
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Link href="#editor">Launch Now</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
