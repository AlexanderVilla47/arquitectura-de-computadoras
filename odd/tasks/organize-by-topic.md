# Organize the classroom by topic

**Objective:** four entry points (Roadmap, Topics, Exams, General notes) with every topic on one page.
**Problem:** material was grouped by origin, so one topic was spread over five sections.
**Constraints:** no material file is moved or deleted; direct links keep working; no fixed time frames.
**Delivery:** branch `feat/organizar-por-tema`; push and merge are the user's decision. Route: inline.

- [x] T1 Classify every item in `data/organizacion.json` with clear titles
- [x] T2 Build the four entries, topic pages, redirects and search
- [x] T3 Verify coverage, links and layout

**Checks:** every item is placed or hidden with a reason; no broken internal link; search works over file://.
**Engram mirror:** pending (memory writes cannot be reviewed in auto mode).

**Evidence:** 150 items, 147 placed and 3 hidden duplicates; 353 internal links checked (two anchors are created by script and resolve in the browser); search, redirects, shortcuts and a 375 px layout checked in the browser.
