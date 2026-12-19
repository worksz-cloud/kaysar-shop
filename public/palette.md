---
name: "Stride Lab — Cobalt Velocity"
description: "Système de design suisse ultra-net en mode clair, porté par un bleu Cobalt électrique et un rouge Signal pour les éditions limitées."
---

## Overview

**Stride Lab — Cobalt Velocity** s'inspire du design suisse appliqué au sport de compétition. Pensé pour les amateurs de performance pure, de marathon, de training et d'éditions limitées numérotées, il associe une clarté glaciale (`#F8F9FF`) à un **Cobalt électrique** (`#1D4ED8`) et un **Cramoisi signal** (`#BC103B`) réservé aux alertes de drops et stocks limités.

## Colors

Mode clair haute lisibilité : fond blanc bleuté (`#F8F9FF`), surfaces glacées (`#EFF4FF` à `#DCE9FF`) et encre bleu nuit profonde (`#05345C`). Le **Cobalt** (`#1D4ED8`) structure la navigation et les actions principales, tandis que le **Signal Crimson** (`#BC103B`) marque les éditions limitées.

```yaml
colors:
  primary: "#1D4ED8"
  on-primary: "#FFFFFF"
  primary-container: "#DCE1FF"
  on-primary-container: "#0A1844"
  secondary: "#BC103B"
  on-secondary: "#FFFFFF"
  secondary-container: "#FFDADB"
  on-secondary-container: "#67001B"
  tertiary: "#38485D"
  on-tertiary: "#FFFFFF"
  error: "#A8364B"
  on-error: "#FFFFFF"
  surface: "#F8F9FF"
  surface-container-low: "#EFF4FF"
  surface-container: "#E5EEFF"
  surface-container-high: "#DCE9FF"
  surface-container-highest: "#D2E4FF"
  on-surface: "#05345C"
  on-surface-variant: "#38485D"
  outline: "#505F76"
  outline-variant: "#B7C8E1"
```

## Typography

**Red Hat Text** offre une géométrie nette et disciplinée pour les titres, **Radio Canada Big** garantit une excellente lisibilité dans les tableaux de spécifications et descriptions, et **Source Code Pro** affiche les données techniques et compteurs.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 54px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Grille suisse rigoureuse sur 12 colonnes (`max-width: 1280px`) avec alignements stricts et bordures nettes entre modules. Sur mobile, passage en colonne unique avec espacements réguliers sur base `8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 24px
```

## Elevation & Depth

Structure architecturale basée sur des **filets nets** (`outline-variant`) et des **surfaces glacées** (`surface-container-low`). Pas d'ombres diffuses : la hiérarchie est assurée par le contraste chromatique et la grille.

## Shapes

Rayons courts et précis (`2px` à `8px`) qui soulignent le caractère technique et suisse de l'interface.

```yaml
rounded:
  sm: 2px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Mouvements secs et précis (`100ms` pour les boutons et onglets, `200ms` pour les transitions de surface).

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Ton factuel, athlétique et chiffré en français. Chaque paire met en avant son indice d'amorti, son poids et son tirage limité (« Accéder au drop », « Filtrer par sport », « Commander »).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
