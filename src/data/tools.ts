import { atlas } from './atlas';

/**
 * The six tools, in the order they sit on the journey ring.
 *
 * The ring runs clockwise from 11 o'clock. Community Commons comes first as 00,
 * "the other beginning": you can start where you already live instead of moving.
 * Then the main path runs 01 → 05. Each tool's position on the ring is derived
 * from its index here, so reordering this list reorders the ring.
 *
 * Copy: drafted from facts already published on this site, rewritten by
 * Gemini 4 Neon High (agy), then edited by hand against the unslop rules
 * (no em dashes, no mid-sentence colons, no puffery, no new claims).
 * Keep every figure in step with the FAQ and the Atlas itself.
 */
export interface Tool {
  /** Stable id, used for element ids and anchors. */
  id: string;
  /** Two-digit step number shown on the ring. */
  step: string;
  /** The link's headline on the ring: what you do there, in plain words. Sentence case. */
  theme: string;
  /** The tool's own name. */
  name: string;
  /** How it works, in a few words. Shown beside the tool. */
  gloss: string;
  /** A short description. Read out by screen readers with the tool's link. */
  description: string;
  href: string;
  /** Starting point of the dial's entrance animation. One tool at most. */
  start?: boolean;
}

export const tools: Tool[] = [
  {
    id: 'commons',
    step: '00',
    theme: 'Build community where you live',
    name: 'Community Commons',
    gloss: 'a field guide, no moving needed',
    description:
      'Map shared spaces in your building and plan a project with your neighbours.',
    href: 'https://commons.regencommunity.tools',
  },
  {
    id: 'compass',
    step: '01',
    theme: 'Find communities to visit',
    name: 'Community Compass',
    gloss: 'answer a few questions',
    description:
      'Answer questions about what you want. See which communities match and why.',
    href: 'https://compass.regencommunity.tools',
    start: true,
  },
  {
    id: 'atlas',
    step: '02',
    theme: `Browse ${atlas.mapped} communities`,
    name: 'The Living Atlas',
    gloss: 'every entry sourced and dated',
    description:
      `Browse communities in ${atlas.countries} countries and territories. Each listing includes its source and the date it was checked.`,
    href: atlas.url,
  },
  {
    id: 'land',
    step: '03',
    theme: 'Compare 30 regions',
    name: 'Land Selection Framework',
    gloss: 'filter by climate, water and six other criteria',
    description:
      'Filter 30 example regions in Europe and North America by eight criteria. Compare the results side by side.',
    href: 'https://land-selection-framework.regencommunity.tools',
  },
  {
    id: 'whoholds',
    step: '04',
    theme: 'Check land, money and power',
    name: 'Who Holds This?',
    gloss: 'could one person sell the land?',
    description:
      'Answer seven questions about ownership and decision-making. Print a list of issues to discuss with the group.',
    href: 'https://whoholds.regencommunity.tools',
  },
  {
    id: 'ledger',
    step: '05',
    theme: 'See which bills you’d still pay',
    name: 'The Resourcing Ledger',
    gloss: 'turn unknown costs into questions to ask',
    description:
      'Sort expenses into what the community covers and what you pay. Print a list of questions about costs you’re unsure of.',
    href: '/ledger/',
  },
];
