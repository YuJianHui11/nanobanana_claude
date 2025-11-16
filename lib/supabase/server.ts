import { cookies } from "next/headers"
import { createServerClient, type CookieOptions } from "@supabase/ssr"

export function createSupabaseServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables.",
    )
  }

  const cookieStore = cookies()

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      async get(name: string) {
        const store = await cookieStore
        return store.get(name)?.value
      },
      async getAll() {
        const store = await cookieStore
        return store.getAll().map(({ name, value }) => ({ name, value }))
      },
      async set(name: string, value: string, options: CookieOptions) {
        try {
          const store = await cookieStore
          store.set({
            name,
            value,
            ...options,
          })
        } catch {
          // The cookies API can throw when invoked in a static context.
        }
      },
      async setAll(
        cookies: { name: string; value: string; options: CookieOptions }[],
      ) {
        try {
          const store = await cookieStore
          cookies.forEach(({ name, value, options }) => {
            store.set({ name, value, ...options })
          })
        } catch {
          // Ignore bulk set failures.
        }
      },
      async remove(name: string, options: CookieOptions) {
        try {
          const store = await cookieStore
          store.delete({
            name,
            ...options,
          })
        } catch {
          // Ignore cookie cleanup failures (e.g. during static rendering).
        }
      },
    },
  })
}
