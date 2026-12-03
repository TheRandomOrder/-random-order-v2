# Legacy portfolio migration — 12 November 2026

Local implementation branch: migration/legacy-portfolio-2026-11-12. Preservation checkpoint e1ce577 remains intact. Existing homepage edits were carried forward, not overwritten. No push or deployment.

## Migration matrix

| Legacy URL | Project | Images | V2 record | Template | Status | Blockers |
|---|---|---:|---|---|---|---|
| https://therandomorder.com/work/hallys | Hally's | 29 | hallys | gallery | Existing V2: preserve and reconcile separately | Existing custom composition: source narrative and media reconciliation still required |
| https://therandomorder.com/work/sussex | Sussex | 13 | sussex | narrative | Migration draft | Desktop/mobile visual review and release approval required |
| https://therandomorder.com/work/earnt | Earnt | 15 | earnt | narrative | Existing V2: preserve and reconcile separately | Existing custom composition: source narrative and media reconciliation still required |
| https://therandomorder.com/work/tfb | The Fat Badger | 22 | tfb | narrative | Migration draft | Desktop/mobile visual review and release approval required |
| https://therandomorder.com/work/wright | Wright Architects | 7 | wright | narrative | Migration draft | Desktop/mobile visual review and release approval required |
| https://therandomorder.com/work/ham | Hām | 11 | ham | narrative | Migration draft | Desktop/mobile visual review and release approval required |
| https://therandomorder.com/work/scottusa | Scott USA | 5 | scottusa | narrative | Migration draft | Desktop/mobile visual review and release approval required |
| https://therandomorder.com/work/gadventures | G Adventures | 28 | gadventures | narrative | Migration draft | Desktop/mobile visual review and release approval required |
| https://therandomorder.com/work/adidas | Adidas × I Art Joburg | 6 | adidas | gallery | Existing V2: preserve and reconcile separately | Existing custom composition: source narrative and media reconciliation still required |
| https://therandomorder.com/work/brandmarks | Selected Brandmarks | 11 | brandmarks | gallery | Migration draft | Desktop/mobile visual review and release approval required |
| https://therandomorder.com/work/random-projects | Random Projects . | 1 | random-projects | gallery | Migration draft | Desktop/mobile visual review and release approval required |

## Evidence and boundaries

Captured public HTML, exact text sequence, source asset URLs, metadata and original related links are retained in source/ and inventory.json. Original assets are retained under originals/. 98 optimized image records and responsive derivatives were imported. Eight local routes were added/enabled; seven new records plus Sussex's existing record. Existing Hally’s, EARNT and Adidas custom compositions were preserved; reconciliation is pending rather than overwriting their approved work. The Logos wall remains intact; the additional Brandmarks route preserves its separate editorial narrative.

Source GitHub repository access has not been verified; public pages and local saved source supplied the evidence. Public availability is not a new release approval. Migrated records remain ready/noindex. Existing client metadata and quotes are retained without changing historical authorship. The importer maps gallery order to shared V2 layouts; it does not claim pixel parity or recreate all legacy animations. Animated GIFs currently use static first-frame previews; originals remain available for an accessible motion implementation. Inline interactive/SVG-only artwork needs comparison with source before release.

## URL preservation

All 11 live Work destinations have corresponding slash-terminated V2 routes. Eight migrated paths keep the original slug. Existing Hally’s, EARNT and Adidas paths remain unchanged. No hosting changes were made. At cutover, verify host handling of extensionless /work/slug URLs and explicitly map any historical .html aliases to /work/slug/ with permanent redirects. Existing links and generated assets pass the built-site checks; external source links and form delivery are outside those tests.

## Validation

Astro check: no errors, 10 existing hints. Existing content/media tests and built-site tests passed; 31 static pages built. Full desktop/mobile visual, keyboard and reduced-motion review remains outstanding. Do not treat these drafts as production-ready.

Browser review: all eight migrated routes rendered with expected titles and image counts. Actual available viewports measured 354px and 1309px despite requested 390/1440 overrides; no horizontal text overflow was detected. Exact six-width certification, full image-load/visual comparison and keyboard/reduced-motion review remain pending.

## Subsequent layout and QA correction

See [QUALITY-REVIEW.md](QUALITY-REVIEW.md). All 11 original Work destinations now use preserved source-body layouts. 148 original body images plus EARNT’s two films and posters are available locally. Existing custom scene files remain preserved. The earlier eight-page/generic-gallery descriptions above describe the first import and are superseded by this correction. Specialty fonts, GIF motion and the homepage SSUPERLATIVE asset remain review gaps.

## V2.5 reconciliation — 3 December 2026

