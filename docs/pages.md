# Serving the atlas

The static site entry point is the root index.html. Relative links work under the project prefix on GitHub Pages. The .nojekyll marker selects plain static files. All portraits, scripts, clips, the full film and its soundtrack ship in the tree. Media loads when the visitor chooses to play it. No build, token, backend or connection to MAIN is required.

For local review, open the root HTML file or serve the release directory with `python3 -m http.server 8000 --bind localhost` and open the server in a browser. After image provenance is cleared and the owner approves, the intended repository is Medem-system/medem-system-visualization. In its Pages settings select **Deploy from a branch → main → /(root)**. Then check the planned README URL in a signed-out browser and play a clip and the full film with sound. Native mobile Safari and anonymous access to the deployed site need a post-deployment check. No deployment has been triggered.
