---
name: PlasmaPods
description: AirPods controls for KDE Plasma, with a working panel demo on the Mountain wallpaper.
colors:
  accent: "#0668b3"
  accent-dark: "#70c4ff"
  action: "#0768b2"
  action-dark: "#87ceff"
  on-action: "#ffffff"
  on-action-dark: "#051e30"
  selected: "rgb(67 180 255 / 20%)"
  green: "#108457"
  green-dark: "#63dea7"
  sky: "#e4f2f5"
  sky-dark: "#121e2d"
  sky-text: "#304857"
  sky-text-dark: "#d2e0eb"
  ground: "#f8fafc"
  ground-dark: "#0a0c10"
  ink: "#101926"
  ink-dark: "#f7f9fc"
  muted: "#49586c"
  muted-dark: "#aab3c2"
  panel: "#ffffff"
  panel-dark: "#12161d"
  hover: "#e9f1fb"
  hover-dark: "#1d242e"
  edge: "#d3dae4"
  edge-dark: "#2b323d"
  switch-off: "#69798a"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(3.3rem, 1.2rem + 4.9vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.25rem + 1.9vw, 2.85rem)"
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: "-.04em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.6
  button:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 730
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: ".95rem"
    fontWeight: 600
    lineHeight: 1.6
  command:
    fontFamily: "monospace"
    fontSize: ".89rem"
    fontWeight: 500
    lineHeight: 1.55
rounded:
  control: ".6rem"
  action: ".7rem"
  panel: "1rem"
  command: ".75rem"
spacing:
  xs: ".5rem"
  sm: ".8rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.button}"
    rounded: "{rounded.action}"
    padding: "0 1.35rem"
  button-primary-dark:
    backgroundColor: "{colors.action-dark}"
    textColor: "{colors.on-action-dark}"
  watch:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
  button-icon:
    size: "44px"
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
  navigation:
    textColor: "{colors.muted}"
  command:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.command}"
    padding: ".8rem 1.25rem"
  widget:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "1.2rem 1.25rem .95rem"
  noise-mode:
    backgroundColor: "{colors.hover}"
    rounded: "{rounded.control}"
    padding: "0 .3em"
  noise-mode-selected:
    backgroundColor: "{colors.selected}"
  switch:
    backgroundColor: "{colors.switch-off}"
    width: "42px"
    padding: "3px"
  switch-checked:
    backgroundColor: "{colors.accent}"
---

# Design System: PlasmaPods

## Overview

The first screen shows a working simulation against KDE’s Mountain wallpaper. The title and actions sit in the open sky. The widget shows separate readings for each earbud and the case.

The desktop widget sets the scale for controls. Labels, readings and switches sit close together inside a panel. Around it, generous space separates short explanations.

**Key Characteristics:**

- Three charge gauges using the widget’s own illustrations
- Blue controls and green status indicators
- Quiet surfaces with fine dividing lines

## Colors

Follow the system theme. A manual choice overrides it across tabs until the visitor chooses the system color again. Each light token with a `-dark` counterpart changes with the scheme. The selected tint and inactive switch stay constant. Use the on-action color for the thumb of a checked switch.

- **Signal blue** marks links, focus and selected controls. Use the separate action and on-action pair for the filled button.
- **Battery green** marks charge, simulated status and the successful copy check.
- **Cool neutrals** separate the page ground, solid panels and edges. Use ink for headings and values, muted text for descriptions.

**The status rule.** Pair color with a number, a label or a change in shape.

## Typography

Use the local variable Manrope for headings, copy and controls. Balance the tightly spaced headings. Give body text a looser rhythm and keep introductory copy within 24em on desktop. Set commands in monospace and allow long paths to wrap.

**The readings rule.** Use tabular figures for battery and volume values so the digits line up as numbers change.

## Layout

Align the header, introduction and installer within 69rem. Keep the widget within 25rem. Crop both wallpaper variants at 54% vertically so the summit stays below the text. Leave room for the requirements to wrap. Use two columns for settings and battery history with a 10% gap, narrowing to 5% at 66rem.

At 54rem and below, put navigation on its own row and stack the widget below the actions, overlapping the foothills. Limit subsequent sections to 38rem. At a widget container width of 23rem, reduce the padding. At 19rem, use two rows of listening modes.

## Elevation & Depth

Use a soft shadow under the light widget and a 1px inset edge in the dark theme. Use a fine border around the command and a dark scrim behind the video dialog.

## Shapes

Round panels more than buttons. Use circular gauges for charge and round caps on line icons.

## Components

- **Waveform.** The small signal next to Noise control illustrates how much outside sound the selected mode lets through. It follows the ambient noise slider in Adaptive. Allow 320ms to change height and skip the transition with reduced motion.
- **Compatibility table.** One row per model with the same controls. Mark support with a blue check and a missing control with a short dash. Name both for screen readers.
- **Navigation and actions.** Keep text links visible on phones. Pair the filled install action with a plain video link. Icon buttons have a 44px minimum target and an accessible name.
- **Installer.** Native radios switch instructions in place. Underline the active method. Copy only the command, show a green check for two seconds and announce the result. If copying fails, select the text for manual copying.
- **Widget.** Label the readings as simulated. Pair each gauge with a percentage and device name. Mark the selected mode with a blue inset stroke and heavier type. Show the ambient noise slider only in Adaptive mode.
- **Details and video.** A chevron turns while a native disclosure opens over 220ms. The video dialog fades in from 97% scale and closes with Escape, the close button or a click outside. Keep playback controls, a text description and a close button in the video dialog.
- **Feedback.** Use a 3px focus outline with a 4px gap. Radio labels use a tighter 2px outline with a 1px gap. Limit hover effects to fine pointers. Skip transitions and press scaling when visitors request reduced motion.

## Do's and Don'ts

- **Do** keep the skip link, visible keyboard focus and status announcements.
- **Do** use system highlights for selected radios and native switches in forced colors.
- **Don't** use the waveform behind body text or commands.
- **Don't** imply that the demo changes real audio or reads connected headphones.
