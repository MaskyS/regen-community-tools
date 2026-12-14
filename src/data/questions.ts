import { atlas } from './atlas';

// Render these answers both on the page and in its FAQPage metadata.
export interface Question {
  id: string;
  question: string;
  answer?: string;
  rows?: [label: string, text: string, href?: string][];
  copyLabel?: string;
  link?: { label: string; href: string };
}

export const questions: Question[] = [
  {
    id: 'start',
    question: 'Which tool should I start with?',
    rows: [
      ['I know where I want to live', 'Browse the area in the Living Atlas', atlas.url],
      ['I want ideas for places to visit', 'Get suggestions from Community Compass', 'https://compass.regencommunity.tools'],
      ['I want to stay where I am', 'Plan a project with neighbours in Community Commons', 'https://commons.regencommunity.tools'],
    ],
  },
  {
    id: 'privacy',
    question: 'What happens to my data?',
    answer: 'No account is required. We don’t sell personal data or use advertising trackers.',
    rows: [
      ['Community Commons', 'Your work stays in this browser. Anyone with a workbench link you share can read what you included.'],
      ['Who Holds This? and the Ledger', 'This browser saves your answers locally.'],
      ['Compass', 'The server scores your answers and discards them. Saved progress stays in this browser. Chat messages go to Anthropic. Signing up in Compass sends your email and region to its mailing list and to Gustaf via FormSubmit.'],
      ['Maps', 'Map providers see your IP address when you open a map in Compass or the Atlas. The Atlas also loaded Google Fonts when we checked in July 2026.'],
      ['Page views', 'This page, Compass and Land Selection use Vercel Analytics to count visits and approximate location without cookies.'],
      ['Email updates', 'This signup form sends your email address to the Compass mailing list.'],
      ['Feedback', 'FormSubmit emails Gustaf your responses, optional reply address, page URL and referring page.'],
    ],
    link: { label: 'Request a copy, correction or deletion', href: 'mailto:gustaf@islands-of-coherence.com?subject=Personal%20data%20request' },
  },
  {
    id: 'matches',
    question: 'What does a Compass match mean?',
    answer: 'Compass compares your answers with community listings. Each suggestion shows which preferences matched. Ask the community whether it welcomes visitors before making plans.',
    link: { label: 'Find communities to visit', href: 'https://compass.regencommunity.tools' },
  },
  {
    id: 'visiting',
    question: 'What should I ask before joining?',
    copyLabel: 'Copy questions',
    rows: [
      ['Land', 'Who can sell the land, and whose consent do they need?'],
      ['Money', 'If I left, how soon could I get my deposit back?'],
      ['Decisions', 'What happened the last time residents disagreed with a decision?'],
    ],
    link: { label: 'Check land, money and power', href: 'https://whoholds.regencommunity.tools' },
  },
  {
    id: 'coverage',
    question: 'How many intentional communities exist?',
    answer: `There’s no global census. The Atlas draws on ${atlas.records} records from public sources. Groups without a web presence are easy to miss. National studies often count just one type of community. For example, Denmark counted 613 cohousing communities at the end of 2025.`,
    link: { label: 'Danish cohousing study, May 2026', href: 'https://www.en.build.aau.dk/historic-boom-in-co-housing-communities-n168979' },
  },
];
