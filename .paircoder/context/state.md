# Current State

> Last updated: 2026-06-09 (Sprint 8 in progress)

## Active Plan

**Plan:** plan-2026-06-sprint-8-pricing-coaching-updates
**Title:** Sprint 8: Pricing & Coaching Page Updates
**Status:** In Progress
**Current Sprint:** Sprint 8
**Branch:** sprint-8-pricing-coaching-updates

**Previous Plan:** plan-2026-04-sprint-7-seo-launch (Sprint 7 — complete ✓)

**Previous Plan:** plan-2026-04-sprint-6-images-video (Sprint 6 — complete ✓)

**Previous Plan:** plan-2026-04-sprint-2-homepage-enhancements (Sprint 2 — all 5 tasks done ✓)

## Current Focus

Sprint 8: Pricing page and coaching page content updates. Updating investment options, Calendly links, button text, hero copy, and fixing the book image on the business coaching page.

## Task Status

### Sprint 8 — Pricing & Coaching Page Updates

| ID | Title | Status | Priority |
|----|-------|--------|----------|
| T8.1 | Pricing page: hero text, What's Included, investment cards/buttons/links | done ✓ | P0 |
| T8.2 | Business Coaching page: replace book image with 1800×2700 portrait version | done ✓ | P0 |

### Sprint 7 — SEO Remediation & Launch Readiness

| ID | Title | Status | Priority |
|----|-------|--------|----------|
| T7.1 | Netlify URL redirects: old Weebly URLs to new clean URLs | done ✓ | P0 |
| T7.2 | Fix social URL inconsistency in About page schema | done ✓ | P0 |
| T7.3 | Add Service schema to Spiritual Coaching page | done ✓ | P1 |
| T7.4 | Add Service schema to Business Coaching page | done ✓ | P1 |
| T7.5 | Add Book schema to Books page (5 books) | done ✓ | P1 |
| T7.6 | Add BlogPosting schema to all 8 blog articles | done ✓ | P1 |
| T7.7 | Fix missing alt text on Spiritual Coaching hero image | pending | P1 |
| T7.8 | Submit XML sitemap to Google Search Console | pending | P2 |
| T7.9 | DNS cutover: GoDaddy to Netlify | pending | P2 |

### Sprint 6 — Images & Video (COMPLETE ✓)

| ID | Title | Status | Priority |
|----|-------|--------|----------|
| T6.1 | Replace blog images with optimized SEO-named versions | done ✓ | P0 |
| T6.2 | Embed YouTube video on business coaching page | done ✓ | P0 |

### Sprint 3 — Blog Articles (COMPLETE ✓)

| ID | Title | Status | Priority |
|----|-------|--------|----------|
| T3.1 | The FIRE Formula: How to Break Free from What's Keeping You Stuck | done ✓ | P1 |
| T3.2 | The 5 Shifts Every Conscious Entrepreneur Needs Right Now | done ✓ | P1 |
| T3.3 | Taking the Mystery Out of Meditation | done ✓ | P1 |
| T3.4 | The 7 Success Saboteurs — Why Smart People Stay Stuck | done ✓ | P1 |
| T3.5 | Mastering Meditation with Frequencies | done ✓ | P1 |
| T3.6 | How to Build a Prosperity Consciousness | done ✓ | P1 |
| T3.7 | The Networking Conversation: Why Follow-Up Feels Pushy | done ✓ | P1 |
| T3.8 | Enlightened Entrepreneurship: Why Alignment Comes Before Action | done ✓ | P1 |

### Sprint 2 — Homepage Enhancements & Email Capture (COMPLETE ✓)

| ID | Title | Status | Priority |
|----|-------|--------|----------|
| T2.1 | Full-width hero banner on homepage | done ✓ | P1 |
| T2.2 | YouTube link on FIRE Formula image | done ✓ | P1 |
| T2.3 | Mailchimp email popup (homepage) | done ✓ | P1 |
| T2.4 | GA4 / GTM conversion tracking | done ✓ | P1 |
| T2.5 | Netlify form email notification (manual step) | done ✓ | P1 |

### Sprint 1 — Phase 1 Core Site Build (COMPLETE except DNS)

| ID | Title | Status | Priority |
|----|-------|--------|----------|
| T1.1–T1.14 | All build tasks | done ✓ | P0/P1 |
| T1.15 | DNS Cutover | deferred ⏸ | P1 |

