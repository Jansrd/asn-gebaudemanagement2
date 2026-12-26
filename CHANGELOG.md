# Changelog

User-visible changes to asn-ulm.de and why they were made. Newest first.

## Unreleased

### Changed
- The site is now built with Vite 8 instead of Create React App, which is no longer maintained.
  Pages and URLs are unchanged. Very old browsers (Safari before 16.4, Chrome before 111) are no
  longer targeted.
- The page language is now German (`lang="de"`) and search engines get a real description
  instead of the "created using create-react-app" placeholder. The installed-app name is now
  "ASN Gebäudemanagement".
- Footer service links: the scroll-to-top now happens when the link itself is clicked. Clicking the
  empty space beside a link no longer scrolls up. (Accessibility lint fix.)
