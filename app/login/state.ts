export type LoginActionState = {
  status: "idle" | "sent" | "verified" | "error"
  message?: string
  email?: string
}

export const initialState: LoginActionState = {
  status: "idle",
  message: undefined,
  email: undefined,
}
