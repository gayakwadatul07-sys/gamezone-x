GAMEZONE X — Starter Website
============================

FILES
- index.html: page structure and content
- style.css: responsive black + neon blue design
- script.js: navigation, news filtering/search, sensitivity scaler,
  practice planner, and local-only community board

RUN LOCALLY
1. Keep all three files in the same folder.
2. Open index.html in a browser.
3. Internet is only needed for the optional Google Fonts import.

PUBLISH FREE USING CLOUDFLARE PAGES (ANDROID)
1. Create/sign in to GitHub: https://github.com/
2. Create a public repository named gamezone-x.
3. Upload index.html, style.css and script.js to the repository root.
4. Create/sign in to Cloudflare: https://dash.cloudflare.com/
5. Open Workers & Pages > Create > Pages > Connect to Git.
6. Choose your gamezone-x repository.
7. Framework preset: None. Build command: leave blank.
   Build output directory: / (or the root directory, depending on the form).
8. Deploy. Cloudflare will provide a *.pages.dev address.
9. Whenever you update files in GitHub, Cloudflare can redeploy automatically.

IMPORTANT BEFORE LAUNCH
- Replace demo article text with original, fact-checked articles.
- The community board currently saves posts only on the visitor's own browser.
  It is NOT a shared online forum. A real public community needs a backend/database.
- The gaming tools are simple browser utilities, not official BGMI/PUBG settings.
- Wallpaper designs are CSS artwork, not downloadable game assets.
- Replace hello@example.com with a real contact address before publishing.
- Add Privacy Policy, Terms, About and Contact pages before applying for ads.
- Do not upload copyrighted game files, logos, leaked content or pirated downloads.
- This starter has no live news API, user accounts, admin dashboard or ad integration.
