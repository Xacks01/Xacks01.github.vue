<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { CreateTodoPayload } from '@/types'

const emit = defineEmits<{
  close: []
  submit: [payload: CreateTodoPayload]
}>()

const isSubmitting = ref(false)
const form = reactive({ title: '', completed: false })
const error = ref('')

const handleSubmit = async () => {
  if (!form.title.trim()) {
    error.value = 'Please enter a task title.'
    return
  }
  isSubmitting.value = true
  error.value = ''
  try {
    await emit('submit', { title: form.title.trim(), completed: form.completed })
    form.title = ''
    form.completed = false
    emit('close')
  } finally {
    isSubmitting.value = false
  }
}

const handleBackdropClick = (e: MouseEvent) => {
  if ((e.target as HTMLElement).id === 'modal-backdrop') {
    emit('close')
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      id="modal-backdrop"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop bg-black/50 dark:bg-black/70 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      @click="handleBackdropClick"
      @keydown.escape="emit('close')"
    >
      <div class="w-full max-w-md card p-6 shadow-2xl animate-slide-up">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 id="modal-title" class="text-lg font-bold text-slate-900 dark:text-white">
              New Task
            </h2>
            <p class="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Add a task to your todo list
            </p>
          </div>
          <button
            @click="emit('close')"
            class="btn-ghost w-8 h-8 p-0 justify-center rounded-lg"
            aria-label="Close dialog"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" novalidate>
          <div class="space-y-4">
            <!-- Title -->
            <div>
              <label for="todo-title" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Task title <span class="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="todo-title"
                v-model="form.title"
                type="text"
                class="input"
                placeholder="e.g. Design new landing page..."
                autocomplete="off"
                autofocus
                :aria-invalid="!!error"
                :aria-describedby="error ? 'title-error' : undefined"
              />
              <p v-if="error" id="title-error" role="alert" class="mt-1.5 text-xs text-red-500">
                {{ error }}
              </p>
            </div>

            <!-- Completed checkbox -->
            <label class="flex items-center gap-3 cursor-pointer group" for="todo-completed">
              <div class="relative">
                <input
                  id="todo-completed"
                  v-model="form.completed"
                  type="checkbox"
                  class="sr-only"
                />
                <div
                  class="w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200"
                  :class="form.completed
                    ? 'bg-brand-600 border-brand-600'
                    : 'border-slate-300 dark:border-slate-600 group-hover:border-brand-400'"
                >
                  <svg v-if="form.completed" class="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <span class="text-sm text-slate-700 dark:text-slate-300 select-none">
                Mark as completed
              </span>
            </label>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              @click="emit('close')"
              class="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="submit-todo-btn"
              :disabled="isSubmitting"
              class="btn-primary flex-1"
            >
              <svg v-if="isSubmitting" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              {{ isSubmitting ? 'Adding...' : 'Add Task' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
