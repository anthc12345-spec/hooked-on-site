# Hooked On — Biggest Fish Site

## Format
Monthly biggest-fish-wins competition. No points, no leaderboard. 5 Adult species
announced each month; Kids division (under 16) automatically gets the 3 most
accessible of those 5. Membership: $15/month or $100/year.

## Hosting (Netlify — recommended)
1. Push this folder to a GitHub repo
2. Netlify → Add new site → Import from GitHub → select repo
3. Build command = blank, Publish directory = `.`
4. Deploy

## Connecting your domain
Netlify → Site settings → Domain management → Add custom domain

## Setting up the CMS (/admin)
1. Netlify → Site settings → Identity → Enable Identity
2. Registration: Invite only
3. Site settings → Identity → Services → Enable Git Gateway
4. Go to yoursite.com/admin → Sign up → confirm via email
5. Full CMS access at yoursite.com/admin

## Editing content via CMS
- **Brand & Contact** — name, email, ABN, location, tagline
- **Hero Section** — headline, subtitle
- **About Section** — heading, body, badge, hero image
- **Stats Bar** — 5 stat blocks
- **Social Links** — platform, handle, URL, description
- **Current Month** — month label, status, membership prices, Stripe links, submission form link, entries close date
- **Adult Species This Month (5)** — species, difficulty, prize name, prize value, eligibility note
- **Kids Species This Month (3)** — species, prize name, prize value
- **Current Leaders** — optional teaser text (no need to name unverified leaders)
- **Past Monthly Winners** — month + results (division, species, name, length, prize)

## Monthly update routine (5-7 days before each month)
1. Decide next month's 5 Adult species + prize values (no formula — set by hand)
2. Decide which 3 of those 5 form the Kids list (always the most accessible 3)
3. Go to yoursite.com/admin → Competition → Monthly Species, Prizes & Winners
4. Update "Current Month" label and dates
5. Update "Adult Species This Month" — replace all 5 entries
6. Update "Kids Species This Month" — replace all 3 entries
7. Save — site updates within 60 seconds

## At month-end (winner process)
1. Confirm biggest verified fish per species from your internal tracking sheet (see Setup Guide doc)
2. Email winners directly (template in Setup Guide)
3. Add the completed month to "Past Monthly Winners" in the CMS
4. Post announcement on socials

## Stripe Setup
Two separate Payment Links needed:
- Monthly: $15 AUD, recurring every 1 month
- Annual: $100 AUD, recurring every 1 year
Paste both URLs into Current Month → Stripe Link — Monthly/Annual in the CMS.

## Typeform Submission Form
Build once (see Setup Guide doc for exact fields), update the species dropdown
options each month to match the current 5. Paste the form URL into Current Month
→ Submission Form Link in the CMS.

## Adding your hero image
Admin → Site Settings → Brand & Contact → About Section → Hero Image
