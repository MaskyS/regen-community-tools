import { questions } from './questions';

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Regen Community Tools',
      url: 'https://regencommunity.tools/',
      description: 'Six free tools for forming intentional communities.',
    },
    {
      '@type': 'Person',
      name: 'Gustaf Palm',
      url: 'https://regencommunity.tools/',
      email: 'gustaf@islands-of-coherence.com',
      description: 'Founder and developer of Regen Community Tools.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: questions.map(({ question, answer, rows = [] }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: [answer, ...rows.map(([label, text]) => `${label}: ${text}`)].filter(Boolean).join(' '),
        },
      })),
    },
  ],
};
