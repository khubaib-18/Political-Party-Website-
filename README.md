# AIMIM – Official Party Website

> **All India Majlis-e-Ittehadul Muslimeen**  
> A modern, responsive, professional political party website built with pure HTML5, CSS3, and JavaScript.

---

## 📁 Folder Structure

```
aimim-website/
├── index.html       → Main HTML file (all pages/sections)
├── style.css        → All styling (responsive, animations, layout)
├── script.js        → All interactivity (nav, filters, form, scroll)
└── README.md
└── LiCENSE        
```

---

## 🚀 Getting Started

### Option 1 — VS Code + Live Server (Recommended)
1. Open the `aimim-website` folder in **VS Code**
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **"Open with Live Server"**
4. The site opens at `http://127.0.0.1:5500`

### Option 2 — Direct Browser
1. Double-click `index.html`
2. It will open in your default browser
> ⚠️ Some browsers may block external font loading locally. Use Live Server for best results.

---

## 📄 Sections Overview

| Section | ID | Description |
|---|---|---|
| Home / Hero | `#home` | Tagline, CTA buttons, stats, flag visual |
| Leader Quote | — | Pull quote strip below hero |
| About Us | `#about` | History, Vision, Mission, Values, Leadership message |
| Leadership | `#leadership` | Profile cards of key party leaders |
| News & Media | `#news` | Filterable news cards + media gallery |
| Get Involved | `#join` | Join, Volunteer, Donate CTA cards |
| Contact | `#contact` | Form, address, map placeholder, social links |
| Footer | — | Quick links, legal links, social icons |

---

## 🎨 Design System

### Colors
| Variable | Hex | Usage |
|---|---|---|
| `--green` | `#1e6b35` | Primary brand green |
| `--green-dark` | `#0f3d1c` | Hero background, dark accents |
| `--green-light` | `#2d8a47` | Hover states |
| `--green-pale` | `#e8f5ec` | Light section backgrounds |
| `--gold` | `#c9a84c` | Accent, headings on dark |
| `--gold-light` | `#f0d98a` | Hover gold |
| `--dark` | `#111a14` | Dark section backgrounds |
| `--ivory` | `#f4f1ea` | Subtle warm backgrounds |

### Typography
- **Headings** → `Playfair Display` (Google Fonts) — Bold, editorial
- **Body** → `Noto Sans` (Google Fonts) — Clean, readable

> Both fonts load from Google Fonts CDN. Internet connection required for fonts to display correctly.

---

## ⚙️ JavaScript Features

| Feature | How it works |
|---|---|
| Sticky Navbar | Adds `.scrolled` class after 80px scroll |
| Hamburger Menu | Toggles `.open` on nav links for mobile |
| Scroll Reveal | `IntersectionObserver` fades elements in on scroll |
| News Filter | Filters cards by `data-category` attribute |
| Form Validation | Validates name, email, message before submit |
| Scroll To Top | Button appears after 500px scroll |
| Active Nav Links | Highlights current section link while scrolling |
| Smooth Scroll | All `#anchor` links scroll smoothly with navbar offset |

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout changes |
|---|---|
| `> 900px` | Full desktop layout, horizontal nav |
| `≤ 900px` | Hamburger menu, stacked hero, 2-col footer |
| `≤ 600px` | Single column everything, compact spacing |

---

## 🔧 Customisation Guide

### Replacing Placeholder Content
- **Leader photos** — Replace `.leader-photo` `background` gradients with `background-image: url('your-photo.jpg')`
- **News images** — Replace `.news-img-1` through `.news-img-6` gradient backgrounds with real images
- **Gallery** — Replace `.g1` through `.g6` gradients with `background-image` URLs
- **Map** — Replace the `.map-placeholder` div with a real Google Maps `<iframe>` embed
- **Phone / Email** — Search for `+91-40-2461-XXXX` and `info@aimim.org` in `index.html`

### Adding a Real Logo
Replace the SVG emblem in `.nav-logo` with:
```html
<img src="assets/logo.png" alt="AIMIM Logo" width="38" height="38" />
```

### Changing Colors
All colors are CSS variables in `:root {}` at the top of `style.css`. Change them once and they update everywhere.

---

## 🌐 Deployment

### Netlify (Free & Easy)
1. Go to [netlify.com](https://netlify.com) → New site
2. Drag and drop the `aimim-website` folder
3. Done — live URL in seconds

### GitHub Pages
1. Push the folder to a GitHub repository
2. Go to **Settings → Pages → Source → main branch**
3. Site goes live at `https://username.github.io/repo-name`

### cPanel / Shared Hosting
1. Zip the folder contents (not the folder itself)
2. Upload via File Manager to `public_html`
3. Extract — site is live immediately

---

## 📦 Dependencies

| Dependency | Type | Purpose |
|---|---|---|
| Google Fonts | CDN | Playfair Display + Noto Sans |
| None | — | No JS frameworks or CSS libraries used |

> Fully vanilla — no npm, no build step, no bundler required.

---

## 📝 License

This project is created for **All India Majlis-e-Ittehadul Muslimeen (AIMIM)**.  
All content, names, and references are used for representational purposes.

---

*Built with HTML5 · CSS3 · Vanilla JavaScript*
