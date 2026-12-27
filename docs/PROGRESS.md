# Progress

## Current status

- **Phase:** 2, project setup (from Phase 0, only the shopkeeper talk is left)
- **Last updated:** 2026-12-27
- **Code:** Next.js project connected to PostgreSQL, `/api/health` works

## How it started

Looked at many ideas and dropped them. The user then noticed this problem while handing a paper
list to a shopkeeper, and chose it.

## Next task

The user adds `.prettierignore` for Markdown files, then commits and pushes. Then folder structure and README.

## Decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-26 | App for sending a list to a kirana shop by QR | The user faced the problem in a shop |
| 2026-12-26 | User writes all code, Claude only guides | The goal is to learn everything up to production |
| 2026-12-26 | Version 1 is website only, WhatsApp later | Keep the first version small |
| 2026-12-26 | Any shopkeeper can sign up, each shop has its own URL and QR | Not built for just one shop |
| 2026-12-26 | Project files are in English | The user prefers it for Claude's understanding |
| 2026-12-26 | Shopkeeper enters a price per item, customer sees prices and total | Customer can check the bill later at home |
| 2026-12-26 | No customer phone number, a hidden browser ID links orders | People do not want to share numbers, and names can repeat |
| 2026-12-27 | Customer can also order from home with the shop's URL, then collect | Same flow as the QR, and items can be packed before they arrive |
| 2026-12-27 | Optional phone number along with the browser ID (changes the "no phone number" decision) | Whoever wants to share it can, nobody is forced |
| 2026-12-27 | Three tables: shops, orders, order_items | Each item has its own price and status |
| 2026-12-27 | Status: created, in_progress, packed, completed, cancelled | "Delivered" would sound like home delivery |
| 2026-12-27 | Design rules such as request_id, slug, paise and polling | Hard to change later, see `docs/requirements.md` |
| 2026-12-27 | Next.js for both frontend and backend, with PostgreSQL | One project to build and deploy, and public pages get good SEO |
| 2026-12-27 | TypeScript, not plain JavaScript | It catches many mistakes before the code runs |
| 2026-12-27 | Local PostgreSQL 18 for development | Already installed and running on the laptop |
| 2026-12-27 | `pg` driver with hand-written SQL, no ORM for now | Learn SQL properly first |
| 2026-12-27 | Start setup now, write each API's details just before building it | The design is enough to start |

## Open questions

- The app has no name yet.
- No shopkeeper has been asked yet.
- Should a phone number bring back old orders on a new browser? That needs OTP, so not for now.

## Research notes

- Similar tools: KiranaOS, GoDukaan, JanOrder, Kirana Book.
- In KiranaOS the customer picks from a catalogue. In ours the customer just types the list.
- GoDukaan's website did not open when checked, so look at it again.

## Problems solved

- **2026-12-27:** git-guard blocked npm. Prettier had padded a Markdown table with 100+ spaces, a false alarm.

## Learned

Nothing yet. Add one line per new concept, in the user's own words.

## Log

- **2026-12-26:** Chose the idea, created the roadmap and progress files.
- **2026-12-26:** User described the flow, Claude wrote `docs/requirements.md` at the user's request.
- **2026-12-27:** Added ordering from home to `docs/requirements.md` at the user's request.
- **2026-12-27:** User designed the diagram, tables, statuses and API list. Claude refined them and wrote the Design section.
- **2026-12-27:** Phase 1 closed at the user's request, API details moved to Phase 3.
- **2026-12-27:** Git started, first commit pushed to GitHub.
- **2026-12-27:** Created the Next.js 16.5.3 project with npm. `npm audit` found nothing.
- **2026-12-27:** Next.js project committed and pushed.
- **2026-12-27:** Created the `kirana_orders` database with pgAdmin and checked it in psql with `\l`.
- **2026-12-27:** Added `DATABASE_URL` to `.env` (ignored by Git) and installed `pg`.
- **2026-12-27:** Wrote `src/lib/db.ts` and `/api/health`. The app reads from the database.
- **2026-12-27:** Added `.env.example` and allowed it in `.gitignore`. The real `.env` stays ignored.
- **2026-12-27:** Set up Prettier with `npm run format`. ESLint 10 peer warnings from Next.js plugins are harmless.
