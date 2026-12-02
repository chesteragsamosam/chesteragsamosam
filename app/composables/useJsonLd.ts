import { profile } from '#shared/profile'

export function useJsonLd() {
  const config = useRuntimeConfig()
  const siteUrl = config.public.siteUrl.replace(/\/+$/, '')
  const personId = `${siteUrl}/#person`
  const websiteId = `${siteUrl}/#website`
  const faqId = `${siteUrl}/#faq`
  const serviceId = `${siteUrl}/#service`
  // Build-time stamp: a real freshness signal for search and answer engines,
  // instead of a hand-edited date that goes stale on the next deploy.
  const dateModified = (new Date()).toISOString().slice(0, 10)

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    alternateName: ['Chester Agsamosam', 'CA', 'chesteragsamosam'],
    givenName: 'Chester',
    familyName: 'Agsamosam',
    jobTitle: [profile.title, 'AI Engineer'],
    hasOccupation: {
      '@type': 'Occupation',
      name: profile.title,
      occupationLocation: { '@type': 'Country', name: 'Philippines' },
      skills: 'AI agents, tool calling, Model Context Protocol, retrieval-augmented generation, workflow automation, LLM integration, TypeScript, full-stack web engineering',
    },
    description: profile.headline,
    url: siteUrl,
    image: {
      '@type': 'ImageObject',
      url: `${siteUrl}/${profile.photo.src}`,
      contentUrl: `${siteUrl}/${profile.photo.src}`,
      caption: profile.photo.alt,
    },
    email: profile.contact.email,
    telephone: profile.contact.phone,
    nationality: {
      '@type': 'Country',
      name: 'Philippines',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lipa City',
      addressRegion: 'Batangas',
      addressCountry: 'PH',
    },
    worksFor: {
      '@type': 'Organization',
      name: 'Ascendion',
      url: 'https://ascendion.com',
    },
    alumniOf: profile.education.map((edu) => ({
      '@type': 'EducationalOrganization',
      name: edu.school.split(' (')[0],
      description: edu.degree,
    })),
    sameAs: [
      profile.contact.linkedin,
      'https://github.com/chesteragsamosam',
    ],
    knowsAbout: [
      'AI Agents',
      'Agentic Engineering',
      'Agentic AI',
      'Large Language Models',
      'LLM Integration',
      'Tool Calling',
      'Workflow Automation',
      'Retrieval-Augmented Generation',
      'Model Context Protocol',
      'Prompt Engineering',
      'AI Evaluation',
      'Cloudflare Workers',
      'Vue.js',
      'Vue 3',
      'TypeScript',
      'JavaScript',
      'Svelte',
      'Tailwind CSS',
      'Laravel',
      'Web Application Development',
      'Digital Wallet Platforms',
      'Web Components',
      'Nuxt.js',
      'Full-Stack Engineering',
    ],
    knowsLanguage: profile.languages.map((l) => ({
      '@type': 'Language',
      name: l.name,
    })),
    // Each service is offered by the Person entity, so "AI agent developer
    // for hire" style queries resolve to a concrete offer rather than a bio.
    makesOffer: profile.services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.outcome,
        serviceType: service.title,
        provider: { '@id': personId },
        areaServed: { '@type': 'Place', name: 'Worldwide' },
      },
      availability: 'https://schema.org/InStock',
    })),
    subjectOf: { '@id': faqId },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: `${profile.name} — Portfolio`,
    url: siteUrl,
    description: profile.summary,
    inLanguage: 'en-US',
    dateModified,
    publisher: {
      '@id': personId,
    },
    author: {
      '@id': personId,
    },
  }

  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: `${profile.name} — AI Agentic Engineer Portfolio`,
    isPartOf: {
      '@id': websiteId,
    },
    about: {
      '@id': personId,
    },
    mainEntity: {
      '@id': personId,
    },
    inLanguage: 'en-US',
    dateModified,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${siteUrl}/og-image.png`,
    },
    hasPart: [{ '@id': faqId }, { '@id': serviceId }],
  }

  // AEO: the questions people actually type, paired with answers that stand
  // alone when an answer engine quotes one in isolation.
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': faqId,
    url: `${siteUrl}/#faq`,
    inLanguage: 'en-US',
    dateModified,
    about: { '@id': personId },
    isPartOf: { '@id': websiteId },
    mainEntity: profile.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
        author: { '@id': personId },
      },
    })),
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': serviceId,
    name: `${profile.name} — AI Agent Development & Automation`,
    description: profile.summary,
    url: `${siteUrl}/#services`,
    image: `${siteUrl}/og-image.png`,
    founder: { '@id': personId },
    employee: { '@id': personId },
    email: profile.contact.email,
    telephone: profile.contact.phone,
    areaServed: { '@type': 'Place', name: 'Worldwide' },
    availableLanguage: profile.languages.map((l) => ({
      '@type': 'Language',
      name: l.name,
    })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lipa City',
      addressRegion: 'Batangas',
      addressCountry: 'PH',
    },
    knowsAbout: ['AI agents', 'Workflow automation', 'Retrieval-augmented generation', 'Model Context Protocol', 'LLM product features'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'AI engineering services',
      itemListElement: profile.services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.outcome,
          serviceOutput: service.deliverables.join(', '),
        },
      })),
    },
  }

  // Associates the portfolio entity with each shipped product, so an engine
  // asked "what has Chester Agsamosam built?" has an enumerable answer.
  const projectsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${siteUrl}/#projects`,
    name: `Projects by ${profile.name}`,
    numberOfItems: profile.projects.length,
    itemListElement: profile.projects.map((project, index) => {
      const href = project.links[0]?.href
      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: project.name,
          applicationCategory: 'WebApplication',
          description: project.description,
          abstract: project.tagline,
          ...(href ? { url: href, sameAs: href } : {}),
          ...('stack' in project && project.stack
            ? { keywords: (project.stack as readonly string[]).join(', ') }
            : {}),
          image: `${siteUrl}/projects/${project.slug}-desktop.jpg`,
          author: { '@id': personId },
          creator: { '@id': personId },
          operatingSystem: 'Web browser',
        },
      }
    }),
  }

  function getBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    }
  }

  return {
    personSchema,
    websiteSchema,
    profilePageSchema,
    faqSchema,
    serviceSchema,
    projectsSchema,
    getBreadcrumbSchema,
    dateModified,
    siteUrl,
  }
}
