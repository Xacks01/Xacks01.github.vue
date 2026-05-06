<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Todo } from '@/types'

interface Props {
  todo: Todo
  isDeleting?: boolean
}

const props = withDefaults(defineProps<Props>(), { isDeleting: false })
const emit = defineEmits<{ delete: [id: number] }>()

const handleDelete = (e: Event) => {
  e.preventDefault()
  e.stopPropagation()
  emit('delete', props.todo.id)
}
</script>

<template>
  <RouterLink
    :to="`/todos/${todo.id}`"
    class="group block card p-5 hover:shadow-md hover:border-brand-200 dark:hover:border-brand-800 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:focus:ring-offset-[#0a0a12]"
    :aria-label="`View todo: ${todo.title}`"
  >
    <div class="flex items-start gap-4">
      <!-- Checkbox indicator -->
      <div
        class="flex-shrink-0 w-5 h-5 mt-0.5 rounded-full border-2 flex items-center justify-center transition-colors"
        :class="todo.completed
          ? 'bg-emerald-500 border-emerald-500'
          : 'border-slate-300 dark:border-slate-600 group-hover:border-brand-400'"
        aria-hidden="true"
      >
        <svg v-if="todo.completed" class="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <p
          class="text-sm font-medium leading-snug transition-colors"
          :class="todo.completed
            ? 'text-slate-400 dark:text-slate-500 line-through'
            : 'text-slate-800 dark:text-slate-200 group-hover:text-brand-600 dark:group-hover:text-brand-400'"
        >
          {{ todo.title }}
        </p>
        <div class="flex items-center gap-2 mt-2">
          <span
            class="badge"
            :class="todo.completed ? 'badge-completed' : 'badge-pending'"
          >
            {{ todo.completed ? 'Completed' : 'Pending' }}
          </span>
          <span class="text-xs text-slate-400 dark:text-slate-500">
            #{{ todo.id }} · User {{ todo.userId }}
          </span>
        </div>
      </div>

      <!-- Delete button -->
      <button
        @click="handleDelete"
        :disabled="isDeleting"
        class="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-50 dark:hover:bg-red-950/40 text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-all duration-200 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-400"
        aria-label="Delete todo"
      >
        <svg v-if="!isDeleting" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
        <svg v-else class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      </button>
    </div>
  </RouterLink>
</template>
