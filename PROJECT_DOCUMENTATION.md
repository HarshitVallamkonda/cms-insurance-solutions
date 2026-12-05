# CM'S Insurance Solutions Website

## Project documentation and implementation record

**Documentation snapshot:** 4 December 2026  
**Project type:** Responsive, static, client-side website  
**Primary audience:** Prospective insurance and investment-advisory customers  
**Deployment status:** Not published; hosting choice remains pending

This report describes the project as it exists in the source files at the date above. It is a technical and content inventory, not a legal, regulatory, insurance-product, or search-ranking review.

## Contents

1. [Executive summary](#1-executive-summary)
2. [Project scope and goals](#2-project-scope-and-goals)
3. [Website index and visitor journey](#3-website-index-and-visitor-journey)
4. [Features and content inventory](#4-features-and-content-inventory)
5. [Technical architecture](#5-technical-architecture)
6. [Code and file guide](#6-code-and-file-guide)
7. [Interaction and data flows](#7-interaction-and-data-flows)
8. [Responsive design, accessibility, and privacy](#8-responsive-design-accessibility-and-privacy)
9. [Implementation history](#9-implementation-history)
10. [Assets and content maintenance](#10-assets-and-content-maintenance)
11. [Local development and deployment](#11-local-development-and-deployment)
12. [Verification performed and remaining checks](#12-verification-performed-and-remaining-checks)
13. [Suggested future enhancements](#13-suggested-future-enhancements)
14. [Source appendix index](#14-source-appendix-index)

## 1. Executive summary

The project is a single-page informational website for CM'S Insurance Solutions. It is implemented with plain HTML, CSS, and browser JavaScript. No build system, database, server-side application, or package manager is required to run the current site.

The website introduces the business and its advisor, presents six service areas, explains general health-insurance concepts, answers five common FAQs, displays owner-supplied company names and logos with an affiliation caveat, shows three Star Health Insurance membership certificates, and offers direct phone, email, WhatsApp, Instagram, and map links.

The inquiry form validates visitor-entered fields in the browser and opens a WhatsApp chat with a prefilled message to the business number. The visitor must review and tap **Send** in WhatsApp. The website itself does not transmit or store form submissions.

### Project at a glance

| Measure | Current inventory |
|---|---:|
| Core page sections | 11 |
| Service categories | 6 |
| Health-insurance FAQs | 5 |
| Company entries | 6 |
| Membership certificates | 3 |
| Main source files | 5 |
| Image/logo assets | 22 |
| Backend/database | None |
| Published website URL | None; deployment is pending |

### Feature inventory graphic

The graphic is a count of the visible content/configuration in the current project, not usage analytics.

```text
Services        ██████  6
Company entries ██████  6
Health FAQs     █████   5
Certificate     ███     3
Health images   ████    4
```

## 2. Project scope and goals

### Primary goals

- Establish a polished and responsive online presence for the advisory business.
- Help visitors explore insurance and investment topics without presenting general copy as an individualized recommendation.
- Make contact straightforward on desktop and mobile.
- Use supplied brand, portrait, partner, health-awareness, and certificate imagery.
- Keep the implementation simple to preview locally and suitable for static hosting.

### Scope delivered

- Single-page layout with in-page navigation and a mobile menu.
- Six service cards and matching expandable educational overviews.
- Partner/company carousel and owner-provided relationship disclosure.
- Health-insurance education section with supplied images and policy caveats.
- Five expandable FAQs.
- About and milestone/certificate gallery sections.
- Contact links and a client-side WhatsApp message handoff.
- Office address linked to the supplied Google Maps place identifier.
- Responsive layouts, keyboard-visible focus styles, skip link, and reduced-motion handling.

### Out of scope in the current version

- Automatic WhatsApp notifications, WhatsApp Business API, server-side form processing, and inquiry storage.
- Authentication, customer accounts, payments, quote generation, policy sales, or claim processing.
- A custom domain, production deployment, analytics, or a search-console property.
- A CMS or editing dashboard.

## 3. Website index and visitor journey

The page is arranged to introduce the business first, explain areas of interest, then provide educational content and contact routes.

| Order | Section | HTML anchor | Purpose |
|---:|---|---|---|
| 1 | Header/navigation | `#top` | Branding, links to major sections, and responsive navigation |
| 2 | Hero | `#home` | Brand promise, advisor portrait, and primary calls to action |
| 3 | Approach strip | — | Short statement about listening and independent conversations |
| 4 | Services | `#services` | Six service categories linking to detail rows |
| 5 | Company exploration | `#partners` | Slow-scrolling company/logo cards; names are owner-supplied, tie-ups unconfirmed |
| 6 | Health-insurance importance | `#health-importance` | Three informational cards with supplied imagery |
| 7 | Health-insurance FAQs | `#health-faq` | Five native disclosure answers |
| 8 | About | `#about` | Advisor/business overview and event photo |
| 9 | Story/milestones | `#gallery` | Three membership certificates with matching summaries |
| 10 | Service details | `#service-details` | Six expandable educational explanations |
| 11 | Contact | `#contact` | Inquiry form, direct contact/social links, and footer address |

### Visitor path

```text
Home / hero
    ├── Explore services ──> Service cards ──> Matching expandable details
    ├── Learn ─────────────> Health information ──> FAQs
    ├── About ─────────────> Advisor/business story ──> Certificates
    └── Contact ───────────> Phone / email / social / inquiry form
                                            └── WhatsApp draft; visitor taps Send
```

## 4. Features and content inventory

### Services

The service data is held in the `services` array in `app.js`; that array populates both the card grid and detail list.

1. Health Insurance
2. Life Insurance
3. Term Insurance
4. Vehicle Insurance
5. Property Insurance
6. Mutual Funds

The service explanations include a general summary, who might explore the topic, common terms, and questions a visitor may wish to ask. They are educational and contain explicit caveats about policy terms, eligibility, exclusions, and investment risk.

### Company carousel

`partners.js` supplies six company names, categories, logo paths, and descriptive disclosure copy. The JavaScript renders the list as a slow horizontal marquee with duplicate visual cards for a continuous loop. It can be paused by hover/focus, supports touch/scroll, and has directional controls.

The rendered page says these names were supplied by the business owner and that active tie-ups and approved wording have not been confirmed. This is intentionally not an assertion of current appointment or affiliation.

### Health education and FAQ

The health section contains three story cards and a separate five-item native `<details>` FAQ. Content is kept general; the page cautions that coverage and claim results depend on the specific policy, insurer assessment, eligibility, and documentation.

### Certificates and milestones

Three Star Health Insurance membership certificates are shown in the gallery. The current visible order is:

1. VIP Club membership — FY 2019–20
2. ZM Club membership — FY 2022–23
3. Star Club membership — FY 2021–22

Each entry has its matching image, short description, and alternative text. The display order intentionally places ZM Club before Star Club, at the owner's request; it is not strict chronological order.

### Contact

- Advisor name: V. Chandra Mohan
- Phone and WhatsApp: 98492 35895 (`+91 98492 35895` for WhatsApp URL)
- Email: `cminsurance99@gmail.com`
- Instagram: `cmsinsurance.solutions`
- Office: Shop No -1, Second Floor, Maha Lakshmi Complex, 2, Rajagopalachari St, Governor Peta, Vijayawada, Andhra Pradesh 520002
- Map link: Google Maps place CID supplied by the owner

## 5. Technical architecture

### Runtime and delivery model

```text
Browser
  ├── index.html       Semantic page structure and fixed copy
  ├── styles.css       Visual design, responsive rules, motion preferences
  ├── partners.js      Company entries -> window.CM_PARTNERS
  ├── app.js           Service/gallery rendering + interactions
  └── assets/          Local logos, photos, health images, certificates

External links only:
  Google Fonts | Google Maps | WhatsApp | Instagram | email app
```

There is no backend. The HTML loads `partners.js` and then `app.js` with `defer`, so the data script is available before the application script initializes the page. Local assets are referenced with relative paths.

### Main content-generation path

```text
services[] ──> service cards + inquiry select + expandable details
partners.js ─> partner cards + footer company-name list
galleryItems[] -> certificate images + captions
HTML ────────> fixed page sections, FAQ entries, contact and footer
CSS ─────────> desktop/tablet/mobile presentation
```

## 6. Code and file guide

| File/path | Responsibility |
|---|---|
| `index.html` | Document shell, metadata, semantic page sections, static FAQ content, contact form, footer |
| `styles.css` | Theme tokens, layout, component styling, responsive breakpoints, reduced motion |
| `app.js` | Service and gallery data/rendering; partner carousel; menu, accordion, form, and footer interactions |
| `partners.js` | Editable partner entries and disclosure text, exposed as `window.CM_PARTNERS` |
| `README.md` | Run, deploy, and content-editing notes |
| `assets/` | Brand imagery and content images, grouped by role |
| `PROJECT_DOCUMENTATION.md` | Editable project report |
| `PROJECT_DOCUMENTATION.pdf` | Paginated report with index, diagrams, and source-code appendix |

### Key JavaScript units

- `renderServices()` creates the service-card links and populates the contact service selector.
- `renderDetails()` creates six accessible `<details>` rows and toggles them from their summaries.
- `renderGallery()` creates certificate image/caption rows and alternates their image placement.
- `renderPartners()` creates interactive cards, visual marquee duplicates, and footer names.
- `setupInteractions()` wires responsive navigation, carousel controls, service-to-form preselection, WhatsApp form handoff, and current-year text.

The page calls each render function once at the end of `app.js`.

### Styling organization

`styles.css` begins with design tokens and global/accessibility rules, then styles the header and hero, content sections, partner carousel, About/gallery, service details, contact/footer, and finally responsive/reduced-motion media queries. The main breakpoints are 900px and 620px, with a large-screen adjustment above 1500px.

## 7. Interaction and data flows

### Inquiry handoff

```text
Visitor fills required fields
        ↓
Browser reportValidity() checks HTML form rules
        ↓
JavaScript assembles name, contact, selected service, and message
        ↓
Browser opens https://wa.me/919849235895?text=...
        ↓
Visitor reviews and taps Send in WhatsApp
        ↓
Business receives a WhatsApp message
```

Important behavior: generating/opening the message does **not** notify the business by itself. A WhatsApp user action is required to actually send it. The site does not post the values to a server, and the form does not persist them.

### Service selection

Selecting a service card navigates to its detail anchor and opens that detail row. Selecting the detail-row contact link preselects the same service in the inquiry form.

### Partner carousel

The original cards contain logos and interactive disclosure details. A duplicate visual set supports the seamless marquee loop and is marked `aria-hidden`. Hover and focus pause animation; arrows and keyboard arrow keys scroll the track; the track itself remains touch-scrollable.

## 8. Responsive design, accessibility, and privacy

### Responsive design

- Desktop uses two-column hero/About/contact layouts and multi-column cards.
- At tablet widths, the navigation becomes a menu button, the health cards reduce columns, and the footer changes to two columns.
- At mobile widths, primary content stacks, the service grid uses two columns, and the certificate gallery becomes a single-column sequence.
- Previous browser checks at 1366px and 390px found the certificate gallery images loaded and no horizontal page overflow.

### Accessibility support present in source

- Semantic `header`, `nav`, `main`, `section`, `article`, `figure`, and `footer` elements.
- One main page heading and section-labelled headings.
- Skip-to-content link and visible keyboard focus style.
- Accessible names for navigation, buttons, images, social links, and carousel.
- Native `<details>/<summary>` for FAQs and service details.
- `aria-live` inquiry status text.
- Reduced-motion CSS disables continuous marquee animation and minimizes transitions.

### Privacy and data handling

- No application server or submission database.
- The inquiry message is passed as URL text to WhatsApp; visitors should avoid entering sensitive policy, health, identity, or financial information into a general inquiry.
- Google Fonts is an external font request; external social/map/WhatsApp destinations are visited only when clicked.
- Privacy notice/analytics are not currently implemented.

## 9. Implementation history

This is a summarized project history based on the work captured in the project conversation and current source state.

1. Created the static site structure and foundational responsive design.
2. Added business identity, advisor imagery, About copy, and six service categories.
3. Added partner logos and a slow-scrolling company row, while clearly disclosing that active tie-ups were unconfirmed.
4. Added general health-insurance importance content and user-supplied images, plus five common FAQs.
5. Moved and refined sections in response to design feedback; converted service information to collapsible details.
6. Added the office address linked to Google Maps, direct phone/email, WhatsApp and Instagram.
7. Added three Star Health Insurance membership certificates, with descriptions, matching images, and requested ZM/Star Club ordering.
8. Updated the inquiry form to create a prefilled WhatsApp message; tested the generated recipient and sample text. No automatic server notification was built.
9. Reviewed local search suggestions; no SEO implementation was authorized at that stage.
10. Discussed hosting costs; no deployment has been performed.
11. This report documents the current source, limitations, and next-step checklist.

## 10. Assets and content maintenance

### Asset groups

| Directory | Contents |
|---|---|
| `assets/` | Main business logo/emblem and advisor portraits |
| `assets/about/` | About-section crop and retained original event photo |
| `assets/certificates/` | Three Star Health Insurance membership certificates |
| `assets/health/` | Four health-awareness/promotion images |
| `assets/partners/` | Partner/company logo variants |

There are 22 image files under `assets/` in this snapshot. Some partner logo variants and original images are retained even if a particular copy is not referenced by the current page; check `partners.js` and HTML paths before removing or replacing any image.

### Editing guidance

- Change service names and educational descriptions in the `services` array in `app.js`.
- Change partner names/categories/logo paths and caveat copy in `partners.js`; confirm affiliation wording before removing the disclosure.
- Change certificate text and sequence in `galleryItems` in `app.js`; preserve accurate image pairing and alt text.
- Change fixed sections, FAQs, contact details, and metadata in `index.html`.
- Change design/responsive behavior in `styles.css`.
- Keep image files in the documented `assets/` subfolders and use relative URL paths.

## 11. Local development and deployment

### Run locally

From the project directory:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. A static server is preferable to opening the file directly for consistent relative asset behavior.

### Deployment shape

The site requires no build command or generated output directory. A static host can serve the project folder directly with `index.html` as the entry point. The project was not deployed as part of this work.

### Vercel plan discussion

Vercel Hobby was discussed as free but restricted to personal, non-commercial use under Vercel's stated terms; Pro pricing was reported as $20 USD/month, with possible additional usage charges. Because this site represents a business, do not assume Hobby is an appropriate production plan. The user deferred deployment; this report does not verify current live pricing, terms, tax, or account eligibility.

### Hosting alternatives

If avoiding a monthly Vercel subscription is important, compare static hosts whose current terms explicitly permit business/commercial use. A custom domain may have a separate registration/renewal cost regardless of hosting.

## 12. Verification performed and remaining checks

### Checks captured in the project history

- Browser previewed the desktop homepage at 1366 × 768.
- Browser checked the About image on desktop and mobile; image loaded and 390px mobile width had no horizontal overflow.
- Browser checked all three certificate images, titles, and pairings; they loaded at desktop width and the page/gallery had no horizontal overflow at 390px.
- Browser test submitted sample inquiry values and verified the generated WhatsApp target and prefilled text; no real WhatsApp message was sent.

### Before public launch

- Verify business name, spelling, phone/WhatsApp, email, office address, and Google Maps place link.
- Verify permission and approved use for all photographs, logos, health content, and certificates.
- Confirm actual active appointments/relationships and approved wording before making affiliation claims.
- Confirm any credentials, registration details, claimed experience, hours, and service area before adding them.
- Decide on a host and plan that permits the intended commercial use; test the public deployment on phone and laptop.
- Consider adding a privacy notice and final local SEO metadata/structured data after confirming service area and business details.
- Test that the business WhatsApp number can receive messages and the visitor's WhatsApp prefill behaves on mobile and desktop.

## 13. Suggested future enhancements

Optional improvements; none are required for the existing static site to run:

1. Add location-specific title/description and structured business data after confirming the service area and canonical public URL.
2. Review/claim the matching Google Business Profile and keep its public information consistent with the website.
3. Add a privacy notice before collecting data through an automated form or adding analytics.
4. Add business hours/service-area information once confirmed.
5. Consider performance optimization such as converting large raster images to WebP/AVIF while keeping legible certificate text.
6. If automatic inquiry capture is needed, select a backend or compliant form provider and separately configure WhatsApp Business Platform/API; the current `wa.me` link is visitor-initiated only.
7. After launch, connect Google Search Console and publish a sitemap if the site will have a stable public domain.

## 14. Source appendix index

The accompanying PDF includes an appendix containing the current complete text of the principal source files, in this order:

1. `index.html`
2. `app.js`
3. `partners.js`
4. `styles.css`
5. `README.md`

The source files in the project folder remain the authoritative editable implementation. The PDF appendix is a documentation snapshot and can become outdated after code changes; regenerate this report after significant updates.
