# EVIDENCE.md — VRT Garage

**Student name:** [ENTER YOUR NAME AS YOU WANT IT TO APPEAR]  
**Project:** VRT Garage — AI 101 Midterm App  
**Audience:** Car enthusiasts who want to preview different visual modification styles.  
**Purpose:** Let visitors compare three cars and visualize paint plus Street/Sport/Track appearance packages in an interactive webpage.

## Two features to demonstrate
1. Three-car interactive customizer: model selection, color selection and Street/Sport/Track package switching.
2. My Garage: save, reload, remove and export saved builds using browser localStorage.

## Prompt examples
**Initial:** “Let's build Stage 1 of VRT Garage. Give me the complete index.html, style.css, and script.js code for the professional homepage we planned, featuring the black Shelby GT500-style Mustang, with step-by-step VS Code instructions.”

**Follow-up:** “actually before i do that could you make cars have more than one picture so they can have a better view of each car? like when dealerships post their cars online”

## Meaningful revision and problem solved
The initial Shelby gallery revision inadvertently removed two existing event listeners. I restored the navigation handlers, checked the controls locally, and merged [PR #2](https://github.com/JusWillx/ai101-midterm-project/pull/2) after review. Later, early customization drafts used visibly pasted-on wheel/spoiler overlays and inconsistent vehicle labels. The revised site switches complete package renders and fixes the Nissan GT-R vs. Toyota Supra mapping.

## Before and after evidence
Existing screenshots already uploaded to the repository:

- **Before:** [No Next Button.png](https://github.com/JusWillx/ai101-midterm-project/blob/main/No%20Next%20Button.png)
- **After:** [Next Button.png](https://github.com/JusWillx/ai101-midterm-project/blob/main/Next%20Button.png)
- **Review record:** [Merged Pull request.png](https://github.com/JusWillx/ai101-midterm-project/blob/main/Merged%20Pull%20request.png)

**For the professor's requested folder structure:** Copy those original screenshots into `evidence/` in the repository (without altering them), then optionally update these image links to `evidence/No%20Next%20Button.png`, etc. The original images are linked above but not duplicated in this local ZIP.

## Live site demonstration screenshots
Add images captured **from the current GitHub Pages site**, ideally showing the GT-R and Supra correctly labeled and a saved build. These have **not** been supplied or fabricated here.

## Verification
Record actual deployed-site results in `TEST_LOG.md`. Existing local and screenshot checks do not establish that the live GitHub Pages version works.