### Backlog (Phase 2+)

- Phase 2: Kit (ConvertKit) integration, lead magnet landing page
- Phase 4: Stripe payments, meditation audio library, testimonial submission form

## What Was Just Done

- **2026-12-22 — GA4 activation:** Added the existing measurement ID `G-PL27Q84J9J` to the site-wide JavaScript so all 19 public HTML pages can record Analytics events and page views. Added a Node test to CI to check the tag URL and initialization. Existing Tag Manager container `GTM-55CCPZL` remains unchanged; do not also configure the same GA4 destination there while direct tracking is enabled. Next step: verify realtime data after Netlify deploy.


- **T8.2 done** — Business Coaching page book image replaced with portrait version (1800×2700 JPG, compressed to 514 KB). HTML src updated to book-enlightened-entrepreneurship-cover.jpg, width/height set to 1800×2700 for correct aspect ratio hint. CSS already constrains display to 280px wide.

- **T8.1 done** — Pricing page updates: hero text changed from "Live group coaching..." to "Live coaching..."; What's Included list updated to remove "group"; investment grid changed from 2 to 3 columns; Pay in Full button updated to Calendly pay-in-full link; 2-Month Payment Plan button updated to bi-monthly Calendly link; One Hour Coaching Session card added at $150 with 1-hr-coaching Calendly link; all buttons changed from "Apply Now" to "Schedule and Pay Now". CSS grid updated to repeat(3, 1fr) with max-width 1000px.

- **T7.8 done** (auto-updated by hook)

- **T7.9 done** (auto-updated by hook)

- **T7.7 done** (auto-updated by hook)

- **T7.6 done** — Added BlogPosting schema to all 8 blog article pages. Schema inserted after `og:type` meta tag, before CSS links. Values pulled verbatim from each page's existing meta/canonical tags. `datePublished: "2026-04-12"` on all articles.

- **T7.5 done** (auto-updated by hook)

- **T7.4 done** (auto-updated by hook)

- **T7.3 done** (auto-updated by hook)

- **T7.2 done** (auto-updated by hook)

- **T7.1 done** (auto-updated by hook)

- **T7.5 done** — Added Book schema (`@graph` with 5 Book nodes) to `books/index.html`. All image paths verified before commit.

- **T7.4 done** — Added Service schema to `business-coaching/index.html`. Includes Offer node linking to /pricing/.

- **T7.3 done** — Added Service schema to `spiritual-coaching/index.html`. Type: Service, provider: Carol Merlo, areaServed: Dallas/Online.

- **T7.2 done** — Fixed `sameAs` social URLs in About page `ld+json` schema. Facebook, YouTube, Instagram now use `CarolMerloCoaching` handles with trailing slashes, matching homepage schema exactly.

- **T7.1 done** — Added 10 `[[redirects]]` blocks to `netlify.toml`. All old Weebly `.html` URLs now 301 to new clean paths. Existing security headers untouched. Committed and pushed to sprint-7-seo-launch.

- **T3.8 done** (auto-updated by hook)

- **T3.8 done** — Blog article: "Enlightened Entrepreneurship: Why Alignment Comes Before Action" (~1100 words). Built at /blog/enlightened-entrepreneurship-alignment-before-action/. Covers inner/outer game framework, the four-part firm foundation (purpose/mission/vision/values), the four states of consciousness (to-me/by-me/through-me/as-me), happiness as a prerequisite not a reward, and alignment as an ongoing practice. Blog index updated. Committed and pushed to sprint-3.

- **T3.7 done** (auto-updated by hook)

