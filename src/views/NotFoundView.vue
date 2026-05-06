<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="max-w-xl mx-auto px-4 py-24 text-center">
    <div class="relative inline-block mb-12">
      <div class="text-[120px] font-black text-slate-100 dark:text-slate-800 leading-none select-none">
        404
      </div>
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="w-24 h-24 bg-brand-500 rounded-3xl rotate-12 flex items-center justify-center shadow-2xl shadow-brand-500/40">
          <svg class="w-12 h-12 text-white -rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
    </div>

    <h1 class="text-3xl font-bold text-slate-900 dark:text-white mb-4">
      Lost in Space?
    </h1>
    <p class="text-slate-500 dark:text-slate-400 mb-10 text-lg">
      The page you're looking for doesn't exist or has been moved to another coordinate.
    </p>

    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <button @click="router.push('/')" class="btn-primary px-8 py-3">
        Back to Dashboard
      </button>
      <button @click="router.back()" class="btn-secondary px-8 py-3">
        Previous Page
      </button>
    </div>
  </div>
</template>
