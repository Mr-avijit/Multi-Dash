# 🎨 User Profile Page — UI Improvement Prompt

## Overview
This prompt describes a redesigned **User Profile Page** that elevates the original flat, generic layout into a polished, modern experience with strong visual hierarchy, depth, and personality.

---

## Design Direction

**Aesthetic**: Luxury / Editorial — dark glass morphism with warm amber accents  
**Tone**: Premium, confident, modern  
**Memorable element**: Frosted glass cards over a rich dark mesh gradient background with subtle animated grain

---

## Prompt

> Design a premium **User Profile Page** with the following specifications:
>
> ### Layout
> - Full-page dark background using a deep navy-to-charcoal mesh gradient (`#0a0e1a` → `#12192e`)
> - Subtle animated grain/noise texture overlay for depth
> - Centered content container, max-width `900px`, with generous vertical padding
> - Breadcrumb navigation at the top in muted light text
>
> ### Hero / Profile Header Card
> - Large frosted glass card (`backdrop-filter: blur(20px)`, semi-transparent white border)
> - Wide banner area at the top of the card with a soft gradient shimmer (amber/gold tones)
> - Avatar: large circular photo placeholder (96px), white ring border, green online dot indicator
> - Username in a bold serif display font (e.g., **Playfair Display** or **DM Serif Display**)
> - "PRO PLAN" badge: pill shape with amber/gold gradient and dark text
> - "Premium User" subtitle in soft muted text
> - Joined date with calendar icon
> - Action buttons: primary dark pill button ("Edit Profile"), secondary ghost "..." options button
>
> ### Stats Row (inside About card)
> - Frosted glass card below the hero
> - 4 stats in a horizontal grid: **Total Sales**, **Projects**, **Followers**, **Rating**
> - Stat labels in all-caps small muted text
> - Stat values in large bold numbers with amber accent color for highlights
> - Thin vertical dividers between stats
>
> ### Skills Card
> - Frosted glass card with `SKILLS` header and a small amber icon
> - Tags rendered as pill chips: dark background, amber/warm border, light text
> - Smooth hover state: chip glows softly with amber hue
>
> ### Contact Card
> - Smaller frosted glass card (right column or below)
> - Email row: envelope icon + label + value
> - Website row: link icon + label + clickable blue-tinted value
> - Both rows separated by a subtle divider line
>
> ### Social Card
> - Frosted glass card with `SOCIAL` header and colorful icon
> - Social links as rows with platform icons (GitHub, Twitter, LinkedIn, etc.)
> - Hover: row highlights with soft amber glow
>
> ### Typography
> - Display/headings: **Playfair Display** (serif, elegant)
> - Body/UI text: **DM Sans** or **Outfit** (clean, modern sans-serif)
> - Font scale: clear hierarchy from 28px hero name → 11px labels
>
> ### Color Palette
> | Token | Value |
> |-------|-------|
> | Background | `#0a0e1a` |
> | Surface (glass) | `rgba(255,255,255,0.05)` |
> | Border | `rgba(255,255,255,0.10)` |
> | Text Primary | `#f0f2f8` |
> | Text Muted | `#7a8499` |
> | Accent (amber) | `#f0a500` |
> | Accent Glow | `rgba(240,165,0,0.15)` |
> | Online Green | `#22c55e` |
> | Link Blue | `#60a5fa` |
>
> ### Motion & Interactions
> - Page load: cards fade + slide up with staggered `animation-delay`
> - Avatar: subtle ring pulse animation on hover
> - Stat numbers: count-up animation on mount
> - Skill chips: scale + glow on hover (`transform: scale(1.05)`)
> - Buttons: smooth background transition + subtle lift shadow on hover
>
> ### Accessibility
> - All interactive elements keyboard-focusable with visible focus rings
> - Sufficient contrast ratios (WCAG AA) for all text/background pairs
> - `aria-label` on icon-only buttons

---

## Key Improvements Over Original

| Original | Improved |
|----------|----------|
| Flat white/light gray background | Rich dark mesh gradient with depth |
| Generic card borders | Frosted glass with blur + transparency |
| System sans-serif fonts | Playfair Display + DM Sans pairing |
| No motion | Staggered reveal + micro-interactions |
| Weak visual hierarchy | Clear typographic scale + amber accents |
| Disconnected sections | Cohesive glass-card system |
| Muted, forgettable palette | Dark luxury palette with warm amber accents |
| Static skill chips | Interactive glowing chips |

---

*Use this prompt with any AI design tool (v0, Lovable, Bolt) or pass to a frontend developer as a design spec.*