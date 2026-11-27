# NUHOPSA Website — Information Architecture & UX Overview

**Review date:** 26 November 2026  
**Purpose:** Describe the current website, its journeys and visual system, then recommend a clearer structure for the next design or implementation pass.

> **Reading this document:** “In place” describes what is present in the repository. “Recommended” is a UX direction, not a claim that the behavior already works. This is a source review, not a live-browser or accessibility certification.

## 1. Executive overview

The site presents NUHOPSA as a global Holy Child alumni community. Its public-facing content focuses on the association’s story, the 80th anniversary, alumni news and photos, participation, registration, and donations. A burgundy, gold, and cream visual system gives it a formal, celebratory character.

The public information architecture is recognizable, and the website already has reusable navigation, page sections, forms, cards, and responsive layouts. The most useful journeys to strengthen are:

1. Learn about NUHOPSA and register as an alumna.
2. Discover events and RSVP.
3. Give, volunteer, mentor, or sponsor.
4. Find news, photos, and community contacts.

The main qualification is that several interfaces currently look complete without completing their underlying task. Registration, contact, volunteer, mentor, sponsor, and donation submissions show a simulated success state; the corresponding API route files are empty. The event calendar has no event data, the RSVP page is empty, the member portal pages are empty, and some news links point to article routes that do not exist.

## 2. Information architecture

### Current route map

```text
Public website
├── /                         Home
├── /about                    Mission, history, leadership, community links
│   ├── /committee-message    Committee message (placeholder copy)
│   └── /class-representatives  Class representative directory (no entries yet)
├── /anniversary              80th-anniversary story, highlights, sponsors, photos
│   └── /anniversary/rsvp     Empty route
├── /events                   Month/date calendar shell; no event listings yet
├── /news                     Category-filtered news cards
│   └── /news/[slug]          Article page (two static article slugs)
├── /gallery                  Category filters and image lightbox
├── /get-involved             Volunteer, mentor, and sponsor forms
├── /register                 Three-step alumni registration form
├── /donate                   Donation options and form
└── /contact                  Contact form, contact links, map, FAQs

Portal routes (currently empty pages)
├── /login
├── /dashboard
└── /directory

Footer links with no corresponding page in the route inventory
├── /privacy
└── /terms
```

### Current navigation

- **Primary header:** Home, About, 80th Anniversary, Event Calendar, News, Gallery, Get Involved, and a highlighted Donate action.
- **Footer:** Quick links to About, anniversary, events, news, gallery, get involved, committee message, class representatives, and donate; also email, social links, and anniversary promotion.
- **Cross-page calls to action:** Registration is promoted from the home and About pages; donation, gallery, sponsorship, and volunteer links appear in anniversary and community sections.
- **Not prominent in the main header:** Registration and Contact. Registration is discoverable through page calls to action. The footer exposes an email address rather than a link to the Contact page; the page itself is reachable from the class-representatives empty state.

The mobile header switches to a hamburger-triggered, full-screen slide-in menu, closes on link selection or backdrop tap, and locks body scrolling while open. A scroll progress indicator is also included.

## 3. Page inventory — what is in place

| Page | Current content and interactions | Current status / caveat |
|---|---|---|
| **Home (`/`)** | Alumni-focused hero with registration and anniversary calls to action; 80-year/alumni/founding stats; About preview; three news cards. | The homepage news cards link to `/news/1`, `/news/2`, and `/news/3`, but article routes use named slugs, so those links do not match the available detail pages. |
| **About (`/about`)** | Mission, vision, values, school/association story, timeline, executive cards, links to community pages, register and get-involved calls to action. | Leadership names, roles, milestones, and stats are hard-coded; confirm them with NUHOPSA before treating them as authoritative. |
| **80th Anniversary (`/anniversary`)** | Anniversary hero, stats, six event highlights, photo preview, sponsor section, donation and membership calls to action. | Sponsor entries are placeholder names. Copy describes 2025 celebrations and should be reviewed for currency. |
| **Events (`/events`)** | Interactive month navigation and date selection; guidance links to news and registration. | No event records are shown; the page explicitly displays “No upcoming events announced yet.” Selecting a date does not reveal events. |
| **News (`/news`)** | Featured story, category tabs, and a grid of six static stories. | Four of the six listing slugs are not present in the detail-page data. The three home-page links use numeric IDs rather than slugs. |
| **News article (`/news/[slug]`)** | Article hero metadata, image, body paragraphs, and back-to-news link. | Only `80th-anniversary-gala-dinner` and `class-of-94-alumni-spotlight` are defined. Other slugs return not found. |
| **Gallery (`/gallery`)** | Nineteen local images, category filters, responsive image grid, and click-to-open lightbox. | Images and labels are local/static rather than managed through a visible publishing flow. |
| **Get involved (`/get-involved`)** | Separate volunteer, mentor, and sponsor sections with tailored fields and success states. | Submit handlers use client-side timeouts; they do not send the entered data to a service. |
| **Register (`/register`)** | Three steps: personal details; Holy Child attendance; professional details and involvement preferences. Required fields use browser validation. | The submit handler is simulated. The `/api/alumni` route file is empty, so the confirmation is not evidence that a registration was stored or emailed. |
| **Donate (`/donate`)** | Three funds, GHS preset/custom amounts, anonymous option, donor email, impact guidance, and success screen. | The Paystack integration is commented as future work and the submit handler simulates success. `/api/donate` is empty. The displayed receipt/payment success is not a verified transaction. |
| **Contact (`/contact`)** | Contact form, email/social links, location/map, and FAQ accordion. | The form simulates success instead of posting to `/api/contact`, which is empty. Social links point to generic platform homepages rather than NUHOPSA profiles. |
| **Committee message** | A formatted committee note with attribution and return link. | Current copy explicitly says approved content has not yet been supplied. |
| **Class representatives** | Directory card layout when entries exist; otherwise a placeholder and contact CTA. | The representative data array is empty. |
| **Anniversary RSVP** | Route exists in the source tree. | Its page file is empty; no RSVP journey is implemented. `/api/rsvp` is also empty. |
| **Login, dashboard, directory** | Route files exist under the portal route group. | All three page files are empty; there is no usable member sign-in or directory experience at these routes. |
| **Privacy and Terms** | Links appear in the footer. | No matching pages appear in the current route inventory. |

