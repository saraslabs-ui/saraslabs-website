# SARASLabs Website — Clean ERP-Focused Version

This package removes Saras Poll from saraslabs.in and keeps the GenZ visual identity.

## Removed
- Saras Poll launch banner
- Saras Poll hero CTA and floating card
- Saras Poll product card
- Saras Poll roadmap entry
- Saras Poll contact link
- GitHub contact link
- Saras Poll SEO references

## Added / Updated
- ERP-focused hero
- SARAS AI research card
- SARAS AI product card
- Balanced product grid
- Business-focused contact links
- Updated roadmap numbering
- Existing CNAME preserved: saraslabs.in
- Existing ERP download link preserved

## Deploy
Replace the existing website repository files with this package, then run:

```powershell
git add .
git commit -m "chore: remove Saras Poll and refocus SARASLabs website"
git push origin main
```


## AdSense and policy pages
- Added About, Privacy Policy, Terms & Conditions and Contact pages.
- Added footer links across the site.
- The Google AdSense publisher script is included in the head of each HTML page.
- Added robots.txt and sitemap.xml.

Review all business details and legal wording before submitting the site for advertising review.


## SARASLabs Academy (Phase 1)
- Added an Academy navigation link to the main website pages.
- Added the first responsive, light-theme Academy frontend in `academy/`.
- The Academy frontend is a separate static entry point intended for `academy.saraslabs.in`.
- `academy/DEPLOYMENT.txt` contains the separate GitHub Pages and DNS deployment outline.
- The existing root `CNAME` remains `saraslabs.in`.

This phase establishes the public-facing Academy experience only. Student accounts,
course administration, protected video delivery, enrolments, payments, assessments,
live classes and progress tracking require the subsequent backend and application phases.
