---
name: PlasmaPods
description: AirPods controls for KDE Plasma, with a stereo signal and paired battery readings.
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
    fontSize: "clamp(3.3rem, 6.35vw, 6rem)"
    fontWeight: 800
    lineHeight: 1.035
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 3.45vw, 3rem)"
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
  reading: "2em"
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
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.action}"
    padding: "0 1.35rem"
  button-secondary-dark:
    backgroundColor: "{colors.panel-dark}"
    textColor: "{colors.ink-dark}"
  button-secondary-hover:
    backgroundColor: "{colors.hover}"
  button-secondary-dark-hover:
    backgroundColor: "{colors.hover-dark}"
  button-icon:
    size: "44px"
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
  navigation:
    textColor: "{colors.muted}"
  reading:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.reading}"
    padding: ".38em .85em"
  installer:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "0 1.5rem"
  widget:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "1.4rem 1.45rem .85rem"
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

**Creative North Star: "Stereo signal display"**

White earbuds sit over a dotted blue waveform. Each ear has its own battery reading. The dots fade before they reach the type, leaving room for a bold, centered headline.

The desktop widget sets the scale for controls. Labels, readings and switches sit close together inside a panel. Around it, generous space separates short explanations.

**Key Characteristics:**

- Paired earbuds with compact left and right readings
- Blue controls and green status indicators
- Quiet surfaces with fine dividing lines

## Colors

Follow the system theme. A manual choice overrides it across tabs until the visitor chooses the system color again. Each light token with a `-dark` counterpart changes with the scheme. The selected tint and inactive switch stay constant. Use the on-action color for the thumb of a checked switch.

- **Signal blue** marks links, focus and selected controls. Use the separate action and on-action pair for the filled button.
- **Battery green** marks charge, simulated status and the successful copy check.
- **Cool neutrals** separate the page ground, solid panels and edges. Use ink for headings and values, muted text for descriptions.

**The status rule.** Pair color with a number, a label or a change in shape.

## Typography

Use the local variable Manrope for headings, copy and controls. Balance the tightly spaced headings. Give body text a looser rhythm and keep introductory copy within 28em on desktop. Set commands in monospace and allow long paths to wrap.

**The readings rule.** Use tabular figures for battery and volume values so the digits line up as numbers change.

## Layout

Center content within 69rem and the installer within 57rem. Give the header more room (82rem). Center the demo between two waves that span the page. Divide explanatory sections into two columns with a 10% gap, narrowing to 5% at 66rem. Separate sections with space and keep lines for table rows, disclosures and the footer.

At 52rem and below, move the paired earbuds above the title, put navigation on its own row and stack sections within 38rem. The demo waves become a strip above the widget. At 36rem tighten the actions and installer. At 27rem reduce widget padding while keeping the four modes together.

## Elevation & Depth

Use a thin edge (1px) to separate panels from the ground. Soft shadows belong to the earbuds and switch thumb. A dark scrim isolates the video dialog.

## Shapes

Round panels more than buttons. Reserve capsules for compact readings and switches. Use circular gauges for charge and round caps on line icons.

## Components

- **Waveform.** When a mouse approaches an earbud, tilt and tint the dotted wave on that side. Use the same 160ms easing as the controls. Keep the earbuds and readings fixed. Leave both waves still for touch, keyboard and reduced motion.
- **Outside sound.** The waves beside the demo widget grow and flatten with the selected listening mode and the ambient noise slider. The height is an illustration, so describe it as rough. Take 450ms to change. With reduced motion, jump to the new height.
- **Compatibility table.** One row per model with the same controls. Mark support with a blue check and a missing control with a short dash. Name both for screen readers.
- **Navigation and actions.** Keep text links visible on phones. Pair the filled install action with a bordered demo link. Icon buttons have a 44px minimum target and an accessible name.
- **Installer.** Native radios switch instructions in place. Underline the active method. Copy only the command, show a green check for two seconds and announce the result. If copying fails, select the text for manual copying.
- **Widget.** Label the readings as simulated. Pair each gauge with a percentage and device name. Mark the selected mode with a blue inset stroke and heavier type. Show the ambient noise slider only in Adaptive mode.
- **Details and video.** A chevron turns while a native disclosure opens over 220ms. The video dialog fades in from 97% scale and closes with Escape, the close button or a click outside. Keep playback controls, a text description and a close button in the video dialog.
- **Feedback.** Use a 3px focus outline with a 4px gap. Radio labels use a tighter 2px outline with a 1px gap. Limit hover effects to fine pointers. Skip transitions and press scaling when visitors request reduced motion.

## Do's and Don'ts

- **Do** keep the skip link, visible keyboard focus and status announcements.
- **Do** use system highlights for selected radios and native switches in forced colors.
- **Don't** use the waveform behind body text or commands.
- **Don't** imply that the demo changes real audio or reads connected headphones.
