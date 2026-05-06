<script setup lang="ts">
import type { FilterStatus } from '@/types'

const props = defineProps<{ modelValue: FilterStatus; counts: Record<FilterStatus, number> }>()
const emit = defineEmits<{ 'update:modelValue': [v: FilterStatus] }>()

const filters: { label: string; value: FilterStatus }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Completed', value: 'completed' },
]
</script>

<template>
  <div role="group" aria-label="Filter todos" class="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
    <button
      v-for="f in filters"
      :key="f.value"
      :id="`filter-${f.value}`"
      @click="emit('update:modelValue', f.value)"
      class="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
      :class="props.modelValue === f.value
        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'"
      :aria-pressed="props.modelValue === f.value"
    >
      {{ f.label }}
      <span
        class="text-xs px-1.5 py-0.5 rounded-full"
        :class="props.modelValue === f.value
          ? 'bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300'
          : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'"
      >
        {{ props.counts[f.value] }}
      </span>
    </button>
  </div>
</template>
