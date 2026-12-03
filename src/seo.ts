// Per-page titles and descriptions, shared by the client (document.title)
// and the build-time prerender (scripts/prerender.mjs).

export const SITE = 'https://jesshsu.com'

export type PageMeta = { title: string; description: string }

export const seo: Record<string, PageMeta> = {
  home: {
    title: 'Jess Hsu · Senior Product Designer for B2B SaaS & AI Security',
    description:
      'Jess Hsu is a senior product designer in Taipei with 8+ years across enterprise AI security, security SaaS and Web3 products. Design systems, complex workflows and 0-to-1 product design.',
  },
  about: {
    title: 'About Jess Hsu · Senior Product Designer in Taipei',
    description:
      'Senior product designer with 8 years across enterprise AI security, security SaaS and crypto products. How I work with PMs and engineers, and how I use AI in research and prototyping.',
  },
  vulcan: {
    title: 'Vulcan · Design system for an enterprise GenAI security platform · Jess Hsu',
    description:
      'Case study: a cross-product design system, multi-step setup flows and role-based navigation for Vulcan, an enterprise GenAI security platform.',
  },
  lazyotter: {
    title: 'LazyOtter · 0-to-1 product design for a DeFi yield aggregator · Jess Hsu',
    description:
      'Case study: defining the first target audience and MVP scope for LazyOtter, a DeFi yield aggregator, and designing its end-to-end experience and brand identity.',
  },
  cymetrics: {
    title: 'Cymetrics · Dashboard redesign for a security testing SaaS · Jess Hsu',
    description:
      'Case study: restructuring the Cymetrics security testing SaaS dashboard after on-site customer interviews, and improving its workflows through usability testing.',
  },
}

// route is null for home, 'about', or a case id.
export const pathFor = (route: string | null) =>
  route === null ? '/' : route === 'about' ? '/about' : `/work/${route}`

export const metaFor = (route: string | null) => seo[route ?? 'home'] ?? seo.home
