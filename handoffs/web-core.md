<!-- Append new handoff entries below. Keep newest at the top. -->

## Handoff — Web Core Agent — 2025-11-07 15:30 local

Context
- Added a self-contained change-ringing browser in `index.html` with search, pattern stats, and quick parameter tweaks.
- Wired the UI into `AudioEngine.playChangeRinging` via a new `changeRinging` preset entry in `src/main.js`; tracks now appear in the active audio list for stop/diagnostics.
- Seeded default control state (base frequency, rows per minute, gain, accents) and surfaced summary stats/duration estimates.
- Updated `FEATURES.md` to move the change-ringing browser item to Done.

Current state
- Branch: main (not committed)
- Files changed: `index.html`, `src/main.js`, `FEATURES.md`
- Build/validation: Not run post-change (needs `npm run lint`/smoke)
- Known issues: No waveform preview yet; Safari-specific playback issue still outstanding; change-ringing panel hidden if dataset missing.

Next steps
- [ ] Add lightweight visual/audio preview (spectrogram or bell timeline) alongside the pattern metadata.
- [ ] Consider pagination or filters (by stage/family) once the catalog grows past the current 160-item render cap.
- [ ] Finish outstanding PWA polish (icons/offline messaging) and Safari init/stop fix from the roadmap.

Risks / assumptions
- Assumes `musicStructures.js` stays in sync with the exporter; panel will render “dataset not loaded” if JSON is missing.
- Sliders currently mutate shared state; if multiple browser tabs run concurrently their snapshots may diverge until a formal store is introduced.

Owner handoff
- Suggested next agent: web
