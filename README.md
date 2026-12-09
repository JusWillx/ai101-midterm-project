# VRT Garage — AI 101 Midterm App

**Live GitHub Pages site (must verify):** https://juswillx.github.io/ai101-midterm-project/  
**Source repository:** https://github.com/JusWillx/ai101-midterm-project

## Audience and purpose
VRT Garage is for car enthusiasts who want to explore different visual designs for their dream vehicles before planning modifications. This static website lets visitors preview package concepts for three sports cars without buying parts or installing software.

## At least two working features
1. **Interactive car customizer:** Select Shelby GT500, Nissan GT-R R35 or Toyota GR Supra; change the selected color (Jet Black, Racing Red, Electric Blue) and Street/Sport/Track appearance package. Each choice displays a corresponding full vehicle render, with the wheels and spoilers integrated into the image.
2. **My Garage:** Save multiple build choices in browser local storage, load them back into the customizer, remove a build, or export saved-build data as JSON. The site also provides a PNG image download and responsive navigation.

## How to use
1. Open the live site URL above after GitHub Pages has been configured and verified.
2. Choose a car in the showroom or Build Studio.
3. Choose one of three colors and one of three appearance packages; view the image and build summary.
4. Click **Save to My Garage** and open **My Garage** to load or remove a build. Use the image export button to download a preview.

## How to publish / run locally
Upload the **contents** of this folder—not the ZIP or outer folder—to the root of the public GitHub repository. `index.html`, `style.css`, `script.js`, the `assets/` folder, and these documentation files must all be at the repository root. In Settings → Pages, choose Deploy from a branch → `main` → `/ (root)`. Open the link in a private browser window after publication.

For local review, open `index.html` with VS Code Live Server. No backend, API key, paid account or Node modules are needed.

## AI tools, sources and credits
- ChatGPT (OpenAI) assisted with design, website code, debugging, documentation and realistic **AI-generated concept car images**.
- Vehicle model references: Ford Mustang Shelby GT500, Nissan GT-R R35 and Toyota GR Supra. Visuals are AI-generated concepts and are not official manufacturer imagery, authentic 3D models or guaranteed accurate modification previews.
- Website uses plain HTML, CSS and JavaScript, with browser localStorage for saved builds.
- See `AI_USE.md` and `EVIDENCE.md` for example prompts, review history and screenshots/evidence.

## Known limitations
- Street/Sport/Track are **bundled appearance packages**. Wheels, spoilers and aero cannot be swapped independently.
- Paint options switch to pre-prepared color renders, not live 3D materials or automatic editing of user-uploaded photographs.
- Lighting highlights may look white/silver; package images can have AI-generated detail differences. Prototype prices are illustrative, not actual quotations.
- Saved builds remain in the current browser's localStorage and do not sync across devices; clearing browser data removes them.
- This README contains the proposed GitHub Pages URL; **do not treat it as confirmed live until verified after deployment.**

## Required submission files
`index.html`, `style.css`, `script.js`, `assets/`, `README.md`, `TEST_LOG.md`, `AI_USE.md`, `EVIDENCE.md`, `evidence/` (screenshots to add), plus optional background documentation.

## Prior development history
Earlier versions of VRT Garage had a three-car showroom and Shelby gallery. [Issue #1](https://github.com/JusWillx/ai101-midterm-project/issues/1) and [merged PR #2](https://github.com/JusWillx/ai101-midterm-project/pull/2) record a meaningful navigation fix. The newer version extends the site to nine appearance packages and three paint colors.
