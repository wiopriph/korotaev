<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' })
const { locale, locales } = useI18n({ useScope: 'global' })
const switchLocalePath = useSwitchLocalePath()
const localeHead = useLocaleHead({ seo: false })

const year = new Date().getFullYear()

useHead(() => ({ htmlAttrs: localeHead.value.htmlAttrs }))
</script>

<template>
  <UContainer class="flex min-h-dvh flex-col pt-20 pb-10 sm:pt-36 sm:pb-12">
    <main class="flex-1">
      <slot />
    </main>

    <footer class="mt-24 flex items-center justify-between gap-6 text-xs text-muted sm:mt-32">
      <span>© {{ year }} {{ t('name') }}</span>
      <nav :aria-label="t('language')">
        <ul class="flex gap-4">
          <li v-for="item in locales" :key="item.code">
            <ULink
              raw
              :locale="false"
              :to="switchLocalePath(item.code)"
              :hreflang="item.language"
              :aria-current="item.code === locale ? 'true' : undefined"
              class="-my-2 block py-2 transition-colors duration-200 hover:text-default"
              :class="{ 'text-default': item.code === locale }"
            >
              {{ item.name }}
            </ULink>
          </li>
        </ul>
      </nav>
    </footer>
  </UContainer>
</template>

<i18n lang="json">
{
  "en": {
    "name": "Evgenii Korotaev",
    "language": "Language"
  },
  "ru": {
    "name": "Евгений Коротаев",
    "language": "Язык"
  },
  "pt": {
    "name": "Evgenii Korotaev",
    "language": "Idioma"
  }
}
</i18n>
