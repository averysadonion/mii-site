import type { Card } from './types'

/**
 * Work experience content, as Card objects — the same shape as projects.
 *
 * PLACEHOLDER FILE. The RBC card is filled in from docs/card_template.png and
 * needs confirming. The other two only have organisation names, because
 * inventing titles, dates or accomplishments is explicitly out of bounds.
 *
 * Find everything still outstanding with:
 *   grep -rn "TODO" src/data
 */

/** Newest role first. Array order is the order shown in the timeline. */
export const experience: Card[] = [
  {
    id: 'rbc',
    title: 'RBC',
    subtitle: 'Software Engineer Intern',
    description:
      'Developed and maintained production SRE tooling for core banking apps and built automation workflows used by 800+ apps at the bank.',
    date: '09/2025 - 04/2026',
    // TODO: add the RBC logo to src/assets and reference it here.
  },
  {
    id: 'chromatic-data',
    title: 'Chromatic Data',
    // TODO: confirm job title.
    subtitle: 'TODO',
    description: 'TODO: one or two sentences describing the role and its scope.',
    // TODO: confirm real start and end dates.
    date: 'TODO',
  },
  {
    id: 'kevares',
    title: 'Kevares Autonomous Services',
    // TODO: confirm job title.
    subtitle: 'TODO',
    description: 'TODO: one or two sentences describing the role and its scope.',
    // TODO: confirm real start and end dates.
    date: 'TODO',
  },
]
