interface Project {
  name: string
  description: string
  url: string
}

interface Contact {
  label: string
  url: string
  icon: string
}

interface SiteConfig {
  url: string
  name: string
  role: string
  title: string
  description: string
  projects: Project[]
  email: string
  telegramUrl: string
  contacts: Contact[]
}

const email = 'hi@korotaev.es'
const telegramUrl = 'https://t.me/wiopriph'

export const site: SiteConfig = {
  url: 'https://korotaev.es',
  name: 'Evgenii Korotaev',
  role: 'Software Engineer & Entrepreneur',
  title: 'Evgenii Korotaev — Software Engineer & Entrepreneur',
  description:
    'I build digital products, automate business operations, and develop technology-driven businesses across international markets.',
  projects: [
    {
      name: 'Ambo Market',
      description: 'Classifieds platform in Angola',
      url: 'https://ambo.market',
    },
    {
      name: 'Amoda',
      description: 'Fashion & e-commerce in Angola',
      url: 'https://amoda.ao',
    },
    {
      name: 'Boleia',
      description: 'Intercity ridesharing platform in Angola',
      url: 'https://boleia.ao',
    },
    {
      name: 'Superman Samui',
      description: 'Construction & heavy equipment in Thailand',
      url: 'https://supermansamui.com',
    },
    {
      name: 'TonLog',
      description: 'Business management software for heavy equipment operators',
      url: 'https://tonlog.com',
    },
  ],
  email,
  telegramUrl,
  contacts: [
    { label: 'Telegram', url: telegramUrl, icon: 'i-lucide-send' },
    { label: 'Email', url: `mailto:${email}`, icon: 'i-lucide-mail' },
  ],
}
