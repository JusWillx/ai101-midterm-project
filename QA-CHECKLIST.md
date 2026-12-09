# Final VRT Garage QA Checklist

The images in `assets/` were generated from nine correctly identified base renders: three Shelby GT500s, three Nissan GT-R R35s and three Toyota GR Supras. Black and blue were derived from each package's red base to preserve its exact geometry.

Checked in the local build:

- [x] All 27 expected model/color/package files exist and decode successfully.
- [x] The vehicle names agree with the base render for each of the nine package groups.
- [x] The three colors for any individual package share the same render dimensions and geometry.
- [x] JavaScript passes syntax validation.

Browser interaction checks: record actual browser results in this section after running with Live Server. Do not claim PASS until actually tested.

- [x] Shelby color/package state updates (Chromium DOM test)
- [x] GT-R color/package state updates (Chromium DOM test)
- [x] Supra color/package state updates (Chromium DOM test)
- [x] Switching color preserves package and vehicle in state/DOM (Chromium DOM test)
- [ ] Save, load and remove from My Garage
- [ ] Download image and export saved build JSON
- [ ] Mobile layout

Known limitations: these are generated 2D concepts; some lighting/reflection highlights may be white or silver and slight AI-rendered inconsistencies can occur across the three different packages. Independent rim/spoiler swapping and real 3D rotation are not supported.

Browser limitation: Chromium loaded the page markup and code through a browser DOM test, but this environment blocked direct file/localhost page navigation, so **visual image-loading and complete click-through behavior still need verification in Live Server on your computer**. The screenshot audit grid allows inspection of all 27 assets without launching the site.
