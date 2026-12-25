# Al-Shabah restaurant ordering system

This repository currently contains the customer-facing React/Vite website. The order drawer is still a preparation/WhatsApp handoff, not a live order-management system.

## Agreed workflow

1. Customer chooses pickup or delivery.
2. Customer reviews the cart and submits the order.
3. The server validates current menu availability and prices, then saves the order.
4. The order appears in the restaurant dashboard.
5. A WhatsApp Business notification is sent to the restaurant.
6. Staff update the order status: new, confirmed, preparing, ready, out for delivery, completed, or cancelled.

## Backend foundation

The SQL migration in `supabase/migrations` creates:

- Restaurant staff roles (manager and staff).
- Restaurant settings for pickup, delivery, delivery fee, and minimum order.
- Publicly readable available menu items.
- Orders and order line-item snapshots.
- Row Level Security policies that keep customer/order management restricted to restaurant staff.

The migration intentionally does not insert menu prices. The existing website labels its menu as demo content, so the restaurant owner must approve the real menu, prices, options, and delivery fee before real orders are enabled.

## Create and configure Supabase

1. The restaurant owner (or a responsible adult helping with the business) should create and own the Supabase project.
2. In Supabase SQL Editor, run the migration file from `supabase/migrations`.
3. Create the manager account in Supabase Auth.
4. Add that Auth user's UUID to `public.restaurant_staff` with role `manager` using the SQL Editor. Do not expose staff privileges in public sign-up.
5. Add approved menu items and real prices to `public.menu_items`.
6. Set the delivery fee and minimum order in `public.restaurant_settings`. Delivery must not be advertised as ready until the actual service area and fee are agreed.

## Frontend configuration

Create a local `.env.local` file using the names in `.env.example`:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Use the project URL and publishable key shown by Supabase. These browser values must be protected by the database's Row Level Security policies.

Never put a Supabase secret key or legacy `service_role` key in frontend code, `.env.local` variables prefixed with `VITE_`, GitHub, or this repository. Server-only credentials belong in Supabase Edge Function Secrets.

## WhatsApp notification

Automatic WhatsApp alerts are a server-side integration, not a browser-side WhatsApp link. The restaurant must own and configure its WhatsApp Business Platform account, notification recipient, access token, phone number ID, and an approved message template. Store these values as Supabase Edge Function Secrets only. Never commit them to Git.

## Payment

The current schema supports cash as the initial payment method. Online card/Mada/Apple Pay processing is deliberately not enabled yet. It requires the restaurant's own approved payment-provider account, server-side payment creation, and verified payment webhooks. Do not collect or store card numbers in this website.

## Go-live checklist

- [ ] Restaurant owner approves the website, menu, photos, prices, and operating details.
- [ ] Supabase project is created under the restaurant owner's control.
- [ ] Real menu and delivery fee are configured.
- [ ] Manager and staff accounts are provisioned securely.
- [ ] Order creation endpoint and dashboard are implemented and tested.
- [ ] WhatsApp Business notification is configured and tested.
- [ ] Test orders are checked for pickup and delivery before accepting customers.
- [ ] Payment integration is added only after the restaurant opens its own provider account.
