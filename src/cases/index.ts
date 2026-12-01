import type { Lang } from '../content'
import { cymetrics } from './cymetrics'
import { cymetricsEn } from './cymetrics.en'
import { lazyotter } from './lazyotter'
import { lazyotterEn } from './lazyotter.en'
import { localize } from './localize'
import { vulcan, type CaseData } from './vulcan'
import { vulcanEn } from './vulcan.en'

export const cases: Record<string, Record<Lang, CaseData>> = {
  vulcan: {
    zh: vulcan,
    en: localize(vulcan, vulcanEn, 'vulcan', {
      'works/vulcan/persona.jpg': 'works/vulcan/persona.en.jpg',
      'works/vulcan/journey.jpg': 'works/vulcan/journey.en.jpg',
    }),
  },
  lazyotter: {
    zh: lazyotter,
    en: localize(lazyotter, lazyotterEn, 'lazyotter', {
      'works/lazyotter/personas.png': 'works/lazyotter/personas.en.png',
      'works/lazyotter/matt.jpg': 'works/lazyotter/matt.en.jpg',
      'works/lazyotter/journey.jpg': 'works/lazyotter/journey.en.jpg',
    }),
  },
  cymetrics: {
    zh: cymetrics,
    en: localize(cymetrics, cymetricsEn, 'cymetrics'),
  },
}
