# Progress

## Current status

- **Phase:** 3, database and backend (from Phase 0, only the shopkeeper talk is left)
- **Last updated:** 2026-12-30
- **Code:** Next.js app connected to PostgreSQL, `/api/health` works. No tables exist yet

## How it started

Looked at many ideas and dropped them. The user then noticed this problem while handing a paper
list to a shopkeeper, and chose it.

## Next task

1. `db/migrations/001_create_shops.sql` is written but not run yet. The user drafted it, then asked Claude
   to write the final version (2026-12-28). The user explains it back, then runs it with `psql`.
2. `002_create_orders.sql` is written too (by Claude at the user's request, 2026-12-28), not run yet.
3. `003_create_order_items.sql` is written (user's draft, finished by Claude at the user's request, 2026-12-30),
   not run yet. All three files are ready: explain back, then run them in order.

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
| 2026-12-28 | One `item` text column, no separate quantity or unit | Price is for the whole line, and text like "10 rupees of coriander" is hard to split |
| 2026-12-28 | Added statuses `accepted` and `rejected`: rejected = stopped by the shop, cancelled = stopped by the customer | The customer knows the shop saw the order, and we know who stopped it |
| 2026-12-30 | Indexes on `order_items.order_id` and `orders.browser_id` (user wrote the second) | Finds an order's items, and a customer's orders, without reading the whole table |

## Open questions

- The app is called "Kirana Orders" for now. The final name is not decided.
- No shopkeeper has been asked yet.
- Should a phone number bring back old orders on a new browser? That needs OTP, so not for now.

## Research notes

- Similar tools: KiranaOS, GoDukaan, JanOrder, Kirana Book.
- In KiranaOS the customer picks from a catalogue. In ours the customer just types the list.
- GoDukaan's website did not open when checked, so look at it again.

## Problems solved

- **2026-12-27:** git-guard blocked npm. Prettier had padded a Markdown table with 100+ spaces, a false alarm.

## Learned

Covered so far: `git init/add/commit/push`, `.gitignore`, `psql` (`\l`, `\c`, `\q`), connection string, pool,
driver vs ORM, route handlers, ESLint vs Prettier, migrations, primary and foreign keys.
Not yet in the user's own words. Ask for a short explain-back on migrations and foreign keys.

## Log

- **Phases 0 and 1 (2026-12-26 to 27):** Chose the idea and wrote the requirements. The user designed the
  diagram, tables, statuses and API list, and Claude refined them. API details moved to Phase 3.
- **Phase 2 (2026-12-27):** Git and GitHub, Next.js 16.5.3, local `kirana_orders` database, `src/lib/db.ts` with
  `/api/health`, `.env.example`, ESLint, Prettier (skips Markdown) and a short README. The user chose to leave
  the run steps out of the README, so they are in Phase 10. ESLint 10 peer warnings from npm are harmless.
- **Phase 3 (2026-12-27):** Started. Made `docs/database-diagram.png` at the user's request and an empty first migration.
