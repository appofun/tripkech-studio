# Day Excursion Marrakech

Official landing page for **tripkech.com** — a premium tourism website promoting guided day trips and excursions from Marrakech, Morocco.

---

## What Is This

A fully static, professional tourism landing page built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build tools, no backend. Deploys directly to GitHub Pages.

---

## Files Included

| File | Purpose |
|------|---------|
| `index.html` | Full page structure and all sections |
| `style.css` | All styles — colors, layout, Moroccan theme, responsive |
| `script.js` | Navbar, scroll animations, form, back-to-top, smooth scroll |
| `README.md` | This file |
| `CNAME` | Add this file when deploying with a custom domain |

---

## Page Sections

1. **Header / Navbar** — Logo, navigation links, Book Now CTA, mobile menu
2. **Hero** — Headline, subtitle, CTA buttons, CSS tour booking card mockup
3. **Popular Excursions** — 6 tour cards with gradient placeholders and details
4. **Why Choose Us** — 4 feature cards explaining the service
5. **What's Included** — 8 included items with a checklist layout
6. **Gallery** — 6 CSS gradient photo placeholders (replace with real photos)
7. **Best Destinations** — 6 SEO-friendly destination blocks
8. **Testimonials** — 3 traveler review cards
9. **Booking CTA** — Full-width call-to-action with gradient background
10. **Contact & Booking** — Contact info cards, WhatsApp button, booking form
11. **Footer** — Links, description, copyright

---

## How to Deploy on GitHub Pages

### Option A — Quick Deploy (GitHub subdomain)

1. Create a new GitHub repository (e.g. `tripkech`)
2. Upload all files (`index.html`, `style.css`, `script.js`, `README.md`) to the `main` branch
3. Go to **Settings → Pages**
4. Under **Source**, select `Deploy from a branch → main → / (root)`
5. Click **Save**

Your site will be live at: `https://yourusername.github.io/tripkech`

### Option B — Custom Domain (tripkech.com)

1. Create a file named `CNAME` in your repo root containing only:
   ```
   tripkech.com
   ```

2. Add DNS records at your domain registrar:

   | Type | Host | Value |
   |------|------|-------|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | yourusername.github.io |

3. In GitHub Pages settings, enter `tripkech.com` as the custom domain
4. Check **Enforce HTTPS** once DNS has propagated (~15–30 minutes)

---

## How to Edit Text

Open `index.html` in any text editor and search (`Ctrl+F` / `Cmd+F`) for the text you want to change. Sections are clearly commented:

```html
<!-- ════ HERO SECTION ════ -->
<!-- ════ POPULAR EXCURSIONS SECTION ════ -->
<!-- ════ WHY CHOOSE US SECTION ════ -->
<!-- etc. -->
```

---

## How to Edit Colors

Open `style.css` and find the `:root` block at the top (section 2):

```css
:root {
  --bg:         #FFF8F0;   /* Main background (warm cream) */
  --orange:     #D97706;   /* Desert orange (primary accent) */
  --terracotta: #B45309;   /* Terracotta (secondary accent) */
  --sand:       #F5D6A3;   /* Sand / light gold */
  --blue:       #0F4C5C;   /* Deep Moroccan blue */
  --green:      #2F6B4F;   /* Palm green */
  --text:       #1F1B16;   /* Dark body text */
  --text-muted: #6B5E52;   /* Secondary text */
}
```

Change any value to instantly retheme the entire site.

---

## How to Add/Edit Tour Cards

Each tour card in the **Popular Excursions** section is an `<article class="tour-card">` block in `index.html`. To add a new tour, copy an existing card block and update:

- The gradient class (`.tp--atlas`, `.tp--ourika`, etc.) — or replace with a real photo (see below)
- The badge text
- The tour name, description, and duration
- The `href` on the "View Details" button to link to a specific booking page

---

## How to Replace CSS Placeholders with Real Tour Photos

All tour image areas use CSS gradients as placeholders. Each placeholder has a comment explaining how to replace it.

**For tour cards (`.tour-preview`):**
```html
<!-- Before (gradient) -->
<div class="tour-preview tp--atlas">

<!-- After (real photo) -->
<div class="tour-preview" style="background-image: url('images/atlas-mountains.jpg'); background-size: cover; background-position: center;">
```

