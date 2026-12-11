# AGENTS.md: outdoor gear rental website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for an outdoor kit hire shop that rents tents, packs and boots by the night. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - `opening-drift`: see `styles/scenes/opening-drift.css`
  - `kit-index`: `.kit-cards` `.kit-card__title` `.kit-grid` `data-index-label`
  - `packs-deal`: `.packs-grid` `.pack`
  - `care-track`: `.care-pin` `.care-track` `.care-panel` `.care-tick`
  - `trips-zoom`: `.trips-stage` `.trips-grid` `.trips-cell--centre`
- `style={{ '--len': '7' }}` = characters in that display line, spaces included: `Kitfell` is 7.
- The pack prices are data values: the data lists in `components/ui/PacksSection.tsx` hold the price for 2 nights, 3 nights and a week, and the nights switch shows the one chosen. Change the three prices of a pack together.
- The trips grid is built for exactly nine cells (six photos and three quotes) and its centre cell is marked `trips-cell--centre`; the trips zoom scales about that cell.
- The kit index is built from each kit card's title and id and from the section's `data-index-label`; keep the id on each card (`kit-tents`, `kit-sleep` and so on) when you rename or add cards.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ecf1f5 (page ground and the opening screen), `--color-2` #06132e (text, the packs band, the footer and the full-screen menu), `--color-3` #2b3bff (the only accent: button fills on hover, kit prices, the shelf index marker, focus outlines), `--color-4` #b4ddf8 (care section), `--color-5` #ffffff (kit cards, surfaces, text on navy), `--color-6` #4c5a70 (descriptions, table headings, detail labels), `--color-7` #a7b4ca (small text on navy), `--color-8` #ddebf6 (round buttons, badges, photo backing, link underlines). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Where the behaviour lives
- `components/ui/Nav.tsx`: the top bar, hides on scroll down, the phone menu (open, close, Escape, link click).
- `components/ui/PacksSection.tsx`: the packs section with the nights switch and the prices.
- `components/ui/FootForm.tsx`: the route notes form.
- `components/ui/PausingSection.tsx`: pauses the opening animation off screen.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, map, form, social): real value in, attribute out; no value, remove it.
- "Book kit" button in the nav, "Reserve kit" button in the kit room, and the round arrow on each kit card and ready pack: now `#visit`; the owner's online booking or enquiry page, or keep `#visit`.
- "How hire works" button in the opening: now `#how`; keep as is.
- "Book by email" button in the visit card: now `mailto:` with a placeholder address and the subject "Kit booking"; the owner's booking email or booking system link.
- "Get directions" link in the visit card: now a Google Maps search for the town; a map link to the shop.
- Phone link in the visit card: now `tel:` with a placeholder number.
- "Instagram" and "Strava club" links in the footer: now the networks' home pages; the owner's profiles, or remove them.
- "Hire terms" and "Privacy" links in the footer: now `#faq` and `#visit`; the owner's pages.
- The route notes form (`components/ui/FootForm.tsx`, field `email`) sends nothing: it only shows a thank-you line. Post `new FormData(form)` to the owner's newsletter service in the submit handler, or delete the form.
- The name Kitfell (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (29, Unsplash: opening 1, kit 6, packs 4, fitting 3, care 6, routes 1, trips 6, faq 1, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Kit room: six shelves of about four hundred pieces and nightly prices (Tents from £12, Sleep from £6, Packs from £5, Cook from £4, Boots from £8, Shells from £7).
- Ready packs: four packs with contents and prices for 2 nights, 3 nights and a week: £64/£82/£140, £48/£60/£98, £96/£124/£210, £36/£46/£80.
- Hire terms: nothing charged until collection, a card held and released on return, normal wear free, damage charged beyond a simple repair and never more than the item is worth, extensions at the nightly rate, delivery to campsites and huts within twenty miles for £15 each way, booking needed for weekends from May to September.
- Fitting: a free twenty-minute fitting, boots tried on a slope, packs loaded to weight, shells tried over layers.
- Care process: six checks including forty-eight hours in a drying loft, a hosed tent, stoves lit and seals replaced each season, a card with the date and initials on each piece.
- Support: a phone number answered until nine at night, a route card with every hire, an after-hours returns locker.
- Routes: four real-sounding Lake District routes with distance, ascent, time and grade; check against the owner's area.
- Trips: three customer quotes with first names and the pack or route used.
- Shop: the building and road, opening every day 8:00 to 18:00 with the returns locker open all night, phone and email.
- Company: "Kitfell Kit Hire Ltd", a registration number (zeros now), "Hire since 2011, at the foot of Loughrigg".
- Newsletter: route notes once a month, the next sent on the first Friday of the month.

## Known limits
- Without JavaScript the menu button cannot open the overlay at 900 px and below, the pack prices do not follow the nights switch, the kit index is not built, and the sign-up form sends nothing; the FAQ still opens.
- Without scroll-driven animation support (Firefox today) the page shows its finished layout: the opening window and lift still play on load, but the photo does not drift, the kit index is not built, the care checks and the trips form plain grids and nothing pins. With reduced motion on, nothing plays on load either; the nav bar still hides on scroll and hover transitions still run.
- The care track pins its section at every width and the trips zoom pins its section on screens wider than 760 px, so the page is long to scroll; the trips grid is a fixed 3 by 3.
- The fitting section swaps exactly three photos for three stories through CSS `:nth-of-type` rules; a fourth story needs a fourth rule in `styles/scenes/fitting-swap.css`.
- The opening styles still hold rules for a removed first screen (`op-word`, `op-screen--1`, `op-card`) that no markup uses; they do nothing and can be deleted.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #ecf1f5, `primary` or `on-surface` #06132e, `tertiary` #2b3bff, `care-blue` #b4ddf8, `surface` #ffffff, `secondary` #4c5a70, `caption-on-dark` #a7b4ca, `ice` #ddebf6. Fonts: `font-national-park`, `font-golos-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Kit.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn` (inside: `.m-btn__label`, `.m-btn__disc`);
  - text links: `.m-link`, `.m-link-3`, `.m-link-2`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
