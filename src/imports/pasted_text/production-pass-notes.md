FINAL FRONTEND PRODUCTION PASS — VERIFY, POLISH, FIX

The frontend implementation has already been completed.
Do NOT add another large feature batch.
Do NOT rebuild the application.
Do NOT modify the backend, Firebase, Firestore, Storage, authentication,
RBAC, CMS, API contracts, or server architecture.

Your job now is to make the EXISTING frontend production-quality.

==================================================
1. ROUTE COMPLETENESS
==================================================

Inspect the actual router/App.tsx.

Verify every intended public route is registered and has a real UI.

Do not leave:
- placeholder pages
- "coming soon" pages where functionality already exists
- duplicate routes
- dead-end routes

If an intended route is missing, implement only that missing frontend route.

==================================================
2. VISUAL CONSISTENCY
==================================================

Verify the entire frontend uses one consistent visual language:

Deep Crimson
Royal Maroon
Metallic Gold
Warm Cream
Subtle Saffron

ROYAL DEVOTIONAL DIGITAL

Verify consistency of:
- typography
- spacing
- border radius
- shadows
- buttons
- cards
- status badges
- section headers
- dialogs
- footer
- navigation
- Golden Divine Arc

Remove accidental one-off styles.

==================================================
3. HOMEPAGE POLISH
==================================================

Verify the homepage hierarchy:

Hero
→ Today
→ Next Event
→ Announcement
→ Festival Journey
→ Darshan
→ Live
→ Events
→ Media
→ Murti
→ Initiatives
→ Navratri
→ Archive
→ Social
→ Donation
→ Contact
→ Footer

Fix:
- excessive whitespace
- weak CTAs
- awkward section transitions
- repetitive cards
- visual dead zones
- inconsistent spacing

Do not invent content to fill empty spaces.

==================================================
4. REAL FRONTEND STATES
==================================================

Verify major components have appropriate states:

Loading
Empty
Pending
Unavailable
Offline
Error
Success
Live
Upcoming
Today
Completed
Draft
Review
Published
Archived
Permission denied

Do not use the same generic placeholder everywhere.

==================================================
5. NAVIGATION
==================================================

Verify:

Desktop navigation
Mobile navigation
Search
Breadcrumbs
Contextual back navigation
Floating actions
Footer navigation

Fix:
- active-state problems
- mobile overflow
- overlapping buttons
- inaccessible controls
- broken links

==================================================
6. SMART CONTEXTUAL ACTIONS
==================================================

Use only relevant actions on each page.

Event:
Save + Share + Calendar + Print

Gallery:
Share + Fullscreen + Download

Contact:
Call + Maps + Copy

Donation:
QR + Share

Live:
YouTube + Darshan

Do not show irrelevant actions.

==================================================
7. EVENT EXPERIENCE
==================================================

Verify:

events listing
calendar/list filtering
event detail
save
share
calendar
print
related content

Related sections should appear only when actual related content exists.

==================================================
8. DARSHAN + LIVE
==================================================

Verify:

Darshan
Darshan Experience
Live

States:

OFFLINE
UPCOMING
LIVE

Offline must look intentional and devotional.

Never display fake live IDs, timings, or stream data.

==================================================
9. GALLERY + MEDIA
==================================================

Verify:

masonry layout
album detail
lightbox
fullscreen
keyboard
mobile swipe
share
download
loading
failed image
empty gallery
slow-network behavior

Do not fabricate thumbnails.

==================================================
10. ARCHIVE + STORY
==================================================

Verify:

Archive
Year Archive
Year Comparison
Story Mode
Memory
Memory Wall
Recap

Make sure navigation between year → events → media → updates works.

Do not invent historical records.

==================================================
11. NAVRATRI / MURTI / DECORATION
==================================================

Verify visual polish for:

Navratri
Murti Nirman
First Look
Decoration

Missing official information must use elegant pending states.

==================================================
12. TRUST + OFFICIAL PAGES
==================================================

Verify:

Official
Committee
Contact
Press
Privacy
Terms
Accessibility
Safety
Official Links

Do not invent:
committee names
emergency numbers
social URLs
legal claims
official verification badges

==================================================
13. DONATION SAFETY
==================================================

Inspect the donation UI carefully.

Do NOT present unverified:
- UPI ID
- bank account
- QR code
- payment instructions

as official.

If official payment data is missing:
show a clear pending/official-information state.

==================================================
14. PERFORMANCE
==================================================

Optimize the frontend for real devices.

Prefer:
- lazy loading
- responsive image sizing
- CSS transforms
- opacity animation
- deferred media
- minimal JavaScript animation

Avoid:
- unnecessary re-renders
- heavy continuous animation
- excessive blur
- huge unoptimized assets

==================================================
15. MOTION
==================================================

Verify motion hierarchy:

Micro:
150–220ms

Cards:
220–320ms

Sections:
450–700ms

Hero:
800–1400ms

Ambient:
6–18s

Use:
fade
mask reveal
clip-path
subtle parallax
depth
image zoom
gold glow

Support prefers-reduced-motion.

==================================================
16. RESPONSIVE QA
==================================================

Verify:

320
360
375
390
414
480
768
1024
1280
1440
1920

Fix:
- horizontal overflow
- text clipping
- card collisions
- navbar overlap
- footer issues
- floating action collisions
- oversized headings
- unusable touch targets

Mobile must be an intentional composition, not a scaled desktop.

==================================================
17. ACCESSIBILITY
==================================================

Verify:

semantic headings
ARIA
keyboard navigation
focus-visible
ESC handling
dialog accessibility
contrast
touch targets
alt text
reduced motion

==================================================
18. ERROR RECOVERY
==================================================

Create polished recovery states for:

404
403
maintenance
network error
media error
external-link failure
server failure
session expiration

Always provide useful recovery navigation.

==================================================
19. DATA INTEGRITY
==================================================

Never invent or modify official data.

Do not fabricate:
- dates
- timings
- routes
- history
- awards
- people
- payment details
- social links
- live IDs
- videos
- emergency information
- Navratri records
- initiatives

Preserve existing real content.

==================================================
20. BACKEND SAFETY
==================================================

DO NOT MODIFY:

- Firebase
- Firestore
- Storage
- authentication
- RBAC
- CMS
- API contracts
- server routes
- database models

Only consume the existing APIs/data services.

==================================================
21. CODE QUALITY
==================================================

Refactor obvious frontend duplication where safe.

Prefer reusable:
- components
- design tokens
- utilities
- hooks

Do not perform giant rewrites.

Do not create another audit report.

==================================================
22. FINAL VERIFICATION
==================================================

Run the project's actual:

typecheck
lint
tests
build

Fix every frontend error found.

Then verify:
- homepage
- major public routes
- mobile navigation
- animations
- event flow
- gallery
- Darshan
- Live
- Archive
- Story
- Navratri
- empty states
- error states
- API data rendering
- fallback behavior

==================================================
23. FINAL RESPONSE
==================================================

Report only:

1. Routes verified
2. Frontend fixes made
3. Responsive issues fixed
4. Accessibility issues fixed
5. Performance improvements
6. Test/build results
7. Any genuine remaining blocker

Do NOT add new features.

START NOW.