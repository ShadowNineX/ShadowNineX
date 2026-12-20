---
name: ShadowNine's workshop
description: A little workshop for good ideas.
colors:
  twilight: '#0e0a0f'
  warm-paper: '#fff0f2'
  light-ink: '#2a1118'
  dark-ink: '#f6e9ec'
  dark-honey: '#e11d48'
  light-honey: '#a8123b'
  dark-orange: '#ff6b81'
  light-orange: '#c93a52'
  dark-mint: '#8b93a6'
  light-mint: '#5a6474'
typography:
  header:
    fontFamily: 'Trebuchet MS, Verdana, sans-serif'
    fontWeight: 700
rounded:
  header: '22px'
---

# ShadowNine's profile design

## Overview

A cold, sharp Shadow theme: crimson on black, few words, real technical work. ShadowNine is the public name, and the line is “The Ultimate Lifeform builds interfaces.”

## Colors

Twilight and warm paper are the two SVG grounds. Honey carries the name and primary trail; orange carries its companion. Mint is a small supporting accent. GitHub owns the surrounding page's theme, links, and text colors.

## Typography

The top banner SVG uses the local font stack above: 100 units for the name and 24 for the tagline, with letter-spacing. The hello banner and the footer are fixed-size raster images. Native Markdown supplies all body text and accessible project links.

## Layout

One readable column with a centered opening: the new Shadow banner leads, followed by a short introduction and project/music navigation. The animated welcome SVG opens the workshop, then comes featured public work, growing ideas, the automatically refreshed workbench, chaos ledger, toolbox disclosure, music, the brothers artwork, contribution trail, lemon disclosure, and workshop close. Large graphics are spaced through the profile rather than stacked ahead of the introduction. The original Labs logo links to the organization; Emon stays plainly labeled private. The chaos-ledger picture set selects compact assets at a viewport width of 600px, with dark-mode sources ordered before their light fallback. The hello banner is a dark/light raster pair with no compact variant.

## Shapes

The orbiting crimson ring is the main graphic gesture. The top banner has 22-unit corners; the hello banner and footer are raster images. The Shadow banner and generated artwork are the house style.

## Components

- Headers: the top banner is a self-contained SVG (`assets/shadownine-shadow.svg`); the hello banner (dark/light) and the footer are generated images.
- Workbench: three public repositories with last-push dates and descriptions, using normal clickable text. The updater edits only its marked block.
- Chaos ledger: self-contained light/dark and compact SVGs, using the header palette and font stack. Shows eligible public project count and primary languages by repository count, with the five largest groups and an aggregated remainder. It shares the workbench's public-only filter and daily refresh; this is a cached snapshot, not a live status or lines-of-code measurement.
- Toolbox and lemon drawer: native `details`/`summary`, keeping GitHub keyboard behavior.
- Music: retained Spotify and Last.fm images plus direct listening links. Existing services own their internal appearance.
- Contribution trail: crimson light/dark palettes, generated into the `output` branch.
- Character art: generated Shadow banners, the Labs logo, brothers artwork, and the Shadow footer artwork. The copy is Shadow-voiced: quiet, sharp, confident, no Tails references.

## Do's and Don'ts

Keep project claims grounded in public repositories or the user's explicit descriptions. Preserve the original logo and keep real navigation as native links. Never invent a public Emon URL, expose private repository activity, add scripted controls GitHub cannot render, or replace personal copy with achievement counters.
