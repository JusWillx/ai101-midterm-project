# VRT Garage — Final Color-Corrected Release

This folder contains the complete VRT Garage demo: homepage, three-car showroom, build studio, My Garage, FAQ, JavaScript, CSS, and 27 local car images.

## Models and customization

- **Ford Mustang Shelby GT500** — Street, Sport, Track
- **Nissan GT-R R35** — Street, Sport, Track
- **Toyota GR Supra** — Street, Sport, Track
- Each package includes **Jet Black, Racing Red, and Electric Blue** options.

Each package is a complete original concept car render with its wheels, spoiler and aero already integrated. Its three color options are derived from **that same render**, so clicking a new color does not change the car model, wheel style, spoiler, angle, or background.

## Launch

1. Extract the ZIP completely.
2. Open this folder in Visual Studio Code.
3. Right-click `index.html` and use **Open with Live Server**.
4. In the showroom, click each model; try all three package buttons and three color buttons.
5. Save a build in My Garage; load it again, remove it, and download a preview.

## Important limitations

- The visuals are AI-generated **concept car renders**, not manufacturer-approved images or exact photographic representations.
- Jet Black and Electric Blue are **edited variations of a fixed red render**, rather than a live physically based 3D material shader. Some specular highlights naturally remain bright, but painted body panels should not retain the broad unpainted silver regions of previous builds.
- Wheels, spoilers and body kits switch **as complete Street, Sport and Track packages**, not individual independent parts.
- Saved builds use your browser's localStorage. There is no user account or cloud sync.
- Package upgrade prices are illustrative only.

## File structure

- `index.html` — entire website
- `style.css` — responsive styles
- `script.js` — showroom, customizer, garage, exports
- `assets/` — 27 local WebP vehicle images, named `model-color-package.webp`
- `QA-CHECKLIST.md` — validation checks and honest remaining limitations