- **T3.7 done** — Blog article: "The Networking Conversation: Why Follow-Up Feels Pushy (And How to Fix It)" (~1000 words). Built at /blog/networking-conversation-follow-up/. Covers the inner game (school dance metaphor, you're not responsible for their choice), outer game (ask questions, read personality types), and the reframe that follow-up is an offer not pressure. Blog index updated. Committed and pushed to sprint-3.

- **T3.6 done** (auto-updated by hook)

- **T3.5 done** (auto-updated by hook)

- **T3.4 done** (auto-updated by hook)

- **T3.3 done** (auto-updated by hook)

- **T3.2 done** (auto-updated by hook)

- **T3.1 done** (auto-updated by hook)

### Session: 2026-04-12 — T3.2 Complete

- Read The 5 Shifts Final.docx in full
- Wrote blog article (~1000 words): "The 5 Shifts Every Conscious Entrepreneur Needs Right Now"
- Covers all 5 shifts: priorities, act-as-if, consistency, energy, healthy boundaries
- Includes Carol's personal backstory (singer → single parent → top 80% income earner)
- Built static HTML page at /blog/5-shifts-conscious-entrepreneur/
- Blog index updated with new card (newest first)
- Carol approved; committed and pushed to sprint-3

### Session: 2026-04-12 — T3.1 Complete

- Read FIRE Formula Workbook in full
- Wrote blog article (~950 words) in Carol's voice: "The FIRE Formula: How to Break Free from What's Keeping You Stuck"
- Covers F=Focus, I=Ignition, R=Relationships, E=Execution with neuroscience framing
- Built static HTML page at /blog/fire-formula-break-free-from-stuck/
- Added blog article CSS to pages.css (.blog-article, .blog-lead, .blog-divider, etc.)
- Updated blog index: article card replaces coming-soon placeholder
- Carol reviewed locally and approved
- Committed and pushed to sprint-3 branch

### Session: 2026-04-12 — Sprint 2 Wrap-up & Sprint 3 Setup

- Reduced hero banner min-height: 420px → 240px desktop, 260px → 160px mobile (image is 1080x466px)
- Carol replaced hero banner image with lotus and candle photo
- Created and pushed sprint-3 branch
- Confirmed all Sprint 2 tasks complete (T2.2 YouTube link confirmed done by Carol)
- GTM (GTM-55CCPZL) added to all 9 pages; direct GA4 snippet removed
- Mailchimp connected site script added to all pages
- Mailchimp "Confirmation Thank You Page" updated by Carol to Dropbox meditation MP3 URL
- _redirects updated: /webinar_replay and /webinar-replay → YouTube
- sprint-2 branch merged to master via PR
- T7.7: Confirmed no fix needed — spiritual coaching page has no hero image; full-site img audit found all images have proper alt text
- T7.9: DNS cutover complete — carolmerlo.com live on Netlify, HTTPS active, 4 Weebly redirects verified, all key pages 200
- T7.8: Sitemap submitted to Google Search Console at https://carolmerlo.com/sitemap.xml


## What's Next

1. Sprint 8 complete — all tasks done. Ready for PR and review.


## Source Documents for Blog Articles

Location: `C:/Carol Projects/Social Media posts and text/blog post content/`

- Abundance Webinar Workbook.docx
- Carol Overview 1 2 and David Scalar.docx
- Carol_Merlo_Video_Social_Copy.docx
- Divine Realms webinar transcript.docx
- Enlightened Entrepreneurship book format.docx
- From Mesmer to Quimby to Frequency Healing- The Evolution of Spiritual Healing script.docx
- How to Overcome the 7 Saboteurs to Success new.docx
- IG_Captions_Carol_Merlo.docx
- Instagram_TikTok_Captions_Carol_Merlo.docx
- Mastering Meditation with Frequencies.docx
- Taking the Mystery Out of Meditation digital format.docx
- The 5 Shifts Final.docx
- The Fire Formula WORKBOOK 2024.docx
- The Networking Conversation book 02.7.docx
- Your Foundation Mini Course.transcription.docx

## Blockers

- DNS cutover (T1.15): deferred by Carol until site is fully right

## Quick Commands

```bash
# Check status
bpsai-pair status

# Task commands
bpsai-pair task list
bpsai-pair task update T3.1 --status in_progress
bpsai-pair task update T3.1 --status done
```


## Workshop Website Refresh — December 22, 2026

- **Status:** Review branch prepared, pending approval and merge.
- **Scope:** New workshops page, homepage workshop preview, site-wide Workshops navigation, updated current professional credentials, book-count references, and sitemap.
- **Next:** Review GitHub PR, run CI lint checks, verify mobile design, and add confirmed Eventbrite links when available.


## Google Analytics 4 — December 22, 2026

- **Scope:** Turn on Google Analytics for carolmerlo.com, especially /workshops/, with the existing measurement ID.
- **Implementation:** Shared `assets/js/main.js` directly loads the GA4 library; no hosting, DNS, or custom-domain changes.
- **Validation:** `scripts/test-ga4.mjs` and GitHub Actions check tag initialization.
- **Next:** Confirm the Google Analytics Realtime report records a visit to /workshops/ after Netlify deploys.
