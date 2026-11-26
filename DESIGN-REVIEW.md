# CivicBridge design refresh

## Source audit
The original homepage used a generic equal-column card hero and repeated rounded panels. Navigation switched to desktop at 768px despite the number of links and authenticated controls. Several form labels were not associated with their inputs; the photo input was hidden from keyboard users. The home loading and error state shared plain text without retry. The map density toggle did not expose its pressed state. The dashboard sidebar did not indicate the current page.

## Changes
Editorial split hero, integrated live metrics, report cards, map and transparency discovery links; shared canvas, typography, spacing, focus and interaction styles; responsive navigation and mobile layouts; active dashboard navigation; labelled form controls; skip link; route scroll reset; home retry; lazy report images; map toggle semantics and status legend. Existing backend, complaint records, photos, API routes and role restrictions are unchanged. No new dependencies.

## Verification
Global TypeScript 5.8.3 checked the application source successfully against the original installed dependency types. Backend JavaScript syntax checks passed. The locked TypeScript 7 and Vite 8 build could not run in this Linux environment because the original dependency tree lacks Linux native binaries and package installation timed out. Browser end-to-end and WCAG conformance have not been verified. Run npm ci and npm run build in frontend on your machine before deployment. Map tiles require internet. Existing demo data is illustrative.
