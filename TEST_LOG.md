# TEST_LOG.md — GitHub Pages Test Log

**Target live site:** https://juswillx.github.io/ai101-midterm-project/  
**Testing requirement:** Run all tests **on this published GitHub Pages URL**, not Live Server. 

**Test date:** [ENTER ACTUAL DATE]  
**Browser and device:** [ENTER ACTUAL BROWSER/DEVICE]  
**Deployment verified in private/incognito browser:** [YES/NO — ACTUAL RESULT]

> **Important:** The cases below are a checklist, not fabricated results. Fill actual outcomes and PASS/FAIL after performing each test on the live URL. Include one documented fix and retest.

| Test type | Steps on deployed site | Expected | Actual (fill after testing) | Pass/Fail |
|---|---|---|---|---|
| Normal input | Select Nissan GT-R, Racing Red and Sport; save it to My Garage | Correct GT-R Sport render in red, summary updates, saved build appears | **NOT YET TESTED ON LIVE SITE** | PENDING |
| Empty/invalid input | Open My Garage with no builds in a fresh private session; click Export JSON | Empty state appears; export gives safe feedback without broken download | **NOT YET TESTED ON LIVE SITE** | PENDING |
| Repeated use | Switch cars/colors/packages several times; save two different builds; reload one and remove the other | Selected car and appearance remain correct; saved builds load and remove independently | **NOT YET TESTED ON LIVE SITE** | PENDING |
| Keyboard access | Use Tab/Shift+Tab to focus car selectors, colors, packages and Save; press Enter or Space | Focusable controls work from keyboard and visually indicate selection | **NOT YET TESTED ON LIVE SITE** | PENDING |
| Narrow screen | Open the published site on a phone or use browser responsive mode at about 375px; navigate, select a car and save it | No unusable horizontal scrolling; controls and mobile navigation operate | **NOT YET TESTED ON LIVE SITE** | PENDING |

## Fix and retest (complete after a real test)
**Problem found on live site:** [Describe observed problem; if none, describe a real previously observed bug.]  
**Fix made (file + change):** [Describe the actual correction and commit/date.]  
**Retest steps:** [Repeat affected steps on the new deployed site.]  
**Actual retest result:** [Observed behavior, not a prediction.]  
**Retest status:** PENDING

## Existing development fix (historical evidence, not a substitute for live retest)
During the earlier Shelby gallery improvement, PR #2 initially removed two existing event listeners. The missing listeners were restored and the PR was merged. See [PR #2](https://github.com/JusWillx/ai101-midterm-project/pull/2). The final live website still requires its own five tests.
