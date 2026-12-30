# PlasmaPods website

[plasmapods.github.io](https://plasmapods.github.io/) introduces the [PlasmaPods widget](https://github.com/Lucenx9/PlasmaPods) for KDE Plasma 6. The browser demo simulates AirPods Pro 2. It never connects to headphones, plays audio or changes system settings.

## Preview

Open `docs/index.html` in a browser. The site uses static HTML, CSS and JavaScript. No build step or package installation is required. GitHub Pages publishes `/docs` on the `gh-pages` branch.

## Check a change

- At 1280 × 800, the whole demo should fit above the fold. At 390 × 844, both earbuds and the case should be visible before scrolling. Check that the requirements line stays above the ridge in each theme. At 320px, make sure the page fits and the model names stay visible if you scroll the comparison sideways.
- Follow the skip link. Confirm that the install action receives focus on the next Tab. Navigate by headings from the page title to **AirPods Pro 2** and **Install PlasmaPods**.
- Select **Install PlasmaPods**. Use the arrow keys to switch between **Terminal** and **KDE Store**. Check both methods with JavaScript disabled.
- Switch between the light and dark themes. Check that the wallpaper changes too. Reload the page. Select the system theme again. Change your system preference and check that the site follows it.
- Enable reduced motion during a theme change. Check that the transition stops immediately and the next toggle has no animation.
- Test on a phone-sized viewport and a desktop. Tab through the controls and use the arrow keys to change the listening mode and volume. Only Adaptive should show the ambient noise slider.
- Check the switch thumb against its track in both themes. Aim for at least 3:1 contrast in both states. In forced colors, check that the selected mode and keyboard focus have separate indicators.
- Select each listening mode. The waveform next to Noise control should be tallest in Transparency and almost flat in ANC. In Adaptive it should follow the ambient noise slider. With reduced motion it should change without a transition.
- Set volume to zero, switch off Auto Pause, then reset. Confirm Adaptive, both switches and 62% volume return.
- Play the silent recording, then close it with Escape. Open it again and click outside it. Check focus returns to Watch demo.
- Check that the battery history chart and its legend fit on desktop and phone screens in both themes, including with JavaScript disabled.
- Compare the model table with the [compatibility guide](https://github.com/Lucenx9/PlasmaPods/blob/v0.1.0-beta.8/docs/compatibility.md) and the controls in [models.rs](https://github.com/Lucenx9/PlasmaPods/blob/v0.1.0-beta.8/src/models.rs) for Beta 8.
- Compare the copied commands with the [installer](https://github.com/Lucenx9/PlasmaPods#readme) and [local demo](https://github.com/Lucenx9/PlasmaPods/blob/main/CONTRIBUTING.md#run-the-widget-locally) instructions. Check that the copy icon changes to a check mark. Paste into a text editor. If the browser denies clipboard access, the site should select the text for manual copying.
- Check that [robots.txt](https://plasmapods.github.io/robots.txt) points to the [sitemap](https://plasmapods.github.io/sitemap.xml). List each public page once using its canonical HTTPS URL. The demo, compatibility and install sections all share the home page.

## Credits

The site uses the [GNU Affero General Public License v3](LICENSE). The Coppia mark, widget illustrations and control icons come from [PlasmaPods at c553e6c](https://github.com/Lucenx9/PlasmaPods/tree/c553e6c3784699f4b115c76782e2af10484f866a), copyright 2026 Lucenx9. The [silent recording](docs/assets/widget.mp4) shows the [PlasmaPods 0.1.0 Beta 6 panel](https://github.com/Lucenx9/PlasmaPods/tree/v0.1.0-beta.6) running in demo mode with simulated AirPods Pro 2. The [settings screenshot](docs/assets/settings.webp) and the other model illustrations come from the same release.

The [battery history chart](docs/assets/battery-history.webp) is a crop of the [Beta 8 screenshot](https://github.com/Lucenx9/PlasmaPods/blob/a70369587d1ca821ccfa7e9bacc494bee7760a88/docs/images/battery-history.png) with simulated AirPods Pro 2 readings.

The [light](docs/assets/mountain.webp) and [dark](docs/assets/mountain-dark.webp) wallpapers are [Mountain by Andy Betts](https://github.com/KDE/plasma-workspace-wallpapers/tree/238a87eb7f705848aa59e5723158fcd90c5271e6/Mountain) from KDE. We converted both to 1920 × 1080 WebP and blend the sky into the page background. The wallpapers and their use in the [social preview](docs/assets/social-preview.png) remain under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

The [Manrope](https://github.com/googlefonts/manrope) Latin variable font comes from Google Fonts v23 under the [SIL Open Font License 1.1](docs/assets/manrope-OFL.txt). The GitHub mark identifies the upstream repository.

AirPods is a trademark of Apple Inc. PlasmaPods is independent of Apple and KDE.
