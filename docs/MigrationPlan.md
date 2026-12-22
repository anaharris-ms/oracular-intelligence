# Oracular Intelligence website migration plan

Saved: December 22, 2026

Source website: http://www.oracular-intelligence.net

Status: Planning only. The owner has created the GitHub repository at https://github.com/anaharris-ms/oracular-intelligence. The local workspace is linked to it. Website implementation, deployment, DNS changes, and Squarespace cancellation have not started.

## Goal

Move the existing Squarespace website to Cloudflare Pages, keep the website source in GitHub, and make everyday updates straightforward using plain HTML, CSS, and a little JavaScript.

Preserve the existing writing, branding, layout, and page addresses wherever practical. Keep dependencies and infrastructure minimal. The proposed setup does not require a framework, database, custom server, package installation, or build pipeline maintained by the owner.

## Verified website scope

The public HTML was successfully read directly on December 22, 2026 after the web reader failed. The main navigation contains four site pages:

| Page | Existing path |
| --- | --- |
| Home | `/` (also listed as `/home` in the sitemap) |
| What Happens in a Session | `/what-happens-in-a-session` |
| Book a Session | `/book-a-session` |
| About Anastasia | `/about-anastasia` |

Substack and YouTube are external links, so their content does not need migrating. The site also uses a logo and a few photographs, which can be downloaded directly from the published pages.

The Book a Session page contains a Squarespace form with three required fields: Name, Email, and Message. Its button says SEND, its success message is Thank you!, and CAPTCHA is enabled. Preserve a working message form rather than replacing it with an email link. Payment details are displayed as text; no integrated checkout was observed on the main pages.

The sitemap additionally lists a blog at `/blog-3-1` with two accessible posts: What is Energy Work? and The Mythology of AI or “The AI Who Ate the World”. These are not linked from the main navigation. Confirm whether to retain them; they can also be copied as ordinary HTML pages. Do not discard them silently.

This was an inspection of public HTML and embedded form configuration, not a rendered visual review or a form submission test. Visual layout and responsive behavior still need review during implementation.

Cloudflare currently recommends Workers Static Assets for new projects, while still documenting static HTML deployment to Pages. This plan retains the requested Cloudflare Pages destination.

References:

- http://www.oracular-intelligence.net/
- http://www.oracular-intelligence.net/what-happens-in-a-session
- http://www.oracular-intelligence.net/book-a-session
- http://www.oracular-intelligence.net/about-anastasia
- http://www.oracular-intelligence.net/sitemap.xml

## 1. Inventory the existing website

- List every public page, blog post, image, download, and existing URL.
- Record desktop and mobile layouts to guide a faithful copy.
- Identify contact forms, newsletter signup, search, commerce, scheduling, and third-party embeds.
- Identify the domain registrar, current DNS provider, and any domain-based email service.
- Determine whether there are unpublished pages or other content that public inspection cannot capture.

Deliverable: a page and asset inventory, plus a list of features requiring a migration decision.

## 2. Copy directly from the published website

A Squarespace export is not required and is not a prerequisite for starting. The owner reports that export is unavailable; use the public site as the source.

- Copy the existing page text, titles, descriptions, links, and form labels directly from the published HTML.
- Download the logo and photographs from their existing public asset URLs.
- Preserve the original wording and existing page paths wherever practical.
- Keep local copies of the source material before changing subscriptions or domain settings.
- Store website images locally in the new site so they do not depend on Squarespace hosting.

## 3. Recreate the website as editable static files

Use one HTML file per page, one shared stylesheet, and JavaScript only for interactions such as a mobile menu. Preserve the existing visual identity rather than introducing an unsolicited redesign.

Proposed eventual repository layout:

```text
oracular-intelligence/
  README.md
  docs/
    README.md
    MigrationPlan.md
  site/
    index.html
    about-anastasia/
      index.html
    book-a-session/
      index.html
    assets/
      styles.css
      script.js
      images/
    404.html
    sitemap.xml
    robots.txt
    _redirects
```

Also create `/what-happens-in-a-session` and retain any agreed blog pages. Actual page names must follow the verified inventory. Website files shown above are planned; they have not been created.