**For gallery cards (`.gallery-card`):**
```html
<!-- Before (gradient) -->
<div class="gallery-card gc--atlas fade-in">

<!-- After (real photo) -->
<div class="gallery-card fade-in" style="background-image: url('images/atlas-gallery.jpg'); background-size: cover; background-position: center;">
```

**Steps:**
1. Create an `images/` folder in your repository root
2. Add your optimized photos (recommended: JPEG, max 200KB each for fast loading)
3. Update the HTML as shown above

---

## How to Edit the Contact Email

1. In `index.html`, search for `contact@tripkech.com` and replace with your real email
2. In `script.js`, find the alert message in the `initContactForm` function and update the email there too:
   ```js
   'Email: contact@tripkech.com\n\n' +
   ```

---

## How to Add Your WhatsApp Link

In `index.html`, find the WhatsApp button (search for `btn-whatsapp`):

```html
<!-- Find this: -->
<a href="#" class="btn btn-whatsapp" rel="noopener noreferrer">

<!-- Replace with your real number (Morocco country code is 212): -->
<a href="https://wa.me/212612345678" class="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
```

You can also pre-fill a message:
```
https://wa.me/212612345678?text=Hello%2C%20I%20would%20like%20to%20book%20a%20day%20trip%20from%20Marrakech
```

The footer also has a WhatsApp link placeholder — update that one too.

---

## How to Connect a Real Contact Form

The booking form currently shows a JavaScript alert (GitHub Pages has no backend). To connect a real backend:

**Option A — Formspree (free, no code needed):**
1. Sign up at https://formspree.io
2. Create a form and get your form ID (e.g. `xpwzabcd`)
3. In `script.js`, replace the alert block in `initContactForm` with:

```js
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Accept': 'application/json' },
  body: new FormData(form),
});

if (res.ok) {
  alert('Thank you! We will contact you shortly.');
  form.reset();
} else {
  alert('Something went wrong. Please contact us by email.');
}
```

**Option B — EmailJS (free tier):**
See https://www.emailjs.com for setup instructions.

---

## How to Add Analytics

In `index.html`, find the favicon comment block in `<head>` and add your analytics script after it:

```html
<!-- Cloudflare Web Analytics (free, privacy-friendly) -->
<script defer src='https://static.cloudflareinsights.com/beacon.min.js'
  data-cf-beacon='{"token": "YOUR_TOKEN"}'></script>

<!-- Google Analytics 4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## How to Add a Favicon

1. Design a small icon (✦ symbol or a Moroccan star shape works well)
2. Generate all sizes at: https://realfavicongenerator.net
3. Download and add the files to your repo root
4. Uncomment the favicon lines in `<head>` of `index.html`

---

## How to Add Open Graph Image

For social sharing previews, add a real `og-image.jpg` to your repo root:
- Recommended size: 1200 × 630 px
- Use a beautiful photo of Morocco or your best tour destination
- Update the `og:image` meta tag in `<head>` if your URL structure differs

---

## SEO Notes

The page includes:
- Title tag with primary keyword: `Day Excursion Marrakech - Best Day Trips from Marrakech`
- Meta description with destination keywords
- Keywords meta tag
- Open Graph tags for social sharing
- Twitter Card tags
- Canonical URL
- Semantic HTML (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Descriptive alt attributes and aria-labels
- `robots` meta tag set to `index, follow`

To improve SEO further, consider:
- Adding a sitemap (`sitemap.xml`) and submitting to Google Search Console
- Adding structured data (Schema.org `TouristAttraction` or `TravelAgency` JSON-LD)
- Writing individual tour landing pages for each excursion

---

## Tech Stack

- **HTML5** — semantic, accessible markup
- **CSS3** — custom properties, Grid, Flexbox, keyframe animations, Moroccan pattern backgrounds
- **Vanilla JS** — IntersectionObserver, smooth scroll, form handling
- **Google Fonts** — Poppins (headings) + Inter (body)
- **Zero dependencies** — no npm, no build step, no server required

---

## License

© 2026 Day Excursion Marrakech. All rights reserved.
