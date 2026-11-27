<script setup lang="ts">
import { site } from '~/site.config'

const { t } = useI18n({ useScope: 'local' })

// Static hosts set the 404 status themselves; this covers the dev server
const event = useRequestEvent()
if (event && !import.meta.prerender) {
  setResponseStatus(event, 404)
}

useHead({
  meta: [{ name: 'robots', content: 'noindex' }],
})

useSeoMeta({
  title: () => `404: ${t('heading')}`,
})
</script>

<template>
  <div>
    <header>
      <h1 class="sr-only">
        {{ t('heading') }}
      </h1>
      <p class="text-[2rem] leading-tight font-semibold tracking-tight sm:text-[2.5rem]">
        <ULink raw to="/">
          {{ t('name') }}
        </ULink>
      </p>
      <p class="mt-3 text-sm text-muted sm:text-base">
        {{ t('role') }}
      </p>
    </header>

    <section aria-labelledby="projects-heading" class="mt-20 sm:mt-28">
      <h2
        id="projects-heading"
        class="text-[0.6875rem] font-medium tracking-[0.16em] text-muted uppercase sm:text-xs"
      >
        {{ t('projectsHeading') }}
      </h2>
      <ul class="mt-3 border-b border-default">
        <li class="flex items-center justify-between gap-6 py-5">
          <span class="min-w-0">
            <span class="block font-medium">404</span>
            <span class="mt-1 block text-sm text-muted">{{ t('status') }}</span>
          </span>
          <UIcon name="i-lucide-circle-dashed" class="size-4 shrink-0 text-muted" />
        </li>
      </ul>
    </section>

    <i18n-t keypath="body" tag="p" class="mt-10 leading-[1.7] sm:text-lg">
      <template #link>
        <ULink
          raw
          :to="site.telegramUrl"
          target="_blank"
          class="underline decoration-(--ui-text-muted) underline-offset-4 transition-colors duration-200 hover:decoration-(--ui-text)"
        >{{ t('bodyLink') }}</ULink>
      </template>
    </i18n-t>

    <ULink
      raw
      to="/"
      class="group mt-8 inline-flex items-center gap-2 text-sm font-medium sm:text-base"
    >
      <UIcon
        name="i-lucide-arrow-left"
        class="size-4 shrink-0 text-muted transition-colors duration-200 group-hover:text-default"
      />
      {{ t('back') }}
    </ULink>
  </div>
</template>

<i18n lang="json">
{
  "en": {
    "name": "Evgenii Korotaev",
    "role": "Software Engineer & Entrepreneur",
    "heading": "Page not found",
    "projectsHeading": "Projects",
    "status": "Not launched yet",
    "body": "This page doesn't exist. If you think it should, {link}.",
    "bodyLink": "tell me",
    "back": "Back to launched projects"
  },
  "ru": {
    "name": "Евгений Коротаев",
    "role": "Разработчик и предприниматель",
    "heading": "Страница не найдена",
    "projectsHeading": "Проекты",
    "status": "Ещё не запущен",
    "body": "Этой страницы не существует. Если считаете, что она нужна, {link}.",
    "bodyLink": "напишите мне",
    "back": "Назад к запущенным проектам"
  },
  "pt": {
    "name": "Evgenii Korotaev",
    "role": "Engenheiro de Software e Empreendedor",
    "heading": "Página não encontrada",
    "projectsHeading": "Projetos",
    "status": "Ainda não lançado",
    "body": "Esta página não existe. Se acha que devia existir, {link}.",
    "bodyLink": "diga-me",
    "back": "Voltar aos projetos lançados"
  }
}
</i18n>