### Current task-oriented journeys

The following paths are represented by UI. Their implementation status matters:

1. **Learn and join:** Home → About → Register → Get involved.  
   The registration form captures details across three steps, but currently does not persist them.
2. **Explore anniversary and give:** Home/About → Anniversary → Donate or Gallery.  
   The content and calls to action exist; the donation confirmation is simulated.
3. **Find an event:** Header → Events → change month/select date → News or Register.  
   Calendar controls work, but there are no event records, event detail pages, or working RSVP route.
4. **Read community updates:** Header → News → filter category → open article.  
   Category filtering works; the list/detail slug mismatch means several stories cannot be opened.
5. **Contribute skills or sponsorship:** Header → Get involved → Volunteer/Mentor/Sponsor form.  
   Forms collect input in the browser, but do not submit it to a backend.
6. **Ask a question:** Footer or contact link → Contact → FAQ/map/form.  
   Contact information and FAQs are visible; form submission is simulated.

## 4. Recommended information architecture

Keep the existing public sections, but organize labels and calls to action around the key user intents. Avoid creating more top-level items than the header can comfortably support.

```text
Home
├── About NUHOPSA
│   ├── Mission, history, leadership
│   ├── Committee message
│   └── Class representatives
├── Events
│   ├── Upcoming events
│   ├── Event details
│   └── RSVP / registration
├── News & Stories
│   ├── Announcements
│   ├── Alumni spotlights
│   └── Article details
├── Gallery
│   └── Anniversary / Events / Alumni / School archive
├── Get involved
│   ├── Volunteer
│   ├── Mentor
│   └── Sponsor
├── Join NUHOPSA (Registration)
└── Donate

Footer / utility
├── Contact and FAQs
├── Privacy and Terms
└── Verified social profiles

Member area (only when supported end-to-end)
├── Sign in
├── Member dashboard
└── Alumni directory
```

**Navigation recommendation:** Retain About, Events, News, Gallery, Get involved, and a visually distinct Donate button. Put Registration in a persistent “Join NUHOPSA” action or make it prominent in the mobile menu. Keep the anniversary as a campaign/feature link while the anniversary remains an active priority; once it is no longer current, move it under About or News. Put Contact, legal pages, committee message, and class representatives in the footer or About sub-navigation.

## 5. Priority user journeys to design and complete

### A. Prospective alumna: understand and join

1. Land on Home and understand in the first screen who NUHOPSA serves.
2. Choose **Our story** or **Register as an alumna**.
3. Review eligibility and privacy/data-use information.
4. Complete registration with a clear progress indicator and save/validation behavior.
5. Submit and receive a confirmation only after the record is successfully received.
6. Continue to volunteer, mentor, events, or directory access as appropriate.

**Success signal:** A submitted registration is stored, acknowledged, and not represented as complete if the service fails.

### B. Alumna: discover and attend an event

1. Open Events from the header or a home-page event feature.
2. See the next confirmed event first, including date/time, venue or online format, cost, and availability.
3. Open event details and choose RSVP.
4. Submit required attendee details and receive a real confirmation or a clear error.
5. Find the event later through confirmation information and the calendar.

