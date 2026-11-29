// Language-independent data only. Translatable text lives in the <i18n> blocks of the pages.

interface Project {
  id: string
  name: string
  url: string
}

interface Contact {
  id: string
  url: string
  icon: string
}

interface SiteConfig {
  url: string
  email: string
  telegramUrl: string
  nameVariants: string[]
  profiles: string[]
  projects: Project[]
  contacts: Contact[]
}

const email = 'hi@korotaev.es'
const telegramUrl = 'https://t.me/wiopriph'

export const site: SiteConfig = {
  url: 'https://korotaev.es',
  email,
  telegramUrl,
  // Every spelling the name is searched by; feeds schema.org alternateName
  nameVariants: ['Evgenii Korotaev', 'Евгений Коротаев', 'Evgeny Korotaev'],
  // Feeds schema.org sameAs, so search engines link the site and the profiles to one person
  profiles: [
    'https://www.linkedin.com/in/ekorotaev',
    'https://github.com/wiopriph',
    'https://www.facebook.com/ekorotaev',
    telegramUrl,
  ],
  projects: [
    { id: 'amoda', name: 'Amoda', url: 'https://amoda.ao' },
    { id: 'supermanSamui', name: 'Superman Samui', url: 'https://supermansamui.com' },
    { id: 'tonlog', name: 'TonLog', url: 'https://tonlog.com' },
    { id: 'amboMarket', name: 'Ambo Market', url: 'https://ambo.market' },
    { id: 'boleia', name: 'Boleia', url: 'https://boleia.ao' },
  ],
  contacts: [
    { id: 'telegram', url: telegramUrl, icon: 'i-lucide-send' },
    { id: 'email', url: `mailto:${email}`, icon: 'i-lucide-mail' },
  ],
}