The [live V1 Work index](https://therandomorder.com/work) lists 11 projects, all of which map to existing V2.5 IDs. The V1 local checkout at `9ff8e88` uses a different index composition but the same 11 project IDs. It also contains a standalone BAGMEE page outside the Work index. The [Master Content register](https://docs.google.com/document/d/1T0r1fHfjheTS4_Cy4E6grp_2bpA6JjrMp8gqCraSe4U/edit) tracks 29 records.

| Register and V2.5 comparison | Count | Status |
|---|---:|---|
| V2.5 project records with enabled routes | 25 | 18 cards in the main Work collection. Route, collection and indexing settings retain their existing values. |
| Registered projects with V2.5 records | 22 | Includes all 11 V1 Work projects. |
| Template A case-study bodies | 7 | Hally’s, BAGMEE, Adidas, Superbalist, KYP Amsterdam, Publicis Machine and MUSO London. |
| Other V2.5 detail routes | 18 | Metadata/header only in the active renderer. Legacy source files and media may exist independently. |
| Registered project represented only by a cover/study tile | 1 | RO-P024 Radar. |
| Registered projects absent from V2.5 project records and standalone cover records | 6 | RO-P016 SCOUT, RO-P017 Creative Systems, RO-P019 Melfinkhyl, RO-P025 Ascending AI, RO-P028 Old Mutual and RO-P029 Dexterity Analogue. No matching V1 Work cover was found for these. |
| V2.5 records outside the 29-record register | 3 | The Shed, Orchard on Long and Flora&Co. Keep their references and confirm register ownership separately. |

`bagme`, BAGME and BAGMEE refer to RO-P022. `cozy` and `cozy-heaven` refer to RO-P020. Brandmarks and Selected Brandmarks refer to RO-P010. The V1 Adidas title and V2.5 slug both map to RO-P009. Hally’s Tangle is a separate artwork slot for Hally’s, and the Lenticular study and Hotel Atelier cover use the same source image. These references do not require additional project records. No duplicate V2.5 slugs were found.

The header-only destinations are Gold’s Gym, The Shed, Orchard on Long, EARNT, Cozy Heaven, Sussex, Sneaker LAB × BSTN, SSUPERLATIVE, Hotel Atelier, The Fat Badger, Wright Architects, Hām, Scott USA, G Adventures, Brandmarks, Random Projects, Metalab and Flora&Co.

### V1 cover intake for Figma Content Lab

Source paths are relative to the V1 checkout. The six mapped files in `public/media/covers/v1/` are byte-identical to the listed sources. Use those originals for Content Lab. Motion, stills and candidates stay separate.

| V2.5 ID | V1 Work still | V2.5 intake |
|---|---|---|
| hallys | `images/work/hallys/photo-1.jpg` | V1 reference only. The approved V2.5 still, motion and mark remain assigned. V1 street loop and poster are `images/work/hallys/street-loop.mp4` and `street-loop-poster.jpg` in the same folder. |
| sussex | `images/work/sussex/exterior.jpg` | V1 reference only. The current V2.5 cover remains assigned. |
| earnt | `images/work/earnt/website.jpg` | V1 reference only. V2.5 already has byte-identical copies of V1’s `billboard-loop.mp4` and `billboard-poster.jpg` in `public/assets/legacy/earnt/`. The current V2.5 cover remains assigned. |
| tfb | `images/selected/tfb.jpg` | Mapped as `tfb.jpg`. |
| wright | `images/selected/wright.png` | Mapped as `wright.png`. |
| ham | `images/selected/ham.jpg` | Mapped as `ham.jpg`. |
| scottusa | `images/selected/scottusa.jpg` | Staged as `originals/scottusa/v1-selected-cover.jpg` for optional hover artwork. The existing snowboarding motion stays assigned. The matching approved standalone still remains missing. V1’s goggles film and poster are a separate treatment. |
| gadventures | `images/selected/gadventures.jpg` | Mapped as `gadventures.jpg`. |
| adidas | `images/selected/adidas.jpg` | V1 reference only. The approved I Art Joburg cover remains assigned. |
| brandmarks | `images/selected/logoprocess.jpg` | Mapped as `brandmarks.jpg`. |
| random-projects | `images/selected/random-projects.jpg` | Mapped as `random-projects.jpg`. |

### Release gates

- Cozy Heaven already appears in local V2.5 Work. Master Content marks it confidential and requires publication permission. Ascending AI also requires permission and verified original content. No new listings or publication flags were added.
- Superbalist S02–S27 still await artwork and verification. BAGMEE still has provisional narrative and artwork, a fictional test quote and unverified client attribution. Master Content also records outstanding Hally’s editorial approval and an unconfirmed opening-pair update.
- MUSO has a local Template A implementation with the approved Direction 03 sequence. The current Master Content retains an older draft marker alongside the newer Production approval. Publicis Machine has a Template A implementation while its Master Content status still describes an earlier draft. Reconcile release status before publishing.
- The seven FAQ answers are still explicitly provisional. Translations preserve that status and have not been through native-language or editorial approval. Experimental Lab and legacy reference scenes remain English-only.

### Localisation validation

The existing dictionary now has 575 entries, each with all nine secondary locales. The audit covered the public templates, active project copy, controls, metadata and accessible text. Local browser checks exercised Work at 390px in all ten locales, FAQ interaction in German, Chinese, Japanese and Arabic, and the French-to-Arabic Work flow through MUSO and back, including saved category and language. The production build, type check, 31 source tests and 12 site tests passed. This checkpoint remains local.
