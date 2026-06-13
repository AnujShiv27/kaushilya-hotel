# Kaushilya Hotel Website

Static hotel website for **Kaushilya Hotel, Fatehpur, UP** — built with pure HTML, CSS, JavaScript. Ready for GitHub Pages deployment.

## Files

```
kaushilya-hotel/
├── index.html      # Main single-page website
├── style.css       # All styles
├── script.js       # Interactions, animations, form handling
└── README.md
```

## GitHub Pages Deployment

### Step 1 — Create a GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `kaushilya-hotel` (or any name)
3. Set to **Public**
4. Click **Create repository**

### Step 2 — Push the files

```bash
cd kaushilya-hotel
git init
git add .
git commit -m "Initial hotel website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/kaushilya-hotel.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Under **Source**, select **Deploy from a branch**
3. Branch: `main`, folder: `/ (root)`
4. Click **Save**
5. Site will be live at: `https://YOUR_USERNAME.github.io/kaushilya-hotel`

---

## Formspree Contact Form Setup (Free)

The contact form uses [Formspree](https://formspree.io) — free up to 50 submissions/month.

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form — copy your **Form ID** (e.g. `xpwzgkld`)
3. In `index.html`, find this line:
   ```html
   <form ... action="https://formspree.io/f/YOUR_FORM_ID" ...>
   ```
4. Replace `YOUR_FORM_ID` with your actual Form ID
5. Push the change to GitHub

> **Note:** Until Formspree is configured, the form automatically falls back to opening WhatsApp with the guest's details pre-filled.

---

## Customization

| What | Where |
|------|-------|
| Room prices | `index.html` — Rooms section |
| Menu items & prices | `index.html` — Restaurant section |
| Banquet capacity | `index.html` — Banquet section |
| Phone number | `index.html` & `script.js` — search `9236052765` |
| Google Maps link | `index.html` — Contact section `map-directions` anchor |
| Social media links | `index.html` — Footer social icons |
| Colors | `style.css` — `:root` CSS variables |

---

## Features

- Single-page responsive layout
- Sticky navbar with scroll-activated dark background
- Hero with hotel stats
- 4 room cards with amenities & pricing
- Restaurant section with menu grid & timings
- Banquet hall with event types & capacity
- Masonry gallery with lightbox
- 3 guest testimonials with star ratings
- Contact form (Formspree) with WhatsApp fallback
- Floating WhatsApp button
- Scroll-reveal animations
- Back-to-top button
- Page loader
- Mobile hamburger menu