**Success signal:** The event calendar shows actual event records and RSVP leads to a working form. Until event data exists, use a helpful empty state with a contact/newsletter route rather than implying the calendar is populated.

### C. Supporter: donate with confidence

1. Open Donate from the header, anniversary feature, or impact section.
2. Understand the fund options and the impact/meaning of the amount.
3. Choose a fund and amount; enter contact details or choose anonymity.
4. Review the amount, currency, fund, and payment method before payment.
5. Complete payment through the provider and see confirmation only after a verified success response.

**Success signal:** Payment state is tied to a confirmed payment response, with a reliable receipt/confirmation and a clear retry path.

### D. Alumna: contribute time or expertise

1. Open Get involved and compare volunteer, mentor, and sponsor opportunities.
2. Select a path and understand the expected commitment/eligibility.
3. Submit the short path-specific form.
4. Receive a genuine acknowledgement and an appropriate next step.

**Success signal:** The correct team receives the inquiry and the page distinguishes “request received” from “approved/confirmed.”

### E. Alumna: reconnect with classmates

1. Find the class representative page from About or the footer.
2. Search/browse by class year.
3. Contact a verified representative or use a fallback contact path if none is listed.

**Success signal:** Directory entries are verified and current; unpublished or missing class years are not presented as an operational directory.

## 6. Wireframe outlines

These are content/layout blueprints for design discussions, not pixel-accurate renderings of the current UI.

### Home — desktop

```text
┌─────────────────────────────────────────────────────────────┐
│ NUHOPSA      About Events News Gallery Get involved  Donate │
├─────────────────────────────────────────────────────────────┤
│ Headline + short purpose + [Register] [Our story] │ Photo  │
│ Proof/impact row: founding year • alumni • programmes       │
├─────────────────────────────────────────────────────────────┤
│ About preview + mission/value summary       [Learn more]    │
├─────────────────────────────────────────────────────────────┤
│ Next event feature                 [View events] [RSVP]     │
├─────────────────────────────────────────────────────────────┤
│ News / alumni stories cards         [All news]              │
├─────────────────────────────────────────────────────────────┤
│ Join / volunteer / mentor / donate CTA                      │
├─────────────────────────────────────────────────────────────┤
│ Footer: About • community • contact • social • legal        │
└─────────────────────────────────────────────────────────────┘
```

### Home — mobile

```text
┌───────────────────────────────┐
│ NUHOPSA                 [≡]   │
├───────────────────────────────┤
│ Headline                      │
│ Short purpose statement       │
│ [Register as an alumna]       │
│ [Our story]                   │
│ Hero photo                    │
│ Compact impact figures        │
├───────────────────────────────┤
│ About preview                 │
│ Next event card / empty state │
│ News cards (single column)    │
│ Get involved / Donate CTAs    │
│ Footer links                  │
└───────────────────────────────┘
```

### Events — desktop/mobile content order

```text
Page title + short explanation
Featured next event (date, format/location, short description, RSVP)
Upcoming event list with clear date grouping
Calendar controls (optional secondary way to browse)
No-events state: update/news link + contact/subscribe route
```

On mobile, show the next event and RSVP before the calendar; avoid forcing users to navigate a month grid to discover whether anything is happening.

### Registration — desktop/mobile content order

```text
Page title + who can register + privacy reassurance
Step indicator
Step 1: personal/contact details
Step 2: Holy Child attendance and graduation details
Step 3: work/interests and communication preference
Back / Continue controls + clear required-field errors
Review / Submit
Confirmed receipt (only after successful submission)
```

On mobile, use one field per row, persistent progress text (“Step 2 of 3”), large controls, and keep Back/Continue reachable without obscuring validation messages.

### Donate — desktop/mobile content order

```text
Impact statement + fund choices
Amount selector / custom amount
Donor identity and anonymity choice
Email for receipt
Payment summary + secure payment action
Provider result → verified success or retryable error
```

The current desktop page already uses a two-column fund/impact and form composition; its mobile stylesheet stacks those columns. Preserve the impact-led explanation while placing the amount, fund, and final total close together.

## 7. Visual identity and interaction language

### Existing visual system

- **Primary colors:** burgundy `#6d281d`, deep burgundy `#3d1410` / `#1a0e0c`, gold `#f7bf04`, warm cream `#fffdf5`, cream `#f5ede8`, and body grey `#4a4a4a`.
- **Typography:** Cormorant Garamond for headings and Lexend for body copy and controls.
- **Brand character:** Heritage-led, celebratory, warm, community-focused, and formal without being corporate.
- **Imagery:** Alumni, school, and anniversary photos; burgundy pattern layers; overlapping image frames and anniversary badges.
- **Components:** Rounded cards, gold/burgundy actions, category badges, section backgrounds, reveal-on-scroll transitions, count-up statistics, scroll progress, and back-to-top control.
- **Logo treatment:** The header currently uses a text wordmark (“NUHOPSA”), with a logo image commented as a future replacement.

