# FADP Architecture — launch candidate

This master supersedes the contact master and all earlier website packages. It is a static HTML/CSS/JS site for Fa Design Partners Limited, trading as FADP Architecture. Keep the directory structure intact.

## Scope
- Original FADP blue, logo, Manrope fonts, homepage layout and six local films retained.
- Existing project pages and portfolio composition preserved; shared navigation and metadata aligned only.
- Principal Designer offering withdrawn. The old service URL redirects to Technical Design & Delivery; specialist services are framed as architectural coordination and separately appointed specialist responsibilities.
- Six disciplines accessed directly through Services, no standalone services listing. Contact is a plain navigation link. No named directors or director-led messaging.
- Concise practice, development, location, insights, partnership, fee and project information pages. Public introducer brochure withdrawn.
- Direct email and telephone are the primary enquiry routes. The optional residential proposal questionnaire opens an email draft; it is not a web submission service. Attach documents directly in the email client.
- Films play silently in view, repeat, and respect reduced-motion and data-saving preferences. A single footer motion setting is available on film pages, with a keyboard-accessible shortcut. No playback buttons over the films.
- GitHub Actions stages public files only; this README and other internal material are excluded. All six MP4s are bundled.

## Deploy
Use GitHub Pages with Settings > Pages > Source: GitHub Actions. The included workflow deploys the public website on pushes to main. Keep CNAME for the production custom domain; remove it for the separate TEST repository. Do not force-push to production without confirming the remote and backing up the current version.

## Validation and publication checklist
Static local HTML links and fragments were checked; JavaScript syntax and ZIP integrity checked. Existing project core markup and all MP4 binaries were compared to the preceding master. Local browser navigation was blocked by the environment; run a real desktop and mobile acceptance test on TEST before production, including services dropdown, links, keyboard navigation, motion preference, all films and the email / quote flow. Confirm legal terms and privacy notice against actual arrangements, specialist scope and qualifications, company details, and permissions for photography and stock footage. No backend or direct form submission endpoint has been configured. This package is not a certification of legal, accessibility or hosting compliance. No live deployment has been performed.
