# Bechedaw.com — Community Buy & Sell Marketplace (Client)

A full-stack, role-based marketplace for pre-owned goods. Verified sellers, moderated listings, Stripe payments, buyer reviews, admin analytics and an AI shopping assistant.

- **Live site:** https://bechedaw-client-henna.vercel.app
- **Server API:** https://bechedaw-server-nu.vercel.app
- **Server repo:** https://github.com/Minhaz-ify/bechedaw-server

## Test credentials
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@bechedaw.com | Admin@123 |
| Seller (approved) | seller@bechedaw.com | Seller@123 |
| User (buyer) | buyer@bechedaw.com | Buyer@123 |

Stripe test card: `4242 4242 4242 4242`, any future date, any CVC.

## Key features
- BetterAuth (MongoDB adapter) email/password + optional Google login, JWT plugin, RBAC for Admin / User / Seller
- Seller flow: register as seller or apply via **Become a Seller**; admin approves; pending sellers can't create listings
- Listing moderation (pending → approved/rejected), featured listings, soft-delete that preserves order history
- Advanced search: text, category, price range, condition, location, sorting, pagination — all executed by MongoDB queries on the server
- Stripe Checkout with server-side verification, unique transaction IDs, duplicate-payment protection, admin refunds
- Orders: pending → confirmed → shipped → delivered; one review per delivered order; wishlist; receipts
- Three dashboards with charts powered by MongoDB aggregation pipelines
- In-app notifications, toast feedback, skeleton loaders, 404 and unauthorized pages, fully responsive
- **Bechedaw Assistant** — Gemini-powered chatbot that only recommends real listings (API key stays on the server)

## npm packages
next, react, react-dom, better-auth, mongodb, motion (Framer Motion), tailwindcss, daisyui, react-hot-toast, react-icons, recharts, sweetalert2

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```
Environment variables are documented in `.env.example`. Never commit `.env.local`.