### UX recommendations for consistency

- Use gold as an accent/action color and preserve strong readable contrast for text on gold and burgundy.
- Standardize primary, secondary, and text-link actions so “Register,” “RSVP,” and “Donate” do not compete visually.
- Use consistent page title/intro spacing, section widths, card radii, and form labels across routes.
- Keep imagery people-centered and authentic; use correct alt text and avoid using decorative patterns as a substitute for meaningful photos.
- Replace generic social URLs and placeholder sponsor/leadership content with verified organization content.
- Treat the anniversary as a time-sensitive campaign; remove or refresh 2025 language and hard-coded impact numbers when no longer current.
- Honor reduced-motion preferences for reveal/count animations, and ensure keyboard focus is visible for menu, tabs, cards, forms, and lightbox controls.

## 8. Mobile layout and responsive behavior

### Already present in the styles

- Main navigation changes to a hamburger menu below the desktop breakpoint (1024px).
- Main content containers use responsive horizontal padding and a 72rem maximum width.
- News cards use one column by default, two from 640px, and three from 1024px.
- Gallery uses two columns on narrow screens, three from 768px, and four from 1024px.
- Donation and contact layouts use one column by default and switch to split layouts from 1024px.
- The event calendar and side panel stack below 768px; calendar spacing tightens further on very narrow screens.

### Mobile design guardrails

- Keep the hamburger menu dismissible with a clear close state and predictable focus behavior.
- Stack form fields and actions vertically; keep labels visible and error messages next to the relevant field.
- Use full-width primary actions where they are the next step, especially Register, RSVP, and Donate.
- Keep event dates, locations, and RSVP actions readable without horizontal scrolling.
- Keep gallery thumbnails large enough to tap; provide a clear, keyboard-operable lightbox close action.
- Avoid placing essential content only in hover states; ensure overlays and card labels work on touch.
- Test at narrow phone widths, tablet widths, and desktop widths; the CSS breakpoints alone do not prove every page is usable at those sizes.

## 9. Current implementation gaps and recommended order

### P0 — Make actions truthful

1. Connect registration and contact submissions to working handlers and persist/route the information.
2. Connect volunteer, mentor, and sponsor forms to a real submission path.
3. Implement and verify the payment flow before displaying donation success or saying a receipt was sent.
4. Build the RSVP route and event data flow before promoting RSVP as a completed journey.

### P1 — Repair navigation/content consistency

1. Align every news listing and home-page link with a real article slug, and provide details for every listed story.
2. Populate the event calendar or make its empty state the primary experience until data is available.
3. Replace committee, representative, sponsor, social, leadership, and impact placeholders with approved information.
4. Add Privacy and Terms pages or remove their footer links until those pages exist.
5. Decide whether the member portal is in scope. If so, build sign-in, authorization, dashboard, and directory as one coherent journey; otherwise remove/promote no empty portal routes.

### P2 — Polish trust and usability

1. Review date-sensitive 80th-anniversary copy and all displayed figures for accuracy.
2. Add confirmation, validation, error, and retry states to every form.
3. Check keyboard navigation, focus states, reduced motion, heading hierarchy, and modal/menu behavior.
4. Add page-level breadcrumbs or clear return links where useful, particularly for stories and community sub-pages.

### Repository observations to verify

- Two page files resolve to the root URL: `app/page.tsx` and `app/(public)/page.tsx`. Confirm the intended home page and remove the duplicate route before relying on a production build.
- The API route files for alumni, contact, donate, and RSVP are zero bytes in this review; the matching visible forms currently simulate success locally.
- The RSVP and portal page files are zero bytes. Footer links to `/privacy` and `/terms` have no matching page in the current page inventory.
- The news card links and article data use inconsistent identifiers, as detailed above.

## 10. Review scope and source locations

This overview was prepared by reading the route pages, shared navigation/footer, page sections, form clients, global styles, route inventory, and related data files. Useful implementation entry points include:

- `app/(public)/page.tsx`, `components/sections/HeroBanner.tsx`, `components/sections/AboutSection.tsx`
- `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`, `app/globals.css`
- `app/(public)/news/NewsClient.tsx`, `app/(public)/news/[slug]/page.tsx`
- `app/(public)/get-involved/GetInvolvedClient.tsx`, `app/(public)/register/RegisterClient.tsx`
- `app/(public)/donate/DonateClient.tsx`, `app/(public)/contact/ContactClient.tsx`
- `components/sections/EventCalendar.tsx`, `app/(public)/gallery/GalleryClient.tsx`
- `lib/data/community.ts`, `lib/site-images.ts`

No source code or live content was changed as part of this documentation.
