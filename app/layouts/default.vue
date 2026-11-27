<script setup lang="ts">
import { site } from '~/site.config'

const year = new Date().getFullYear()
</script>

<template>
  <UContainer class="flex min-h-dvh flex-col pt-20 pb-10 sm:pt-36 sm:pb-12">
    <main class="flex-1">
      <slot />
    </main>

    <footer class="mt-24 text-xs text-muted sm:mt-32">
      © {{ year }} {{ site.name }}
    </footer>
  </UContainer>
</template>
