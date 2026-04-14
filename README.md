# Pirav Coffee Studio — Digital Menu

Next.js app for the Pirav menu. Deploy to Vercel in 2 minutes.

## Structure

```
pirav-next/
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Redirects / → /menu
│   ├── menu/
│   │   └── page.js        # The menu page
│   └── menu.css           # All styles
├── public/
│   ├── images/            # Drink photos + logo
│   │   ├── logo.png
│   │   ├── latte.jpg
│   │   ├── iced.jpg
│   │   ├── aerocano.jpg
│   │   ├── oj.jpg
│   │   └── pomo.jpg
│   └── fonts/             # Custom fonts
│       ├── ClashDisplay.ttf
│       ├── LibreBaskerville.ttf
│       └── LexendDeca.ttf
├── next.config.js
├── package.json
└── vercel.json
```

## Deploy

```bash
npm install
npm run dev       # localhost:3000
npm run build     # production build
```

**Vercel:**
1. Push to GitHub
2. Import repo in vercel.com
3. Deploy (zero config needed)
4. Add custom domain: menu.pirav.co

## Custom Domain on pirav.co

In Vercel dashboard → Project → Settings → Domains → Add `menu.pirav.co`

Then in your DNS (wherever pirav.co is managed):
- Add CNAME record: `menu` → `cname.vercel-dns.com`

Done. Menu lives at pirav.co/menu or menu.pirav.co.

## WhatsApp
Tap "Order via WhatsApp" → opens wa.me/917624862633 with pre-filled order.
Works on Safari iOS, Android Chrome, all browsers.
