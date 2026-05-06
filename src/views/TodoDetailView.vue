<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { fetchTodoById, deleteTodo } from '@/api/todos'
import { useToast } from '@/composables/useToast'

const route = useRoute()
const router = useRouter()
const queryClient = useQueryClient()
const toast = useToast()

const todoId = parseInt(route.params.id as string)

const { data: todo, isLoading, isError } = useQuery({
  queryKey: ['todo', todoId],
  queryFn: () => fetchTodoById(todoId),
  enabled: !!todoId,
})

const deleteMutation = useMutation({
  mutationFn: (id: number) => deleteTodo(id),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] })
    toast.success('Task deleted successfully!')
    router.push('/')
  },
  onError: () => toast.error('Failed to delete task.'),
})

const goBack = () => router.back()
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-12 sm:px-6">
    <!-- Breadcrumbs/Back -->
    <button @click="goBack" class="btn-ghost mb-8 -ml-2 text-slate-500 hover:text-brand-600">
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      Back to List
    </button>

    <div v-if="isLoading" class="space-y-6">
      <div class="skeleton h-10 w-3/4"></div>
      <div class="skeleton h-48 w-full"></div>
    </div>

    <div v-else-if="isError || !todo" class="card p-12 text-center">
      <div class="w-16 h-16 bg-red-50 dark:bg-red-950/30 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Todo not found</h2>
      <p class="text-slate-500 dark:text-slate-400 mb-6">
        The task you're looking for might have been deleted or doesn't exist.
      </p>
      <button @click="router.push('/')" class="btn-primary">Return to Dashboard</button>
    </div>

    <div v-else class="animate-slide-up">
      <div class="flex items-start justify-between gap-4 mb-6">
        <h1 class="text-3xl font-bold text-slate-900 dark:text-white leading-tight">
          {{ todo.title }}
        </h1>
        <div
          class="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-colors"
          :class="todo.completed
            ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600'
            : 'bg-amber-100 dark:bg-amber-950/40 text-amber-600'"
        >
          <svg v-if="todo.completed" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>

      <div class="card p-8 space-y-8">
        <!-- Details Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div class="space-y-1">
            <p class="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Status</p>
            <p class="text-sm font-medium flex items-center gap-2" :class="todo.completed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'">
              <span class="w-2 h-2 rounded-full" :class="todo.completed ? 'bg-emerald-500' : 'bg-amber-500'"></span>
              {{ todo.completed ? 'Completed' : 'Pending Action' }}
            </p>
          </div>
          <div class="space-y-1">
            <p class="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Assigned User</p>
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center text-[10px] font-bold text-brand-700 dark:text-brand-300">
                U{{ todo.userId }}
              </div>
              <p class="text-sm font-medium text-slate-700 dark:text-slate-300">User #{{ todo.userId }}</p>
            </div>
          </div>
          <div class="space-y-1">
            <p class="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Task ID</p>
            <p class="text-sm font-medium text-slate-700 dark:text-slate-300">#{{ todo.id }}</p>
          </div>
          <div class="space-y-1">
            <p class="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Priority</p>
            <p class="text-sm font-medium text-slate-700 dark:text-slate-300">Normal</p>
          </div>
        </div>

        <!-- Description Placeholder -->
        <div class="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
          <p class="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Notes</p>
          <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            This task was fetched from the DummyJSON API. In a full-featured application, this section would contain more detailed information, sub-tasks, and activity logs related to this specific todo item.
          </p>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-4 pt-8 border-t border-slate-100 dark:border-slate-800">
          <button
            @click="deleteMutation.mutate(todo.id)"
            :disabled="deleteMutation.isPending.value"
            class="btn-danger flex-1 sm:flex-none sm:min-w-[140px]"
          >
            <svg v-if="deleteMutation.isPending.value" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete Task
          </button>
          <button class="btn-secondary flex-1 sm:flex-none sm:min-w-[140px]">
            Edit Task
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
