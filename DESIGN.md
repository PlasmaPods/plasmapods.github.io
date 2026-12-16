---
name: PlasmaPods
description: AirPods controls on a KDE Plasma desktop at twilight.
colors:
  mint: "#61ecc9"
  mint-hover: "#93ffe3"
  on-mint: "#052838"
  sky: "#56beff"
  charge: "#51e4a4"
  night: "#061423"
  ink: "#f7fbff"
  mist: "#c1d1e4"
  edge: "rgb(191 219 255 / 20%)"
  panel: "#132339"
  glass: "rgb(16 29 47 / 86%)"
  track: "rgb(218 233 255 / 21%)"
  secondary: "rgb(5 19 40 / 44%)"
  hover: "#304763"
  mode: "rgb(230 243 255 / 8%)"
  selected: "rgb(67 180 255 / 20%)"
  switch-off: "#69798a"
  switch-on: "#37acef"
  command: "#10273a"
  code: "#ecf8ff"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(3.2rem, 5.45vw, 5.15rem)"
    fontWeight: 750
    lineHeight: 1.06
    letterSpacing: "-.03em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.2vw, 2.9rem)"
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: "-.03em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: "-.025em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: ".95rem"
    fontWeight: 600
    lineHeight: 1.6
  code:
    fontFamily: monospace
    fontSize: ".93rem"
    fontWeight: 500
    lineHeight: 1.6
rounded:
  mode: ".6rem"
  icon: ".65rem"
  command: ".85rem"
  action: ".9rem"
  panel: "1rem"
spacing:
  compact: ".5rem"
  row: ".8rem"
  column: "2rem"
components:
  install:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.on-mint}"
    rounded: "{rounded.action}"
    padding: "0 1.4rem"
  install-hover:
    backgroundColor: "{colors.mint-hover}"
  watch:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.action}"
    padding: "0 1.4rem"
  watch-hover:
    backgroundColor: "{colors.hover}"
  icon-button:
    rounded: "{rounded.icon}"
  navigation:
    textColor: "{colors.ink}"
  navigation-hover:
    textColor: "{colors.mint}"
  widget:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "1.4rem 1.45rem .85rem"
  widget-translucent:
    backgroundColor: "{colors.glass}"
  mode:
    backgroundColor: "{colors.mode}"
    rounded: "{rounded.mode}"
    padding: "0 .3em"
  mode-selected:
    backgroundColor: "{colors.selected}"
  switch:
    backgroundColor: "{colors.switch-off}"
    rounded: "{rounded.panel}"
    padding: "3px"
    width: "42px"
  switch-checked:
    backgroundColor: "{colors.switch-on}"
  volume:
    height: "44px"
    width: "100%"
  command:
    backgroundColor: "{colors.command}"
    textColor: "{colors.code}"
    typography: "{typography.code}"
    rounded: "{rounded.command}"
    padding: ".7rem"
---

# PlasmaPods

## Overview

**A KDE desktop at twilight**

The PlasmaPods widget sits over a mountain lake. The dark sky leaves room for the headline, and the aurora runs through the gap between the text and the controls.

The widget packs readings and controls into a small space. Below the wallpaper, wider columns give model descriptions and installation steps room to breathe.

- The Coppia mark pairs white earbuds with a blue-to-green arc.
- The same device illustrations appear in the gauges and the model list.
- Thin lines separate groups of related controls.

## Colors

### Primary

Mint marks the install action, links in the instructions, keyboard focus and the second half of the wordmark. Use dark text on a solid mint background.

### Secondary

Sky blue outlines the selected mode and colors both sliders. A deeper blue fills switches when they are on.

### Tertiary

Green traces each battery level against a dim track. It also marks the charging symbol and the dot beside the demo label.

### Neutral

Use ink for headings and values, mist for supporting text and night behind the instructions. Use translucent edges between rows.

**The selection rule.** Pair the blue outline with a heavier label so the selected mode stays clear when the colors are hard to distinguish.

## Typography

Use Manrope across the page and monospace for commands. Set the two largest headings tightly. Give the introduction a short measure (25em) and the instructions a slightly larger body size (1.06rem). Use tabular numerals for readings.

## Layout

Center the page at 84% width with a maximum of 74rem. Leave 2rem between the introduction and the widget. Below the wallpaper, split each section into two columns in a 2 to 3 ratio with an 8% gap.

- At 72rem and below, widen the page to 90%.
- At 58rem and below, center the introduction above the widget and stack the remaining sections. Keep their text left aligned.
- At 44rem and below, move the navigation below the wordmark and GitHub link.
- At 27rem and below, reduce widget padding. At 23rem and below, stack the main actions.

## Elevation & Depth

A fine inset edge and a soft shadow separate the widget from the wallpaper. Use the opaque panel by default. Apply a translucent fill and blur (32px) only when the browser supports the effect and the visitor allows transparency. Keep the sections below the wallpaper flat.

## Shapes

The widget and video dialog share rounded corners. Use smaller curves for buttons and mode selectors. Circular battery gauges frame the illustrations, leaving a gap between each device and its arc.

## Components

- **Navigation.** Keep links on one line with a minimum height of 44px. Highlight links in mint on hover.
- **Actions.** Pair a solid install button with an outlined video link. Use a mint outline for keyboard focus. Only animate presses and switches when the visitor allows motion.
- **Batteries.** Place three gauges in equal columns. Put the percentage and device label below each illustration.
- **Noise control.** Keep the four modes in one row. Show the ambient noise slider for Adaptive and a short explanation in the same space for other modes.
- **Settings.** Align switches to the right of their labels. Leave room for four characters beside the volume slider.
- **Instructions.** Expand model details in place. Wrap long commands inside a dark block with the copy button at the top right.

## Do's and Don'ts

- **Do** keep the demo label visible beside the device information.
- **Do** show keyboard focus even when a mode is already selected.
- **Don't** use a battery arc without a percentage and device label.
- **Don't** rely on blur to make the controls legible.
