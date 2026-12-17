# PlasmaPods website

[plasmapods.github.io](https://plasmapods.github.io/) introduces the [PlasmaPods widget](https://github.com/Lucenx9/PlasmaPods) for KDE Plasma 6. The browser demo simulates AirPods Pro 2. It never connects to headphones, plays audio or changes system settings.

## Preview

Open `docs/index.html` in a browser. The site uses static HTML, CSS and JavaScript. No build step or package installation is required. GitHub Pages publishes `/docs` on the `gh-pages` branch.

## Check a change

- Test on a phone-sized viewport and a desktop. Tab through the controls and use the arrow keys to change the listening mode and volume. Only Adaptive should show the ambient noise slider.
- Set volume to zero, switch off Auto Pause, then reset. Confirm Adaptive, both switches and 62% volume return.
- Play the silent recording, then close it with Escape. Check focus returns to Watch demo.
- Expand each device family. Compare the descriptions with the [compatibility table](https://github.com/Lucenx9/PlasmaPods/blob/main/docs/compatibility.md).
- Compare the copied commands with the [installer](https://github.com/Lucenx9/PlasmaPods#readme) and [local demo](https://github.com/Lucenx9/PlasmaPods/blob/main/CONTRIBUTING.md#run-the-widget-locally) instructions. Paste into a text editor. If the browser denies clipboard access, the site should select the text for manual copying.
- Check that [robots.txt](https://plasmapods.github.io/robots.txt) points to the [sitemap](https://plasmapods.github.io/sitemap.xml). List each public page once using its canonical HTTPS URL. The demo, compatibility and install sections all share the home page.

## Credits

The site uses the [GNU Affero General Public License v3](LICENSE). The Coppia mark, social preview, widget illustrations, control icons and panel demo come from [PlasmaPods at c553e6c](https://github.com/Lucenx9/PlasmaPods/tree/c553e6c3784699f4b115c76782e2af10484f866a), copyright 2026 Lucenx9. The demo recording is an MP4 conversion of the upstream English GIF.

The [Manrope](https://github.com/googlefonts/manrope) Latin variable font comes from Google Fonts v23 under the [SIL Open Font License 1.1](docs/assets/manrope-OFL.txt). The GitHub mark identifies the upstream repository. The original [twilight wallpaper](docs/assets/twilight.webp) was created with OpenAI image generation. Its [generation prompt](docs/assets/twilight.webp.json) accompanies the image.

AirPods is a trademark of Apple Inc. PlasmaPods is independent of Apple and KDE.
