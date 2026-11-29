# V2.2 release candidate

Base b6830e1. Review the canonical routes on release/v2.2-rc. The /dev/templates/ routes retain the V2.1 studies. Motion Lab retains its own layout and type.

## Typography contract

The Figma specimens in 3064:2 map to the following CSS roles. Each class uses a matching --size-* token in src/styles/release.css. Left alignment is the default for editorial copy. Alignment belongs to the composition. The CSS scales between a small-screen floor and the Figma desktop endpoint at 1920px.

| Figma | CSS class | Typeface and weight | Desktop size / line height | Tracking |
| --- | --- | --- | --- | --- |
| Display | type-display | Big Shoulders 700 | 132 / 132 | 0 |
| H1 | type-h1 | Big Shoulders 700 | 88 / 88 | 0 |
| H2 | type-h2 | Big Shoulders 700 | 68 / 71.4 | .01em |
| H3 | type-h3 | Big Shoulders 700 | 44 / 48 | 0 |
| H4 | type-h4 | Big Shoulders 700 | 26 / 28 | 0 |
| Body Large | type-body-large | Hanken Grotesk 400 | 22 / 26.4 | 0 |
| Body | type-body | Hanken Grotesk 400 | 18 / 21.6 | 0 |
| Body Small | type-body-small | Hanken Grotesk 400 | 16 / 25.6 | 0 |
| Label | type-label | Hanken Grotesk 700 | 12 / 19.2 | .08em |
| Editorial | type-editorial | Instrument Serif italic 400 | 48 / 60 | 0 |
| Editorial Display | type-editorial-display | Instrument Serif italic 400 | 132 / 132 | 0 |
| Numerical | type-numerical | Geist Mono 600 | 88 / 88 | 0 |

The old --text-h2 alias retains its card-title function. Use type-h3 for new card titles regardless of HTML heading level. The shared shell switches the display family and font preload on canonical pages. Artwork embedded inside project compositions keeps its original treatment.

## Composition and content

Work 2837:5862 and 3054:3488 share CURATED, the introductory deck and view controls. Superbalist and BAGMEE use the featured study's 772:412 media in a 1344px split. Other records use the interactive archive study's 4:3 tiles, in three, two or one column. List and Grid show the same complete sequence. Discipline metadata stays on each card. No introductory carousel.

Figma Featured and Archive map to the existing WorkIndexCard. Home retains FeaturedProject and its media player, overlay and keyboard interactions. Home and Work share featured proportions. Title, category, description, image and href keep their existing meanings. The shared Base, Header, MobileMenu, Footer, WorkViewSwitch and CategoryNav continue to serve their existing callers.

About 2771:3486 uses the paired display hero, the original two portraits, three authored Modes of Thought and seven native disclosure rows. FAQ maps to Accordion with question and answer fields. The fourth thought slot in Figma is marked “Add a Third” and needs copy. FAQ answers are provisional. The About eyebrow uses a darker blue on grey for contrast. Section height follows content on narrow screens.

Superbalist’s modular neutral study remains available in preview at /dev/templates/superbalist/. The canonical project route retains its published artwork, film and project navigation. Magazine keeps its scroll-linked discipline navigation. Contact retains its existing provider-specific form and email fallback.

## Validation

Run npm run check, npm test, npm run build and npm run test:site. Repeat the build and output checks with VERCEL_ENV=preview. The release-browser.cjs check covers six canonical routes at 1920, 1440, 1280, 1024, 768, 390 and 320px, media controls, FAQ keyboard interaction, collection order, Grid/List, menu focus and automated accessibility checks. The existing experimental checks run separately.

## Controlled content review, 29 November

The canonical Work collection keeps its existing order, names and links. Home retains its featured sequence with Gold’s Gym omitted. Both surfaces select imagery from the three-project allowlist in template-studies.ts. Other project detail routes retain their addresses and show a pending state. The original case-study sources and V2.1 neutral study remain available for migration and comparison.

All active project artwork was rendered from the Templates section of BRAND OS x RANDOM ORDER. The card exports preserve the complete 772 × 412 media frame. Superbalist uses the same composition in Home (3070:644) and Work (3070:715). Hally’s uses the illustrated monochrome Work card (3041:1236) on both surfaces because Home has no named Hally’s card. BAGMEE uses the circular tags from Work (3070:788).

Superbalist uses the opening (2837:9436), the three panels of 2837:9445 and the S-mark studies (2871:11165, 2837:9455). Hally’s uses the illustrated opening (3007:2872), the table and menu pair (3007:2880 and 3007:2883), poster (3012:6023) and tote (3012:6024). These are responsive studies with static Figma artwork. BAGMEE detail remains queued because its frame (2771:4078) includes Sussex exploration. The preview shows its verified card artwork.
