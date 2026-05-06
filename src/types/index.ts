// ──── Todo entity ────────────────────────────────────────────────────────────
export interface Todo {
  id: number
  title: string
  completed: boolean
  userId: number
}

// ──── API response shapes ─────────────────────────────────────────────────────
export interface TodosResponse {
  todos: Todo[]
  total: number
  skip: number
  limit: number
}

// ──── Local create / optimistic ───────────────────────────────────────────────
export interface CreateTodoPayload {
  title: string
  completed?: boolean
  userId?: number
}

// ──── Filter types ────────────────────────────────────────────────────────────
export type FilterStatus = 'all' | 'completed' | 'pending'

// ──── Toast ───────────────────────────────────────────────────────────────────
export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}

// ──── Auth (future use) ───────────────────────────────────────────────────────
export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  id: number
  username: string
  email: string
  token: string
}