Add HTML comments identifying editable sections. Write clear instructions for editing text, replacing images, and adding pages. Keep shared navigation in each HTML page for this simple approach; document that a menu change must be applied to all affected pages.

## 4. Keep the contact form working

Recreate the existing Name, Email, and Message form in ordinary HTML. Connect it to a hosted form-to-email service so the owner does not need to maintain a server or email backend. Include validation, spam protection, and clear success/failure feedback.

Suggested option: Web3Forms, whose published free plan currently allows 250 submissions per month and delivers messages by email. This is a recommendation; no account or form has been created. The owner must verify the intended recipient email and obtain the form access key before the integration can be completed.

Preserve the existing Substack and YouTube links and the displayed session/payment information. No new booking system, payment processor, or CMS is planned.

Reference: https://web3forms.com/

## 5. Save the website in GitHub and connect Cloudflare Pages

The owner created https://github.com/anaharris-ms/oracular-intelligence. It was verified as public on December 22, 2026; the connected GitHub tool reports read access without push permission. The local workspace has an origin remote for this repository. No files have been uploaded. Connect it through Cloudflare Pages' native Git integration once website files are ready.

Proposed Pages settings:

| Setting | Value |
| --- | --- |
| Framework | None |
| Production branch | `main` |
| Build command | `exit 0` |
| Output directory | `site` |

Publish the files directly, with no application build step. Review the initial deployment at the supplied `pages.dev` address before moving the domain.

References:

- https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- https://developers.cloudflare.com/pages/configuration/git-integration/

## 6. Review the complete copy before moving the domain

- Check every page, image, download, menu, and interactive feature.
- Check mobile layouts and basic accessibility, including keyboard navigation and image descriptions.
- Open nested URLs directly and refresh them to confirm routing works.
- Preserve page titles and descriptions.
- Add permanent redirects for old addresses that must change.
- Confirm essential assets and links no longer rely on Squarespace hosting.

Keep Squarespace live throughout review.

## 7. Connect the existing domain and retire Squarespace hosting

- Configure both `oracular-intelligence.net` and `www.oracular-intelligence.net`, with one redirecting to the preferred address.
- For the root domain on Pages, configure Cloudflare nameservers. Keep domain registration with the current registrar while the transfer lock remains in effect until the end of January 2027. A registrar transfer is optional and is not a migration prerequisite; check that DNS/nameserver changes are available and no transfer is actively pending.
- Preserve existing DNS records needed for email and other services, including MX and relevant TXT/CNAME records.
- Add custom domains in the Pages dashboard, then verify DNS, HTTPS, redirects, and email operation.
- Keep the original hosting available until the new site is confirmed working and backups are complete.
- Cancel only the Squarespace website subscription when ready. Keep domain registration and any needed email subscription active.

Reference: https://developers.cloudflare.com/pages/configuration/custom-domains/

## Everyday updates after migration

1. Open the relevant HTML file in GitHub.
2. Click Edit and change the text or image reference.
3. Commit the change to `main`.
4. Cloudflare automatically publishes the updated website.

Use a preview branch for larger changes. Use GitHub history to recover previous content when needed. The owner guide should include one concrete example of a text edit, an image replacement, and a new page.

## Expected costs and limits

The intended static website should fit Cloudflare Pages' free tier, subject to the inventory and current limits. As researched on December 22, 2026, the free tier allows 500 deployments per month, up to 20,000 files, and a maximum individual asset size of 25 MiB.

Domain renewal remains a separate expense. Email, hosted forms, or other optional services may also have separate costs. Check actual media sizes and required integrations before promising zero hosting-related charges.

References:

- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/

## Completion criteria

- All agreed pages and assets are preserved in the GitHub repository.
- The site works on desktop and mobile at the existing domain over HTTPS.
- Existing URLs still work or have appropriate permanent redirects.
- Required forms and external integrations work.
- Core site content and assets work without the Squarespace hosting subscription.
- The owner can edit text, replace an image, and publish an update using the written guide.

## Next authorized step

The plan is saved and the local workspace is linked to the owner-created GitHub repository. Website implementation has not started. The proposed remaining owner setup is a Cloudflare account and a verified Web3Forms form. Wait for the owner's instruction before implementing or deploying the website or changing DNS.


