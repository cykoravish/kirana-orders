# Progress

## Current status

- **Phase:** 3, database and backend (from Phase 0, only the shopkeeper talk is left)
- **Last updated:** 2027-01-02
- **Code:** Next.js app connected to PostgreSQL, `/api/health` works. All four tables and their indexes exist locally.
  `POST /api/shops` works: 201, 400 with all field errors, 409 for a used email, 500

## How it started

Looked at many ideas and dropped them. The user then noticed this problem while handing a paper
list to a shopkeeper, and chose it.

## Next task

1. Login before the order API (user's choice). The `sessions` table exists. `src/lib/session.ts` makes a token, hashes it and saves the row (Claude wrote it at the user's request, tested). Sign-up sets the `session` cookie, and the user saw it in Postman. `POST /api/login` (200, 400, 401) and `POST /api/logout` (204, deletes only this device's row) are written by Claude at the user's request, and both worked for the user in Postman. Committed, not pushed. `getCurrentShop` tells which shop is logged in (user started it, Claude finished and tested it). `GET /api/me` uses it (Claude wrote and tested it at the user's request). Next: the user tries it in Postman, commits and pushes, then cookie renewal.
2. Sign-up is done and pushed. Later: Hindi shop names all become `shop`, `shop-2`, each repeat adds one query (1001st shop = 1002 queries). A null byte in the name gives 500, not 400.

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
| 2026-12-27 | Next.js and TypeScript for everything, local PostgreSQL 18, `pg` with hand-written SQL and no ORM for now | One project to deploy, good SEO, fewer mistakes, and learn SQL first |
| 2026-12-28 | One `item` text column, no separate quantity or unit | Price is for the whole line, and text like "10 rupees of coriander" is hard to split |
| 2026-12-28 | Added statuses `accepted` and `rejected`: rejected = stopped by the shop, cancelled = stopped by the customer | The customer knows the shop saw the order, and we know who stopped it |
| 2026-12-30 | Indexes on `order_items.order_id` and `orders.browser_id` (user wrote the second) | Finds an order's items, and a customer's orders, without reading the whole table |
| 2026-12-30 | Build the create-shop API before the order API | An order needs a shop to point to |
| 2027-01-01 | `bcryptjs` for password hashing | Pure JavaScript, so no compile problems on install |
| 2027-01-01 | Slug = only the shop name, and a number (`-2`, `-3`) only if it is taken. User's idea, Claude wrote the loop at the user's request (2027-01-01) | Short link that is easy to read |
| 2027-01-01 | Session login: random token in a `sessions` table, sent in an `HttpOnly` cookie. Not JWT | One device can be logged out by deleting its row. Only the token's hash is stored, so a leaked database gives no logins |
| 2027-01-01 | Sign-up also logs the owner in. Owners should never be logged out: browsers keep a cookie 400 days at most, so renew it on visits | Shopkeepers should not have to log in again |
| 2027-01-01 | No email verification for now. A forgotten password is reset by the user when the owner contacts them | Extra steps put shopkeepers off, and mails can fail |
| 2027-01-01 | Rate limit in nginx at deployment, for sign-up, login and sending orders | Stops requests before they reach the app |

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
- **2026-12-30:** `psql` errors came from typing: `-u` instead of `-U`, and misspelled paths. Use Tab to complete paths.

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
- **Phase 3 (from 2026-12-27):** The user ran migrations 001 to 004 and wrote `POST /api/shops`, tested with Postman.
  Claude wrote the slug loop, the 409 reply and the final 004 (after the user's own draft) at the user's request.
