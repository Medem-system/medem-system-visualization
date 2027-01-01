# Serving the atlas

The static site entry point is the root index.html. Relative links work under the project prefix on GitHub Pages. The .nojekyll marker selects plain static files. All portraits, scripts, clips, the full film and its soundtrack ship in the tree. Media loads when the visitor chooses to play it. No build, token, backend or connection to MAIN is required.

For local review, open the root HTML file or serve the release directory with `python3 -m http.server 8000 --bind localhost` and open the server in a browser.

GitHub Pages serves the root of the main branch. [Open the hosted atlas](https://medem-system.github.io/medem-system-visualization/).
