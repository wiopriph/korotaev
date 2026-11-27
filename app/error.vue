<script setup lang="ts">
import type { NuxtError } from '#app'
// Unknown routes are handled by the catch-all page; this only renders the root 404.html
defineProps<{ error: NuxtError }>()

const NotFoundPage = defineAsyncComponent(() => import('~/pages/[...slug].vue'))
</script>

<template>
  <NuxtLayout>
    <NotFoundPage />
  </NuxtLayout>
</template>
