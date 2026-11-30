# mattships.com

My personal site — [mattships.com](https://www.mattships.com).

I'm a software engineer building AI products end to end: voice agents, agentic
systems, and the web apps around them. Currently an M.S. Software Engineering
student at UC Irvine, seeking Summer 2027 software engineering internships.

## What's on the site

- **Selected work** — shipped client and community projects, led by
  [UniConnect](https://uniconnect.social) (live on the App Store).
- **Building now** — current work in the open: Tonavo, AgentFlow, Sophron,
  PastYou. Status badges and last-updated dates instead of dead links.
- **Experience** — internships, teaching, and an open-source contribution.
- **Recognition** — two hackathon wins, with links to the projects behind them.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui
primitives · `next/og` for the social card.

## Running it

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build
```

## Editing content

| What                     | Where                 |
| ------------------------ | --------------------- |
| Name, email, résumé, links | `lib/site.ts`       |
| Client + in-progress work  | `data/projects.ts`  |
| Experience and education   | `data/experience.ts` |
| Hackathon awards           | `data/recognition.ts` |

`lib/site.ts` drives the header CTAs, so adding an email or résumé URL turns the
buttons on automatically — no component edits needed.

## Design notes

One palette (`#7788aa` on near-black neutrals), Outfit for UI text, JetBrains
Mono for metadata, and a 10px card radius. No hover-only content: every card
shows its title, stack, and status at rest, because hover doesn't exist on a
phone.
