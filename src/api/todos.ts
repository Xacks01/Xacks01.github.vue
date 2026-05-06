import axios from 'axios'
import type { Todo, TodosResponse, CreateTodoPayload } from '@/types'

// ──── Mock data (used when API is unreachable) ───────────────────────────────
const mockTodos: Todo[] = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  title: [
    'Design a new landing page layout',
    'Review pull requests from the team',
    'Write unit tests for the API module',
    'Update project documentation',
    'Fix navigation bug on mobile',
    'Refactor authentication service',
    'Add dark mode support',
    'Improve performance of the dashboard',
    'Set up CI/CD pipeline',
    'Conduct user research interviews',
    'Create onboarding email sequence',
    'Optimize database queries',
    'Implement pagination for todos list',
    'Add search functionality',
    'Write API integration tests',
    'Deploy to production environment',
    'Configure monitoring and alerts',
    'Review and merge feature branches',
    'Update dependencies to latest versions',
    'Prepare weekly progress report',
    'Design database schema for v2',
    'Implement file upload feature',
    'Add accessibility improvements',
    'Create component library documentation',
    'Set up staging environment',
    'Implement real-time notifications',
    'Audit security vulnerabilities',
    'Refactor CSS to use CSS variables',
    'Add TypeScript strict mode',
    'Schedule team retrospective meeting',
  ][i % 30],
  completed: i % 3 === 0,
  userId: (i % 5) + 1,
}))

let localMockTodos = [...mockTodos]
let isMockMode = false

// ──── Axios instance ─────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 8000,
})

// ──── Fetch all todos (with fallback) ────────────────────────────────────────
export async function fetchTodos(
  skip = 0,
  limit = 10
): Promise<TodosResponse> {
  if (isMockMode) {
    const paginated = localMockTodos.slice(skip, skip + limit)
    return {
      todos: paginated,
      total: localMockTodos.length,
      skip,
      limit,
    }
  }

  try {
    const { data } = await api.get<TodosResponse>('/todos', {
      params: { skip, limit },
    })
    return data
  } catch {
    isMockMode = true
    throw new Error('API_UNREACHABLE')
  }
}

// ──── Fetch single todo ────────────────────────────────────────────────────
export async function fetchTodoById(id: number): Promise<Todo> {
  if (isMockMode) {
    const todo = localMockTodos.find((t) => t.id === id)
    if (!todo) throw new Error('Todo not found')
    return todo
  }

  try {
    const { data } = await api.get<Todo>(`/todos/${id}`)
    return data
  } catch {
    isMockMode = true
    const todo = localMockTodos.find((t) => t.id === id)
    if (!todo) throw new Error('Todo not found')
    return todo
  }
}

// ──── Create todo ──────────────────────────────────────────────────────────
export async function createTodo(payload: CreateTodoPayload): Promise<Todo> {
  if (isMockMode) {
    const newTodo: Todo = {
      id: Date.now(),
      title: payload.title,
      completed: payload.completed ?? false,
      userId: payload.userId ?? 1,
    }
    localMockTodos = [newTodo, ...localMockTodos]
    return newTodo
  }

  try {
    const { data } = await api.post<Todo>('/todos/add', {
      todo: payload.title,
      completed: payload.completed ?? false,
      userId: payload.userId ?? 1,
    })
    return data
  } catch {
    isMockMode = true
    const newTodo: Todo = {
      id: Date.now(),
      title: payload.title,
      completed: payload.completed ?? false,
      userId: payload.userId ?? 1,
    }
    localMockTodos = [newTodo, ...localMockTodos]
    return newTodo
  }
}

// ──── Delete todo ──────────────────────────────────────────────────────────
export async function deleteTodo(id: number): Promise<void> {
  if (isMockMode) {
    localMockTodos = localMockTodos.filter((t) => t.id !== id)
    return
  }

  try {
    await api.delete(`/todos/${id}`)
    localMockTodos = localMockTodos.filter((t) => t.id !== id)
  } catch {
    isMockMode = true
    localMockTodos = localMockTodos.filter((t) => t.id !== id)
  }
}

// ──── Expose mock mode status ──────────────────────────────────────────────
export function getIsMockMode() {
  return isMockMode
}
