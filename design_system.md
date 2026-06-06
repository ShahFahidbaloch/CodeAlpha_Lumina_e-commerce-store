# Lumina Design System

The design system for Lumina is built around a **Warm Minimalist** philosophy—fusing natural warmth, subtle textures, and clean typography to evoke a refined, calm, and artisan-centered atmosphere.

## Colors

| Token | CSS Value / Tailwind Class | Description |
| :--- | :--- | :--- |
| **Surface (Canvas)** | `#fcf9f8` | Warm off-white paper-like background. |
| **Primary (Brand)** | `#9f3c20` | Core brand color (deep clay/terracotta). |
| **Primary Accent** | `#c85a3c` | Used for CTA button backgrounds and primary highlights. |
| **Secondary (Sage)** | `#536254` | Organic green for status highlights, chips, and icons. |
| **Secondary Light** | `#d6e7d5` | Muted background for secondary highlights. |
| **Tertiary (Gold)** | `#735c00` | Accent color for ratings, stars, and premium badges. |
| **On-Surface (Ink)** | `#1c1b1b` | Deep charcoal for text to avoid the harshness of pure black. |
| **On-Surface Muted** | `#57423d` | Dark warm grey for secondary/caption text. |
| **Outline** | `#8a726b` | Warm brown outline color for borders. |
| **Outline Variant** | `#ddc0b9` | Muted pink-beige outline color. |

---

## Typography

- **Display & Headings**: `Playfair Display` (serif) - editorial, refined, sophisticated.
- **Body & Labels**: `Inter` (sans-serif) - highly legible, modern, functional.

### Typography Scale

- **Display Large**: `48px` / Line Height: `1.1` / Font Weight: `600`
- **Headline Medium**: `32px` / Line Height: `1.2` / Font Weight: `500`
- **Headline Small**: `24px` / Line Height: `1.3` / Font Weight: `500`
- **Body Large**: `18px` / Line Height: `1.7` / Font Weight: `400`
- **Body Medium**: `16px` / Line Height: `1.6` / Font Weight: `400`
- **Label Medium (Buttons)**: `14px` / Line Height: `1.4` / Font Weight: `500` (Letter Spacing: `0.05em`)
- **Label Small (Badges)**: `12px` / Line Height: `1.2` / Font Weight: `600` (Letter Spacing: `0.08em`, Uppercase)

---

## Layout & Rhythm

- **Maximum Container Width**: `1280px`
- **Gutter Width**: `24px`
- **Page Margin (Desktop)**: `64px`
- **Page Margin (Mobile)**: `20px`
- **Base Rhythm Unit**: `8px`
  - `stack-sm`: `12px`
  - `stack-md`: `24px`
  - `stack-lg`: `48px`
  - `stack-xl`: `80px`

---

## Shadows & Elevation

- **Level 1 (Cards, Cards Hover)**: `0px 4px 20px rgba(26, 26, 26, 0.04)`
- **Level 2 (Active States, Modals)**: `0px 12px 32px rgba(26, 26, 26, 0.08)`
- **Corners**:
  - Small Elements (Buttons, Inputs): `4px` (`rounded-DEFAULT`)
  - Medium Elements (Cards, Images): `8px` (`rounded-lg`)
  - Large Elements (Bento grid items, Modals): `12px` (`rounded-xl`)
