# Next.js × WooCommerce Starter

Frontend rapid peste WooCommerce. Include:
- listă produse (REST API)
- pagină produs după *slug*
- link „Adaugă în coș” către WooCommerce
- optimizare imagini (next/image)
- ISR (revalidate) pentru viteză + prospețime

## 1) Configură env
Copiază `.env.example` în `.env.local` și completează:
```
WC_API_URL=https://www.gsmbn.ro/wp-json/wc/v3
WC_CONSUMER_KEY=ck_...
WC_CONSUMER_SECRET=cs_...
WC_SITE_URL=https://www.gsmbn.ro
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 2) Rulează local
```
npm i
npm run dev
```
Deschide http://localhost:3000

## 3) Deploy pe Vercel
- Importă repo-ul în Vercel
- Adaugă aceleași variabile de mediu în Project → Settings → Environment Variables
- Deploy → gata

## Note
- Dacă imaginile nu apar, confirmă `next.config.js` → `images.remotePatterns` include domeniile tale (gsmbn.ro / i0.wp.com).
- Pentru coș/checkout headless 100% folosește Woo Store API sau Stripe.
- Pentru categorii/filtre, creează pagini noi care apelează `/products?category=...` etc.
