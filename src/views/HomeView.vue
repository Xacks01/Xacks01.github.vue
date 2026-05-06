<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { fetchTodos, createTodo, deleteTodo, getIsMockMode } from '@/api/todos'
import { useToast } from '@/composables/useToast'
import type { FilterStatus, CreateTodoPayload } from '@/types'
import TodoCard from '@/components/TodoCard.vue'
import FilterBar from '@/components/FilterBar.vue'
import CreateTodoModal from '@/components/CreateTodoModal.vue'

const queryClient = useQueryClient()
const toast = useToast()

const skip = ref(0)
const limit = ref(10)
const searchQuery = ref('')
const currentFilter = ref<FilterStatus>('all')
const isCreateModalOpen = ref(false)

// ──── Queries ──────────────────────────────────────────────────────────────
const { data, isLoading, isError, refetch } = useQuery({
  queryKey: ['todos', skip, limit],
  queryFn: () => fetchTodos(skip.value, limit.value),
})

// ──── Mutations ───────────────────────────────────────────────────────────
const createMutation = useMutation({
  mutationFn: (payload: CreateTodoPayload) => createTodo(payload),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] })
    toast.success('Task created successfully!')
  },
  onError: () => toast.error('Failed to create task.'),
})

const deleteMutation = useMutation({
  mutationFn: (id: number) => deleteTodo(id),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] })
    toast.success('Task deleted successfully!')
  },
  onError: () => toast.error('Failed to delete task.'),
})

// ──── Computed ─────────────────────────────────────────────────────────────
const filteredTodos = computed(() => {
  if (!data.value) return []
  let todos = data.value.todos

  // Client-side search
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    todos = todos.filter((t) => t.title.toLowerCase().includes(q))
  }

  // Client-side filter
  if (currentFilter.value === 'completed') {
    todos = todos.filter((t) => t.completed)
  } else if (currentFilter.value === 'pending') {
    todos = todos.filter((t) => !t.completed)
  }

  return todos
})

const counts = computed(() => {
  if (!data.value) return { all: 0, completed: 0, pending: 0 }
  const todos = data.value.todos
  return {
    all: todos.length,
    completed: todos.filter((t) => t.completed).length,
    pending: todos.filter((t) => !t.completed).length,
  }
})

// ──── Handlers ─────────────────────────────────────────────────────────────
const handlePageChange = (direction: 'next' | 'prev') => {
  if (direction === 'next') {
    skip.value += limit.value
  } else if (skip.value >= limit.value) {
    skip.value -= limit.value
  }
}

onMounted(() => {
  // Check if we entered mock mode
  setTimeout(() => {
    if (getIsMockMode()) {
      toast.info('API Unreachable: Switched to Demo Mode')
    }
  }, 1000)
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 py-8 sm:px-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
      <div>
        <h1 class="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Welcome Back
        </h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">
          Manage your daily tasks and stay productive.
        </p>
      </div>
      <button
        id="add-todo-btn"
        @click="isCreateModalOpen = true"
        class="btn-primary px-6 py-3 shadow-lg shadow-brand-500/20"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        New Task
      </button>
    </div>

    <!-- Toolbar -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
      <div class="lg:col-span-7 relative">
        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search tasks..."
          class="input pl-11 h-12 text-base"
        />
      </div>
      <div class="lg:col-span-5">
        <FilterBar v-model="currentFilter" :counts="counts" />
      </div>
    </div>

    <!-- Main Content -->
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div v-for="i in 4" :key="i" class="skeleton h-32"></div>
    </div>

    <div v-else-if="isError" class="card p-12 text-center max-w-xl mx-auto">
      <div class="w-16 h-16 bg-red-50 dark:bg-red-950/30 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Failed to load todos</h2>
      <p class="text-slate-500 dark:text-slate-400 mb-6">
        Something went wrong while fetching your tasks. Please try again.
      </p>
      <button @click="() => refetch()" class="btn-secondary">Retry Now</button>
    </div>

    <div v-else-if="filteredTodos.length === 0" class="card p-12 text-center max-w-xl mx-auto border-dashed">
      <div class="w-16 h-16 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-2">No tasks found</h2>
      <p class="text-slate-500 dark:text-slate-400 mb-6">
        {{ searchQuery ? `We couldn't find anything matching "${searchQuery}"` : "You're all caught up! Click 'New Task' to add something to your list." }}
      </p>
      <button v-if="searchQuery" @click="searchQuery = ''" class="btn-secondary">Clear Search</button>
    </div>

    <div v-else class="space-y-6 animate-fade-in">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TransitionGroup name="list">
          <TodoCard
            v-for="todo in filteredTodos"
            :key="todo.id"
            :todo="todo"
            @delete="deleteMutation.mutate($event)"
            :isDeleting="deleteMutation.isPending.value && deleteMutation.variables.value === todo.id"
          />
        </TransitionGroup>
      </div>

      <!-- Pagination -->
      <div class="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-800">
        <span class="text-sm text-slate-500 dark:text-slate-400">
          Showing <span class="font-medium text-slate-900 dark:text-white">{{ filteredTodos.length }}</span> tasks
        </span>
        <div class="flex gap-2">
          <button
            @click="handlePageChange('prev')"
            :disabled="skip === 0"
            class="btn-secondary px-3 py-1.5"
          >
            Previous
          </button>
          <button
            @click="handlePageChange('next')"
            :disabled="data && data.todos.length < limit"
            class="btn-secondary px-3 py-1.5"
          >
            Next
          </button>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <CreateTodoModal
      v-if="isCreateModalOpen"
      @close="isCreateModalOpen = false"
      @submit="createMutation.mutate($event)"
    />
  </div>
</template>
