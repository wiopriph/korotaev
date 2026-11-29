<script setup lang="ts">
import { site } from '~/site.config'

const { t } = useI18n({ useScope: 'local' })
const localeHead = useLocaleHead({ lang: false, dir: false })

useHead(() => ({
  link: localeHead.value.link,
  meta: localeHead.value.meta,
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        mainEntity: {
          '@type': 'Person',
          '@id': `${site.url}/#person`,
          name: t('name'),
          alternateName: site.nameVariants.filter((variant) => variant !== t('name')),
          jobTitle: t('role'),
          description: t('description'),
          url: site.url,
          email: site.email,
          sameAs: site.profiles,
        },
      }),
    },
  ],
}))

useSeoMeta({
  title: () => t('title'),
  description: () => t('description'),
  ogType: 'website',
  ogSiteName: () => t('name'),
  ogTitle: () => t('title'),
  ogDescription: () => t('description'),
  twitterCard: 'summary',
  twitterTitle: () => t('title'),
  twitterDescription: () => t('description'),
})
</script>

<template>
  <div>
    <header>
      <h1 class="text-[2rem] leading-tight font-semibold tracking-tight sm:text-[2.5rem]">
        {{ t('name') }}
      </h1>
      <p class="mt-3 text-sm text-muted sm:text-base">
        {{ t('role') }}
      </p>
    </header>

    <section :aria-label="t('contact')" class="mt-8 sm:mt-10">
      <ul class="flex flex-wrap gap-x-6 gap-y-3">
        <li v-for="contact in site.contacts" :key="contact.id">
          <ULink
            raw
            :to="contact.url"
            :target="contact.url.startsWith('http') ? '_blank' : undefined"
            class="group inline-flex items-center gap-2 text-sm font-medium sm:text-base"
          >
            <UIcon
              :name="contact.icon"
              class="size-4 shrink-0 text-muted transition-colors duration-200 group-hover:text-default"
            />
            {{ t(`contacts.${contact.id}`) }}
          </ULink>
        </li>
      </ul>
    </section>

    <section aria-labelledby="projects-heading" class="mt-20 sm:mt-28">
      <h2
        id="projects-heading"
        class="text-[0.6875rem] font-medium tracking-[0.16em] text-muted uppercase sm:text-xs"
      >
        {{ t('projectsHeading') }}
      </h2>
      <ul class="mt-3 divide-y divide-default">
        <li v-for="project in site.projects" :key="project.id">
          <ULink
            raw
            :to="project.url"
            target="_blank"
            class="group flex items-center justify-between gap-6 py-5"
          >
            <span class="min-w-0">
              <span class="block font-medium">{{ project.name }}</span>
              <span class="mt-1 block text-sm text-muted">{{ t(`projects.${project.id}`) }}</span>
            </span>
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4 shrink-0 text-muted transition-colors duration-200 group-hover:text-default"
            />
          </ULink>
        </li>
      </ul>
    </section>
  </div>
</template>

<i18n lang="json">
{
  "en": {
    "name": "Evgenii Korotaev",
    "role": "Software Engineer & Entrepreneur",
    "title": "Evgenii Korotaev - Software Engineer & Entrepreneur",
    "description": "I build digital products, automate business operations, and develop my own businesses across international markets.",
    "contact": "Contact",
    "contacts": {
      "telegram": "Telegram",
      "email": "Email"
    },
    "projectsHeading": "Projects",
    "projects": {
      "amoda": "Online clothing store in Angola",
      "supermanSamui": "Construction & heavy equipment in Thailand",
      "tonlog": "Job and work tracking for heavy equipment",
      "amboMarket": "Classifieds platform in Angola",
      "boleia": "Shared rides between cities in Angola"
    }
  },
  "ru": {
    "name": "Евгений Коротаев",
    "role": "Разработчик и предприниматель",
    "title": "Евгений Коротаев - разработчик и предприниматель",
    "description": "Создаю цифровые продукты, автоматизирую бизнес-процессы и развиваю собственные компании на международных рынках.",
    "contact": "Контакты",
    "contacts": {
      "telegram": "Telegram",
      "email": "Почта"
    },
    "projectsHeading": "Проекты",
    "projects": {
      "amoda": "Интернет-магазин одежды в Анголе",
      "supermanSamui": "Строительство и спецтехника в Таиланде",
      "tonlog": "Учёт заявок и работы спецтехники",
      "amboMarket": "Платформа объявлений в Анголе",
      "boleia": "Поиск попутчиков между городами Анголы"
    }
  },
  "pt": {
    "name": "Evgenii Korotaev",
    "role": "Engenheiro de Software e Empreendedor",
    "title": "Evgenii Korotaev - Engenheiro de Software e Empreendedor",
    "description": "Crio produtos digitais, automatizo operações de negócio e desenvolvo as minhas próprias empresas em mercados internacionais.",
    "contact": "Contacto",
    "contacts": {
      "telegram": "Telegram",
      "email": "Email"
    },
    "projectsHeading": "Projetos",
    "projects": {
      "amoda": "Loja de roupa online em Angola",
      "supermanSamui": "Construção e equipamento pesado na Tailândia",
      "tonlog": "Registo de pedidos e trabalhos de equipamento pesado",
      "amboMarket": "Plataforma de classificados em Angola",
      "boleia": "Boleias entre cidades de Angola"
    }
  }
}
</i18n>
