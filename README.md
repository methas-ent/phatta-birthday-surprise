# For Phatta

A mobile-first, seven-chapter birthday surprise. The prototype uses original SVG artwork and has no external dependencies.

## Preview

Run `npm run dev` and open http://localhost:5173. You can also open `index.html` directly.

For Vercel, the included `vercel.json` runs `npm run build` and publishes `dist/` as a static site. To preview the build locally, run `npm run build` and inspect the generated files in `dist/`.

Compare the Thai typefaces at http://localhost:5173/fonts.html. The default is Anuphan. Selecting a font on that page applies it to the birthday app in the current browser. The Google Fonts stylesheet requires an internet connection.

## Personalize

Edit `personalize.js` to change the name and messages. Put photos and an audio recording in `assets/`, then fill in the `photos` and `voice` paths as shown in that file. The photo and audio pickers also allow temporary previews on the current device. Picked files disappear when the page is refreshed and are not shared with the recipient. Set `previewMode` to `false` before publishing to hide these pickers.

The app is ready for a later static hosting deployment. Publish the HTML, CSS, JavaScript and chosen assets together. Generate the QR code from the final public URL once it is deployed. The QR should be tested on a phone before printing.
