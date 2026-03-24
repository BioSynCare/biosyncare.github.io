# BioSynCare Feature Tracker

Shared backlog for all agents. Keep items terse, tag the owning agent in brackets, and move bullets between sections as status changes. Link to the canonical source (handoff, roadmap, etc.) when possible.

## Done
- [Web Core] Inline script migrated from `index.html` into `src/main.js` (`docs/roadmap.md` Phase 1).
- [Web Core] Modular `src/state` folder landed (auth/activity/usage/track stores) with diagnostics surfacing engine selection (`docs/roadmap.md` Phase 1).
- [Web Core] Pluggable sensory engine registry and diagnostics widget upgrades completed (`docs/roadmap.md` Phase 1).
- [Ops] ESLint + Prettier baselines configured (2025-11-04) (`docs/roadmap.md` Phase 2).
- [Web Presets] Shared preset catalogs and runtime helpers (`src/presets/catalog.js`, `src/presets/url.js`) published (`handoffs/web-presets.md` 2025-11-06).
- [Web Presets] Firebase adapter + preset library UI for load/save to Firestore delivered (`handoffs/web-presets.md` 2025-11-07).
- [Music] Export pipeline + compact/minified JSON + WAV baselines refreshed; docs/WORKFLOW updated (`handoffs/music.md` 2025-11-06).
- [RDF/ONT] Entity detail view gains live comments/replies/reactions + safe meta IDs with Firestore streaming (`handoffs/rdf.md` 2025-11-07).
- [Web Core] Change-ringing pattern browser wired to `AudioEngine.playChangeRinging` (`index.html`, `src/main.js`).

## Next (active sprint)
- [Web Presets] Add folder picker, metadata form, and filtering for preset save/load flows (`handoffs/web-presets.md` 2025-11-07).
- [Web Core] Deliver PWA icon assets, wire safety monitor events into UI, test offline, and run compat checks on init (`handoffs/web.md` 2025-11-06 14:30).
- [Web Core] Fix Mobile Safari playback issues and ensure the “Initialize” button can stop on the second click (`docs/roadmap.md` Urgent).
- [RDF/ONT] Subscribe to `ontology_comments_meta` live, show per-entity counts, and gate delete buttons by ownership (`handoffs/rdf.md` 2025-11-07).

## Near Future (≤ 1 month)
- [Web Core] Introduce Zustand stores for auth/activity/usage and migrate UI consumers (`docs/roadmap.md` Phase 3).
- [RDF/ONT] Add color-by-type vs namespace toggle, export view button, and additional edge toggles in explorer (`handoffs/rdf.md` entries 2025-11-06).
- [Web Presets] Support deleting/renaming presets plus symmetryTrack playback hooks once audio support lands (`handoffs/web-presets.md` 2025-11-07).
- [Music] Coordinate new dataset requirements with Web before altering exporter schema (`handoffs/music.md` 2025-11-06).
- [Ops] Optional Husky + lint-staged pre-commit automation (`docs/roadmap.md` Phase 2).
- [Web Core] Expose symmetry datasets in diagnostics for visual debugging (`handoffs/web.md` 2025-11-06 18:05).

## Far Future (> 1 month)
- [Docs] Complete Mass framework, Music Python package, and audiovisualMedicine concept documentation (`docs/roadmap.md` Extra → ToDo).
- [Web Core] Add sonic output visualisation (2D/3D spectrograms, particle shapes) (`docs/roadmap.md` Extra).
- [Web Core] Integrate freakcoding controls to drive neurosensory sessions via simple commands (`docs/roadmap.md` Extra).
- [Web Core] Evaluate external UI libs (Bootstrap/Preact/React) and collapse advanced controls for simplicity (`docs/roadmap.md` Extra).
- [Ops] Formalise testing/deploy procedure and update Firebase rules when they change (`docs/roadmap.md` Extra).
- [Web Core] Record ambient soundscapes for analysis + complementary treatment suggestions (`docs/roadmap.md` Extra).
- [Web Core] Improve start button baseline audio (“panacea 1”) and collapsible track controls (`docs/roadmap.md` Extra).
