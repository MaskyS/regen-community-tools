# Regen Community Tools

The home page of [regencommunity.tools](https://regencommunity.tools): one page that links the suite of free tools for forming community (Compass, the Living Atlas, Land Selection, Who Holds This?, Community Commons, the Resourcing Ledger).

It is built with [Astro](https://astro.build) and ships as plain static HTML. Pages carry no framework JavaScript; each interactive piece has one small script of its own.

## Run it

Needs Node 22.23.4 or newer (`.nvmrc` pins 24, so `nvm use` picks it up).

```
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ to check a build
npm run check      # type-checks every .astro and .ts file
```

## What's here

| Path | What it is |
|---|---|
| `src/pages/index.astro` | The home page and the order of its sections |
| `src/layouts/HomeLayout.astro` | Home page metadata, masthead and footer |
| `src/data/tools.ts` | **The six tools**: names, journey labels, descriptions, links. Edit copy here |
| `src/data/atlas.ts` | Dated Atlas counts for the ring, notes and corrections page |
| `src/data/questions.ts` | Questions, links and answers for the home page and its search metadata |
| `src/data/structured-data.ts` | Search-engine JSON-LD |
| `src/components/JourneyRing.astro` | The journey ring: six points on a dial, each linking to its tool |
| `src/components/` | One file per piece of the page (masthead, hero, sections, colophon, feedback widget…), each with its own styles and script |
| `src/styles/fonts.css` | Self-hosted `@font-face` rules, shared by every page |
| `src/styles/home.css` | Home page tokens (colours, type families) and the night edition |
| `src/pages/ledger/` | The Resourcing Ledger, a self-contained tool |
| `src/pages/changes/` | What changed in the data |
| `src/pages/work/` | Commissioned research and builds |
| `public/` | Served as-is: images, fonts, `atlas.pdf`, `og.jpg`, `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml` |
| `vercel.json` | Build settings and hosting headers |

## The journey ring

The six tools sit on a dial in the order of `src/data/tools.ts`, clockwise from 11 o'clock: Community Commons is 00, the other way in, then 01 to 05. Reorder that list and the ring follows.

Each number and its label form a single link. Hovering or focusing the link highlights its arc and replaces the tool name with a short hint. On devices without hover, both lines stay visible. Screen readers get the longer description with the link. The optional `start` flag sets the origin of the entrance animation. Visitors can open any tool immediately.

Below 700 pixels of available width, the same six links form a vertical numbered list. No second set of controls is needed. The links also work without JavaScript.

## Writing copy

Descriptions follow the house voice: plain, specific, no claims the tools can't back. Keep every figure in step with the FAQ and the Atlas. No em dashes, no colons as connectors, no puffery.

## Contributing

Open a pull request against `main`. Small, focused PRs are easiest to review. Screenshots of before and after help for anything visual.
