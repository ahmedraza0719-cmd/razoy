# Design Brief

## Direction

RAZOY — Precision-crafted futuristic tailoring with dark luxury brand aesthetics and cinematic scroll-driven reveals.

## Tone

Brutalist minimalism with metallic precision — black, charcoal, and silver only; no warm tones or playful animations.

## Differentiation

Scroll-triggered cinematic text and image reveals with laser-cut precision aesthetic and sparse silver accents for luxury positioning.

## Color Palette

| Token      | OKLCH         | Role                         |
| ---------- | ------------- | ---------------------------- |
| background | 0.12 0 0      | Deep black base              |
| foreground | 0.95 0 0      | Near-white text              |
| card       | 0.16 0 0      | Charcoal surfaces            |
| primary    | 0.75 0.08 260 | Muted silver accent          |
| accent     | 0.85 0.12 260 | Bright silver highlights     |
| muted      | 0.22 0 0      | Secondary surface            |
| border     | 0.25 0 0      | Sharp charcoal borders       |

## Typography

- Display: Space Grotesk — geometric, precision-focused headings and wordmark
- Body: General Sans — clean, readable paragraphs and UI labels
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold`, label `text-sm font-semibold tracking-widest`, body `text-base leading-relaxed`

## Elevation & Depth

Minimal shadow hierarchy: subtle (2px 8px rgba) for cards, elevated (10px 40px rgba) for hero focus; no glow or neon effects.

## Structural Zones

| Zone    | Background         | Border  | Notes                      |
| ------- | ------------------ | ------- | -------------------------- |
| Header  | 0.12 0 0 (black)   | none    | Transparent hero overlay   |
| Hero    | gradient dark→card | silver  | Full viewport, centered    |
| Content | 0.16 0 0 (card)    | none    | Alternating section tones  |
| Grid    | 0.16 0 0 + border  | silver  | 2–3 columns, sharp 2px     |
| CTA     | 0.18 0 0 (popover) | none    | Accent button              |
| Footer  | 0.12 0 0 (black)   | top     | High contrast typography   |

## Spacing & Rhythm

Generously spaced editorial sections (6–8rem gaps); 1.5rem grid gaps; 2rem padding per section; micro-spacing 0.5–1rem for text and labels.

## Component Patterns

- Buttons: silver accent bg, black text, sharp 2px border on hover, no radius
- Cards: charcoal bg, silver 2px border, minimal shadow, 4px radii
- Input: charcoal bg with silver border, 2px, focus ring in primary accent
- Badge: muted bg, white text, 16px radius, silver accent outline option

## Motion

- Entrance: fade-in 0.8s ease-out on scroll
- Hover: text-silver-accent with transition-smooth 0.3s
- Decorative: slide-in-up 0.6s, scale-in 0.5s on load; no bouncing

## Constraints

- Use OKLCH colors only; no hex or RGB literals
- No warm tones (oranges, reds, yellows); keep to blacks, charcoals, silvers, whites
- Dark mode only; no light theme
- Minimal decorative elements; precision over ornament

## Signature Detail

Silver accent sparingly on interactive elements and critical text paths; reinforces futuristic, precision-crafted brand positioning.

