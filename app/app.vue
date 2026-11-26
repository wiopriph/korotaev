<script setup lang="ts">
import { site } from '~/site.config'

const year = new Date().getFullYear()

useHead({
  link: [{ rel: 'canonical', href: site.url }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: site.name,
        jobTitle: site.role,
        description: site.description,
        url: site.url,
        email: site.email,
        sameAs: [site.telegramUrl],
      }),
    },
  ],
})

useSeoMeta({
  title: site.title,
  description: site.description,
  ogType: 'website',
  ogSiteName: site.name,
  ogTitle: site.title,
  ogDescription: site.description,
  ogUrl: site.url,
  ogLocale: 'en_US',
  twitterCard: 'summary',
  twitterTitle: site.title,
  twitterDescription: site.description,
})
</script>

<template>
  <UContainer class="flex min-h-dvh flex-col pt-20 pb-10 sm:pt-36 sm:pb-12">
    <main class="flex-1">
      <header>
        <h1 class="text-[2rem] leading-tight font-semibold tracking-tight sm:text-[2.5rem]">
          {{ site.name }}
        </h1>
        <p class="mt-3 text-sm text-muted sm:text-base">
          {{ site.role }}
        </p>
      </header>

      <section aria-label="Contact" class="mt-8 sm:mt-10">
        <ul class="flex flex-wrap gap-x-6 gap-y-3">
          <li v-for="contact in site.contacts" :key="contact.url">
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
              {{ contact.label }}
            </ULink>
          </li>
        </ul>
      </section>


      <section aria-labelledby="projects-heading" class="mt-20 sm:mt-28">
        <h2
          id="projects-heading"
          class="text-[0.6875rem] font-medium tracking-[0.16em] text-muted uppercase sm:text-xs"
        >
          Projects
        </h2>
        <ul class="mt-3 divide-y divide-default">
          <li v-for="project in site.projects" :key="project.url">
            <ULink
              raw
              :to="project.url"
              target="_blank"
              class="group flex items-center justify-between gap-6 py-5"
            >
              <span class="min-w-0">
                <span class="block font-medium">{{ project.name }}</span>
                <span class="mt-1 block text-sm text-muted">{{ project.description }}</span>
              </span>
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-4 shrink-0 text-muted transition-colors duration-200 group-hover:text-default"
              />
            </ULink>
          </li>
        </ul>
      </section>
    </main>

    <footer class="mt-24 text-xs text-muted sm:mt-32">
      © {{ year }} {{ site.name }}
    </footer>
  </UContainer>
</template>
