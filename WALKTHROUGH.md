# Portfolio Build Walkthrough

## Overview

This document explains every section built for Ashiat Abdulkadir's portfolio website, including design decisions, component structure, and key implementation details.

---

## Build 1 — Hero Section (Initial)

**What was built:** A two-column hero with animated floating card on the right side.

**Layout:**
- Full viewport height (100svh)
- Two-column grid: text left (60%), visual element right (40%)
- Collapsed to single column below 1024px

**Content (left column):**
- Availability badge — green dot pill "Available for work"
- Headline: "I create **Seamless** experiences" with "Seamless" in accent color
- Sub-copy describing Ashiat's role and disciplines
- Two CTA buttons: "View Work" (primary) and "Get in Touch" (secondary)
- Discipline tags as small pills: UI/UX, Product Design, Web Design, Mobile Design

**Content (right column):**
- Animated floating card showing "4 case studies · Available for work"
- Subtle floating animation (y-axis oscillation)
- Perspective transform for depth

**Scroll indicator:**
- Bottom-center animated arrow with bounce
- Disappears after scrolling 100px

**Animations:** Staggered Framer Motion entrance — badge (0.1s), headline (0.2s), sub-copy (0.35s), CTA (0.45s), tags (0.55s)

**Why it was refactored:** The two-column layout with a decorative card felt less confident than desired. The brief called for the headline to "own the entire viewport."

---

## Build 2 — Hero Section (Refactored)

**What was built:** A single-column, cinematic hero where the headline dominates.

**Key changes from initial build:**

1. **Removed the two-column split** — no right-side decorative element, no floating card
2. **New headline:** "Turning complex ideas into **intuitive**, useful products."
   - No max-width constraint on the headline — it breathes across the full column
   - Content container capped at 900px
3. **Updated sub-copy:** "Product Designer. Web · Mobile · Design Systems · Development."
4. **Second CTA changed:** "Get in Touch" → "Download Resume"
5. **Badge text updated:** "Available for freelance work"
6. **Scroll indicator redesigned:** Thin vertical line (2px, 32px tall) with a downward chevron below it, pulsing opacity 1→0.3→1 on a 2s loop
7. **Scroll threshold adjusted:** Disappears at 80px instead of 100px

**Design philosophy:**
- The headline IS the hero — everything else supports it
- Single column forces the visitor's attention onto the value proposition
- Work section begins immediately below, creating momentum

**Component structure:**
```
Hero.jsx
  ├── Availability badge (motion.div, fade in 0.1s)
  ├── Headline h1 (motion.h1, fade up 0.2s)
  ├── Sub-copy p (motion.p, fade up 0.38s)
  ├── CTA row (motion.div, fade up 0.5s)
  └── Scroll indicator (motion.div, pulse animation)
```

---

## Build 3 — WorkGrid Section

**What was built:** A bento-style project grid with 4 case study cards.

**Layout:**
- 12-column CSS grid
- Row 1: Project 1 spans 7 cols (large), Project 2 spans 5 cols (small)
- Row 2: Project 3 spans 5 cols (small), Project 4 spans 7 cols (large)
- Asymmetric bento pattern creates visual interest
- Collapses to single column below 768px

**Projects (hardcoded data):**
1. **Multi-Tenant Revenue Management System** — large (16/9 aspect ratio)
   - Tags: Web Design, Web App, UX Design
2. **PayUp** — small (4/3 aspect ratio)
   - Tags: Web Design, Web App, UX Design
3. **Fless Website Redesign** — small (4/3 aspect ratio)
   - Tags: Web Design, UX Design
4. **DineHub** — large (16/9 aspect ratio)
   - Tags: Mobile Design, App Design, UX Design

**Card structure:**
```
Card (article)
  ├── Link (full-card clickable)
  │   ├── Image placeholder (70% height, bg var(--bg-elevated))
  │   │   └── Type label ("Web App" / "Mobile App")
  │   ├── Info area (30% height)
  │   │   ├── Title (Space Grotesk 600)
  │   │   └── Tag pills
  │   └── "View Project →" CTA (absolute positioned)
```

**Section header:**
- Label: "Selected Work" (uppercase, tracked out)
- Heading: "Projects that matter" (Space Grotesk 700)
- Subtext: "Case studies across web, mobile, and product design."
- Right-aligned "View all work →" link in accent color

**Hover states:**
- Card lifts 4px with 48px blur shadow
- Border brightens to var(--border-hover)
- "View Project →" fades in from below
- Tag pills switch to accent color and border

**Animations:**
- Section header fades up on scroll enter
- Cards stagger in with 100ms delay between each
- `once: true` on viewport — animations don't replay on scroll back

**External links:** All cards link to real URLs (Contra, personal sites, Behance) with `target="_blank"` and `rel="noopener noreferrer"`.

---

## Shared Patterns Across Builds

### CSS Variables
All colors use CSS variables defined in `index.css`:
- `--bg-primary`, `--bg-surface`, `--bg-elevated` — backgrounds
- `--text-primary`, `--text-secondary`, `--text-muted` — text hierarchy
- `--accent`, `--accent-hover` — brand blue
- `--border`, `--border-hover` — dividers and outlines
- `--radius-sm`, `--radius-md`, `--radius-lg` — border radii
- `--transition-fast`, `--transition-base`, `--transition-slow` — animation speeds
- `--space-1` through `--space-8` — spacing scale

### Animation Pattern
All Framer Motion animations use:
- `ease: [0.16, 1, 0.3, 1]` — a smooth spring-like curve
- Staggered delays so nothing animates simultaneously
- `whileInView` with `once: true` for scroll-triggered animations

### BEM Naming
All CSS uses BEM-style class names:
- Block: `hero`, `work-grid`
- Element: `hero__badge`, `work-grid__card`
- Modifier: `hero__btn--primary`, `work-grid__card--large`

---

## File Structure

```
src/
  components/
    Hero/
      Hero.jsx          # Refactored single-column hero
      Hero.css          # Hero styles + responsive breakpoints
    WorkGrid/
      WorkGrid.jsx      # Bento grid with 4 project cards
      WorkGrid.css      # Grid layout, card styles, hover states
    Nav/
      Nav.jsx           # Navigation (pre-built)
    ThemeToggle/
      ThemeToggle.jsx   # Theme toggle (pre-built)
  App.jsx               # Root component, theme state management
  index.css             # Global CSS variables, typography, base styles
  main.jsx              # React entry point
```
