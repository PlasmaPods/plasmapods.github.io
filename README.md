# PlasmaPods website

[plasmapods.github.io](https://plasmapods.github.io/) introduces the [PlasmaPods widget](https://github.com/Lucenx9/PlasmaPods) for KDE Plasma 6. The browser demo simulates AirPods Pro 2. It never connects to headphones, plays audio or changes system settings.

## Preview

Open `docs/index.html` in a browser. The site uses static HTML, CSS and JavaScript. No build step or package installation is required. GitHub Pages publishes `/docs` on the `gh-pages` branch.

## Check a change

- Move the mouse across each earbud. Only the nearby wave should move and change color. Move to the headline, then leave the page. Both waves should settle. Check that the earbuds, battery readings and text stay still.
- Hold the pointer over an earbud. Scroll with the wheel or arrow keys, then try resizing the window. The wave should return to rest after each change.
- Enable reduced motion while a wave is moving. Both waves should return to rest immediately. Check that touch input and keyboard navigation leave them still.
- Navigate by headings. Confirm that **Install PlasmaPods** follows the page title and **AirPods Pro 2** sits under **Try the widget**.
- Select **Install PlasmaPods**. Use the arrow keys to switch between **Terminal** and **KDE Store**. Check both methods with JavaScript disabled.
- Switch between the light and dark themes. Reload the page. Select the system theme again. Change your system preference and check that the site follows it.
- Enable reduced motion during a theme change. Check that the transition stops immediately and the next toggle has no animation.
- Test on a phone-sized viewport and a desktop. Tab through the controls and use the arrow keys to change the listening mode and volume. Only Adaptive should show the ambient noise slider.
- Check the switch thumb against its track in both themes. Aim for at least 3:1 contrast in both states. In forced colors, check that the selected mode and keyboard focus have separate indicators.
- Select each listening mode. The waves beside the widget should be tallest in Transparency and almost flat in ANC. In Adaptive they should follow the ambient noise slider. On a phone they sit above the widget. With reduced motion they should change without a transition.
- Set volume to zero, switch off Auto Pause, then reset. Confirm Adaptive, both switches and 62% volume return.
- Play the silent recording, then close it with Escape. Open it again and click outside it. Check focus returns to Watch demo.
- Check that the battery history chart and its legend fit on desktop and phone screens in both themes, including with JavaScript disabled.
- Compare the model table with the [compatibility guide](https://github.com/Lucenx9/PlasmaPods/blob/main/docs/compatibility.md) and the controls in [models.rs](https://github.com/Lucenx9/PlasmaPods/blob/v0.1.0-beta.7/src/models.rs) for the current release.
- Compare the copied commands with the [installer](https://github.com/Lucenx9/PlasmaPods#readme) and [local demo](https://github.com/Lucenx9/PlasmaPods/blob/main/CONTRIBUTING.md#run-the-widget-locally) instructions. Check that the copy icon changes to a check mark. Paste into a text editor. If the browser denies clipboard access, the site should select the text for manual copying.
- Check that [robots.txt](https://plasmapods.github.io/robots.txt) points to the [sitemap](https://plasmapods.github.io/sitemap.xml). List each public page once using its canonical HTTPS URL. The demo, compatibility and install sections all share the home page.

## Credits

The site uses the [GNU Affero General Public License v3](LICENSE). The Coppia mark, widget illustrations and control icons come from [PlasmaPods at c553e6c](https://github.com/Lucenx9/PlasmaPods/tree/c553e6c3784699f4b115c76782e2af10484f866a), copyright 2026 Lucenx9. The [silent recording](docs/assets/widget.mp4) shows the [PlasmaPods 0.1.0 Beta 6 panel](https://github.com/Lucenx9/PlasmaPods/tree/v0.1.0-beta.6) running in demo mode with simulated AirPods Pro 2. The [settings screenshot](docs/assets/settings.webp) and the other model illustrations come from the same release.

The [battery history screenshot](docs/assets/battery-history.webp) shows the [Beta 7 chart](https://github.com/Lucenx9/PlasmaPods/blob/v0.1.0-beta.7/plasmoid/contents/ui/HistoryChart.qml) with simulated AirPods Pro 2 readings. The [chart used for the capture](https://github.com/Lucenx9/PlasmaPods/blob/f1709847ef74620c62d2a0857f51e3fd2e6df31a/plasmoid/contents/ui/HistoryChart.qml) is identical.

The [Manrope](https://github.com/googlefonts/manrope) Latin variable font comes from Google Fonts v23 under the [SIL Open Font License 1.1](docs/assets/manrope-OFL.txt). The GitHub mark identifies the upstream repository. OpenAI image generation produced the [earbud illustration](docs/assets/airpods.webp). The [prompt](docs/assets/airpods.webp.json) accompanies it. `airpods-640.webp` is the same image at 640 pixels for smaller screens. The [social preview](docs/assets/social-preview.png) shows the dark theme.

AirPods is a trademark of Apple Inc. PlasmaPods is independent of Apple and KDE.
