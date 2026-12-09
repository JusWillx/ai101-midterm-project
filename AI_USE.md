# AI_USE.md — AI Use Note

**Tool:** ChatGPT (OpenAI). This app does not call a live AI API.

## Exact prompts from the development conversation
**Initial development prompt (recorded):**
> Let's build Stage 1 of VRT Garage. Give me the complete index.html, style.css, and script.js code for the professional homepage we planned, featuring the black Shelby GT500-style Mustang, with step-by-step VS Code instructions.

**Follow-up prompt (recorded):**
> actually before i do that could you make cars have more than one picture so they can have a better view of each car? like when dealerships post their cars online

**Later improvement prompt (recorded exactly):**
> you need to fix the wheels and spoiler so it actually changes and not just puts pictures over it csn you one shot this because i need to hand this in and weve iterated this a bunch of times

**Latest correction prompt (recorded exactly):**
> i dont want any grey areas you legit did the color matching perfctly with the shelby in the previious version i just need it to be accurate with all the cars and i can be done witht this project

## What AI contributed
ChatGPT helped design the homepage and showroom, write and revise HTML/CSS/JavaScript, assemble the saved-build interactions, prepare AI-generated 2D vehicle concept images and color variants, debug vehicle image naming, and draft submission files.

## What I changed and chose
I chose VRT Garage, its target audience, the Shelby/GT-R/Supra lineup and the project goals. I repeatedly reviewed the output, rejected color filters and floating accessory overlays, requested complete package images, caught inaccurate car labeling, and asked for improvements to the paint colors. On the original gallery, I restored removed JavaScript event listeners before merging the change in [PR #2](https://github.com/JusWillx/ai101-midterm-project/pull/2).

## Verification and limits
Prior local checks included file existence, image-format decoding, JavaScript syntax and some browser DOM/state checks; these **do not count as the five required tests on the deployed GitHub Pages URL**. I must perform and record actual live-site results in `TEST_LOG.md` before claiming those tests passed.

The prototype uses pre-rendered, AI-generated concept images rather than an accurate vehicle configurator. Wheels/spoilers are package-level rather than independently interchangeable. Paint highlights and AI-rendered details may not be exact, and browser localStorage does not synchronize builds.
