<script setup lang="ts">
import type { NuxtError } from '#app'
import { site } from '~/site.config'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = props.error.statusCode === 404
const heading = isNotFound ? 'Page not found' : 'Something went wrong'

useHead({
  meta: [{ name: 'robots', content: 'noindex' }],
})

useSeoMeta({
  title: `${props.error.statusCode}: ${heading}`,
})
</script>

<template>
  <NuxtLayout>
    <header>
      <h1 class="sr-only">
        {{ heading }}
      </h1>
      <p class="text-[2rem] leading-tight font-semibold tracking-tight sm:text-[2.5rem]">
        <ULink raw to="/">
          {{ site.name }}
        </ULink>
      </p>
      <p class="mt-3 text-sm text-muted sm:text-base">
        {{ site.role }}
      </p>
    </header>

    <section aria-labelledby="projects-heading" class="mt-20 sm:mt-28">
      <h2
        id="projects-heading"
        class="text-[0.6875rem] font-medium tracking-[0.16em] text-muted uppercase sm:text-xs"
      >
        Projects
      </h2>
      <ul class="mt-3 border-b border-default">
        <li class="flex items-center justify-between gap-6 py-5">
          <span class="min-w-0">
            <span class="block font-medium">{{ error.statusCode }}</span>
            <span class="mt-1 block text-sm text-muted">
              {{ isNotFound ? 'Not launched yet' : 'Temporarily out of service' }}
            </span>
          </span>
          <UIcon name="i-lucide-circle-dashed" class="size-4 shrink-0 text-muted" />
        </li>
      </ul>
    </section>

    <p class="mt-10 leading-[1.7] sm:text-lg">
      <template v-if="isNotFound">
        This page doesn't exist. If you think it should,
      </template>
      <template v-else>
        This page is broken. If it stays that way,
      </template>
      <ULink
        raw
        :to="site.telegramUrl"
        target="_blank"
        class="underline decoration-(--ui-text-muted) underline-offset-4 transition-colors duration-200 hover:decoration-(--ui-text)"
      >tell me</ULink>.
    </p>

    <ULink
      raw
      to="/"
      class="group mt-8 inline-flex items-center gap-2 text-sm font-medium sm:text-base"
    >
      <UIcon
        name="i-lucide-arrow-left"
        class="size-4 shrink-0 text-muted transition-colors duration-200 group-hover:text-default"
      />
      Back to launched projects
    </ULink>
  </NuxtLayout>
</template>
