# Bright Future Foundation: Project Udaan Website

Responsive multi-page website for **Bright Future Foundation** and its **Project Udaan** campaign
(*One Lakh People. One School. One Better Future.*): HTML5, CSS3, Tailwind (CDN), vanilla JS, Lucide icons.

## What changed in this version
- **New logo** (`assets/logo/logo.svg`, `assets/images/logo.svg`, `assets/images/favicon.svg`): rising sun, children with raised arms, open book.
- **New homepage** (`index.html`) following the reference design: top bar, new header/nav, hero, fundraising-goal card, about + mission/vision, projects, impact strip, Rs 100 mission math + calculator, **certificates marquee**, join-hands CTA, gallery + share box, newsletter strip, footer.
- **New page `project-udaan.html`**: full campaign content (goal, why it matters, contributors table, fund utilisation, 6-step journey, transparency promise, 10 FAQs).
- **Certificates row**: one single auto-scrolling row (pauses on hover/focus, click to enlarge, static scroll if reduced-motion). Images live in `assets/images/certificates/`; to add or remove one, copy a `.cert-card` button inside the `.cert-track` of `index.html` and `project-udaan.html`.
- Shared header + footer on every page; donate page converted to Rs; contact page uses the Foundation email and location.

## Edit these before launch
1. `js/udaan.js` top block: `raised` (progress bar), `payUrl` (your authorised payment page; every "Donate" button then opens it).
2. Hero photo: replace `assets/images/hero/udaan-hero.jpg` with a real Project Udaan photo (keep the file name).
3. `js/social.js`: Facebook, Instagram and YouTube links are set. Add LinkedIn/X only if you have official accounts.
4. Forms (contact, volunteer, newsletter, donate) validate in the browser only. Connect a form service/backend before launch.
5. Team, events, blog, impact and testimonial pages still contain **fictional demo content** (labelled "Demo"). Replace or remove before launch.
6. Certificates are awareness-pledge participation certificates (MyGov campaigns, 8 Nov 2024). They are not registration, 80G or government-approval documents, and the page says so.

---

(Original template notes below)

# Bright Future Foundation — NGO Website

A responsive, multi-page NGO showcase website for **Bright Future Foundation** (*"Together We Can Build a Brighter Tomorrow."*), built with semantic HTML5, CSS3, Tailwind CSS (CDN), Vanilla JavaScript, Google Fonts (`Young Serif` & `Figtree`), and Lucide icons (CDN).

## Pages Included

### Core Pages
1. `index.html` — Homepage (Hero, impact counters, mission & vision, featured programs, program spotlights, why choose us, impact bars, events, gallery preview, testimonials slider, latest blog posts, volunteer & donation CTAs)
2. `about.html` — About Us (Introduction, story summary, mission, vision, core values, objectives, approach, impact snapshot)
3. `our-story.html` — Our Story (Founding background, timeline, challenges, achievements, future goals)
4. `our-team.html` — Our Team (Fictional demo leadership & coordinator profile cards with social links; `team.html` is kept synced for backward compatibility)
5. `programs.html` — Our Programs (All 8 programs with cards and Learn More links)
6. `education.html` — Education Support (School supplies, scholarships, digital learning, reading circles, education gallery)
7. `healthcare.html` — Healthcare Initiatives (Mobile medical camps, health awareness, community health, nutrition, preventive care)
8. `women-empowerment.html` — Women Empowerment (Vocational training, skill development, financial independence, entrepreneurship, awareness)
9. `environment.html` — Environment Protection (Tree plantation, cleanliness campaigns, waste management awareness, eco-education, sustainable development)
10. `gallery.html` — Photo Gallery (Category filter chips + accessible modal lightbox with previous/next & keyboard navigation)
11. `events.html` — Events & Campaigns (Fictional demo upcoming & past events with modal details reader)
12. `volunteer.html` — Become a Volunteer (Benefits, roles, demo volunteer stories, 9-field validated demo-only registration form)
13. `donate.html` — Donate (Demo-only one-time/monthly options, preset & custom USD amounts, illustrative impact examples, donor info form, non-functional payment method preview, FAQ accordion)
14. `blog.html` — Blog / News (Featured article, topic filters, 6 demo articles with modal full-article reader)
15. `contact.html` — Contact Us (Fictional demo contact info, illustrative map, social links, FAQ accordion, demo-only contact form)

### Supporting Pages
- `program-details.html` — Unified program directory for Food & Nutrition Support, Skill Development, Child Welfare, Community Development, and cross-links
- `event-details.html` — Sample event schedule and demo RSVP form
- `impact.html` — Illustrative demo metrics and animated progress bars
- `faq.html`, `privacy-policy.html`, `terms.html` — Help center and template policy pages

## Folder Structure

- `assets/logo/logo.svg` & `assets/images/logo.svg` — Custom SVG emblem (rising sun, helping hands, growing tree in forest green and gold)
- `assets/images/favicon.svg` — Browser favicon
- `assets/images/hero/`, `assets/images/programs/` — Local photorealistic `.jpg` assets and custom `.svg` illustrations
- `assets/images/team/`, `assets/images/map.svg` — Editorial SVG portraits and illustrative office map
- `css/custom.css`, `css/animations.css`, `css/responsive.css` — Custom design tokens, components, scroll animations, and responsive rules
- `js/main.js`, `js/navigation.js`, `js/forms.js`, `js/gallery.js`, `js/counters.js`, `js/animations.js`, `js/social.js` — Vanilla JS interactions

## Run Locally

Open `index.html` directly in any modern browser, or start a local static server from this folder:

```bash
npx serve .
# or with Python:
python -m http.server 8000
```

## Demo-Only Integrations & Customization Notes

- **Forms (Contact, Volunteer, Event RSVP, Footer Newsletter):** Client-side JavaScript validates every field and shows a demo confirmation message. No backend server is connected, so no data is transmitted or stored.
- **Donation Page:** Marked clearly as **demo-only**. No payment processor (Stripe/Razorpay/PayPal) is connected, no real card details are collected, and actual donations are not processed.
- **Social Links:** Configured in `js/social.js` as demo links pointing to each platform's homepage. Replace `SOCIAL` entries with verified organization profiles before launch.
- **Content & Metrics:** All team names, statistics, testimonials, events, and contact details are clearly labeled fictional demo data. Replace them with verified details before publishing.
