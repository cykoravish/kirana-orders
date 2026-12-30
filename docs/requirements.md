# Requirements: version 1

## Problem

Customers bring a handwritten list to a kirana shop. The shopkeeper has to read it, pack the
items and work out the total by hand. We replace the paper list with a web page.

## Customer flow

1. Scans the shop's QR code, or opens the shop's saved URL from anywhere, such as home. The
   website opens in the browser, with no app and no login.
2. Types a name, a phone number if they want to (optional), and the list, one item per line with
   the quantity ("1 kg sugar").
3. Presses Send and sees an order number.
4. Watches the order on the same page: status, which items are available, and each price.
5. Sees the total, pays the shopkeeper directly and takes the items.
6. Can open the order later on the same phone to see what was bought and what it cost.

Ordering from home is the same flow, not a separate feature. The shopkeeper can pack the items
before the customer arrives, and the customer comes to the shop to pay and collect them.

## Shopkeeper flow

1. Signs up with the shop's details and gets a shop URL and a QR code to print.
2. Logs in and keeps the orders page open. New orders appear on it.
3. Opens an order, accepts or rejects it, and starts packing.
4. Marks each item as packed, partly available or not available, and enters its price.
5. The app adds up the total. The shopkeeper marks the order packed.
6. Takes the payment, hands over the items and marks the order completed.

## Rules

- Order status: created, accepted, in_progress, packed, completed.
- `rejected` means the shop stopped the order. The shop can do this any time before completed.
- `cancelled` means the customer stopped it. The customer can do this only while it is `created`.
- Completed means the money is received and the items are handed over.
- Item status: waiting, packed, partly available, not available.
- The price is for the whole line (1 kg sugar = 45), not a rate per kg.
- Items that are not available do not count in the total.
- A shopkeeper sees only their own shop's orders.
- The name is only a label, because two customers can have the same name. Each order has its own
  number, and each browser gets a hidden random ID that links it to its orders.
- The phone number is optional and is saved with the order. The browser ID is always sent too.
- The number is not verified, so typing it does not open old orders. Only the browser ID does.
- A customer can open only their own orders.

## What can go wrong

| Problem | What the app does |
|---|---|
| An item is out of stock | Shopkeeper marks it not available, customer sees it |
| Internet drops while sending | The list stays on the page and can be sent again, without a duplicate order |
| Someone sends fake orders | Shopkeeper can reject, and we limit how many can be sent |
| Customer clears browser data or changes phone | Old orders are no longer visible to them (accepted in version 1) |

## Not in version 1

WhatsApp messages, online payment, product catalogue, home delivery, AI, customer login, phone
number verification (OTP), credit (udhaar) accounts.

## To confirm

- Can a customer change the list after sending it? For now: no, they send a new order.
- Ask a shopkeeper: is entering a price for every item too slow? Would one total be enough?
- Ask a shopkeeper: what if someone orders from home and never comes to collect it?

## Design

### Tables

| Table | Columns |
|---|---|
| shops | id, name, phone, email, password_hash, slug, created_at |
| orders | id, shop_id, order_number, request_id, customer_name, customer_phone (optional), browser_id, status, total, created_at |
| order_items | id, order_id, item ("1 kg sugar"), status, price (empty until the shopkeeper enters it) |

### APIs

| Who | Job | Method |
|---|---|---|
| Customer | See the shop's details | GET |
| Customer | Send an order | POST |
| Customer | See their own orders | GET |
| Customer | Cancel their own order | PATCH |
| Owner | Create a shop (sign up) | POST |
| Owner | Log in | POST |
| Owner | See their shop's orders | GET |
| Owner | Change an order's status | PATCH |
| Owner | Enter an item's price and status | PATCH |

### Design rules

- `request_id` is unique. The browser makes it once per order and reuses it on a retry, so
  sending twice creates only one order.
- `slug` is the shop's part of the URL (`sharma-kirana`). The QR code is made from the URL, not saved.
- Prices are whole numbers in paise (45.50 rupees = 4550). The server adds up the total.
- The server makes the browser ID, long and random, and keeps it in a cookie. The shop owner
  never sees it.
- The server checks that a status change is allowed. A completed order cannot go back.
- The server limits list length and how many orders can be sent in a short time (built in Phase 7).
- The owner's page asks the server for new orders every few seconds (polling).

Later, not in version 1: deleting a shop, customer queries on an order.
