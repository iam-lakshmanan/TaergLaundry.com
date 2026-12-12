# TAERG Laundry

A complete rebuild of the public TaergLaundry.com site using Next.js App Router, TypeScript and Tailwind CSS. The design uses the legacy off-white, navy and blue palette, editorial typography, and the original photography.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000. For a production preview, run `npm run build` followed by `npm start`.

## Pages and content

The site includes Home, About, Contact, the journal and its four full articles, and all eight service detail pages at their original URLs. A searchable service directory is available at `/services/`. WordPress demo pages unrelated to the site's navigation are excluded. Old home, service-index, laundry-category and duplicate daily-wear URLs redirect to their corresponding pages.

Original service copy, founder story, testimonials, FAQs, brand labels, equipment images, contact details and full journal articles are stored in `src/lib/content.json`. Contact settings and helper types live in `src/lib/content.ts`. Seventy-three images are stored locally as optimized WebP files; fonts are also local, so the build and public pages do not depend on the legacy site or Google Fonts being online.

## Booking and contact

Service-specific booking links preselect the appropriate service. The validated enquiry form prepares a message for the business WhatsApp number. Customers review it, continue to WhatsApp, and send it themselves. It does not store submissions, send email, or confirm bookings. Phone, email and Google Maps links are active. The legacy Terms of Use and Privacy Policy links both lead to Contact, matching the original site; no policy text has been invented.

## Checks

```powershell
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

Browser tests use an installed Google Chrome, with desktop and mobile viewports. They check all public routes, navigation, service filtering, FAQ interaction, enquiry validation and editing, internal links, redirects and accessibility. The test command starts a production server on port 3007 after a successful build.

## Content migration

`npm run migrate` retrieves the public WordPress pages and posts into a git-ignored `.legacy/` directory, extracts the live site content, downloads and optimizes its images, and retrieves local fonts. Run only when deliberately refreshing the content snapshot. To use a previously downloaded archive, set `LEGACY_ARCHIVE` to that directory. The normal build does not run migration or require WordPress access.

On systems where Node needs the Windows certificate store, use `$env:NODE_OPTIONS='--use-system-ca'` for installation or migration. If C: is short of space, set `npm_config_cache`, `TEMP` and `TMP` to project-local directories on D:. These are local environment workarounds, not project requirements.
## Verification notes

The production build, TypeScript and lint checks are included in this project. The production dependency audit reported no vulnerabilities. The optional content-import tool has four moderate advisories in its development-only Cheerio selector dependencies; it is not loaded by the deployed site. Generic placeholder social links from the legacy contact page have been omitted; the real Instagram profile and WhatsApp contact remain available.
