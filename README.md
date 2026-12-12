# SSC Study AI – AP SSC Class 10 (2026–27)

## Included
- Mobile-first ChatGPT-style study interface
- Biology, Physics, Maths, Social (History, Geography, Civics, Economics)
- Separate Achievement Coins and Streak Coins
- Quiz coin rules: +10 per correct answer, including repeat attempts
- Daily language challenge: Telugu / English / Hindi. Submitting an answer counts even if wrong.
- March 16, 2027 milestone: 250 separate Streak Coins + Consistency Champion title, only if every calendar day from 2026-12-12 through 2027-03-16 is recorded.
- LocalStorage progress + JSON export/import
- PWA shell
- Secure Groq backend example

## Important before publishing
1. Add your own `icon.png` (192x192 or 512x512).
2. In `data.js`, add the exact 2026–27 AP SCERT chapter titles and topic lists after checking the official portal: https://cse.ap.gov.in/loadacademictextbookpublicview
3. Deploy `/backend` separately (for example Render). Set environment variable `GROQ_API_KEY` there. Never put the key in GitHub or frontend JS.
4. Set `ALLOWED_ORIGIN` to your GitHub Pages origin (e.g. `https://YOUR-USERNAME.github.io`) in backend environment.
5. In `app.js`, replace `https://YOUR-BACKEND-URL` with your deployed backend origin (no trailing slash).
6. Push the frontend files (`index.html`, `style.css`, `data.js`, `storage.js`, `app.js`, `manifest.json`, `sw.js`, `icon.png`) to the GitHub Pages repository root.
7. Deploy backend folder separately using Node 20+.

## Daily streak milestone
This starter counts the streak only when the user submits the daily question. Correctness does not matter. A calendar day can be counted once. If a day is missed, the next submission starts a new streak. The milestone bonus is only awarded when records exist for every date from 2026-12-12 through 2027-03-16.

## Note about the milestone start date
The code uses 2026-12-12 as the first streak day because that is the current project date. If the app launches later, update the `start` date in `storage.js` and the README milestone logic before launch.

## Important limitations
- This is a starter version, not a fully completed textbook database or complete quiz generator.
- Lesson quiz interface and score engine need the next development pass; coin award function is already in `storage.js`.
- LocalStorage is device/browser-specific and can be cleared. Export backups regularly.
- Browser-side local data is not tamper-proof. For real public competition, streak/coin integrity needs authenticated server-side storage.
