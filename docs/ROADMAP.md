# Roadmap: zero to production

A phase is finished only when its "Done when" is really true.
The user writes all the code. Claude guides and reviews.

## Phase 0: Problem and requirements

- [x] Describe the full customer and shopkeeper flow
- [x] Decide what is in version 1 and what is not
- [ ] Talk to at least one real shopkeeper

**Learn:** requirements, scope, user flow
**Done when:** anyone can read `docs/requirements.md` and understand what the app does.

## Phase 1: System design

- [x] Diagram of client, server and database
- [x] Database tables and their relationships
- [x] List of API endpoints
- [x] Order statuses and the order they move in
- [x] Choose the tech stack and write down why

**Learn:** architecture, data modelling, API design, trade-offs
**Done when:** you can explain one order's journey on the diagram, from QR scan to "completed".

## Phase 2: Project setup

- [x] Git repository and GitHub
- [x] Folder structure
- [x] Linting, formatting and environment variables
- [x] README (short version)

**Learn:** Git workflow, branches, pull requests, keeping secrets out of code
**Done when:** the project runs locally and is on GitHub.

## Phase 3: Database and backend

- [x] Create tables with migrations
- [ ] Write request, response and errors for each API just before building it
- [ ] API to create and view orders
- [ ] Input validation and error handling

**Learn:** SQL, migrations, transactions, REST APIs
**Done when:** an order made through the API appears in the database, and bad input gives a clear error.

## Phase 4: Customer page

- [ ] Form for name and list at the shop's URL
- [ ] Order status page
- [ ] Works well on mobile

**Learn:** forms, loading and error states, mobile-first design
**Done when:** you can send a list from a real phone.

## Phase 5: Shopkeeper side

- [ ] Sign up and login
- [ ] Shop URL and QR code
- [ ] Order list, ticking items, changing status
- [ ] One shopkeeper cannot see another's orders
- [ ] New orders appear without a manual refresh

**Learn:** authentication, authorization, password hashing, polling vs real-time
**Done when:** you create two shops and each one sees only its own orders.

## Phase 6: Testing

- [ ] Unit tests for important logic
- [ ] Integration tests for the API
- [ ] One end-to-end test of the full flow

**Learn:** what to test and why, test databases
**Done when:** breaking the code on purpose makes a test fail.

## Phase 7: Security and reliability

- [ ] Rate limiting and protection from fake orders
- [ ] Check common attacks: SQL injection, XSS, CSRF
- [ ] Logging and health check
- [ ] Decide what customer data to keep and when to delete it

**Learn:** common web attacks, logging, data privacy
**Done when:** you can explain how the app is protected from each threat.

## Phase 8: Docker

- [ ] Dockerfile for the app
- [ ] Run the app and PostgreSQL together with Docker Compose
- [ ] Small and secure image

**Learn:** images, containers, volumes, networks
**Done when:** one command starts the whole app.

## Phase 9: CI

- [ ] Lint, test and build in GitHub Actions
- [ ] Block merging when tests fail

**Learn:** workflows, jobs, caching, branch protection
**Done when:** a bad pull request is caught automatically.

## Phase 10: VPS deployment

- [ ] Get a VPS and log in with an SSH key (costs money, compare options first)
- [ ] Separate user, firewall and updates
- [ ] Reverse proxy, domain and HTTPS
- [ ] Write the steps to run the app in the README
- [ ] First deployment by hand

**Learn:** Linux, networking, DNS, TLS
**Done when:** the app opens on a real domain with HTTPS.

## Phase 11: CD

- [ ] Deploy automatically after a merge
- [ ] Run production migrations safely
- [ ] Rollback

**Learn:** deployment pipelines, safe releases
**Done when:** a small change goes live by itself, and you can undo a bad version.

## Phase 12: Real use

- [ ] Monitoring and alerts
- [ ] Database backup, and a test restore
- [ ] Run it in one shop for a week
- [ ] Use the feedback to plan the next version

**Learn:** operations, backups, learning from users
**Done when:** a real customer's order is completed through the app.
