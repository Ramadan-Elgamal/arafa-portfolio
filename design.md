# Design System Documentation: Architecture Portfolio For Abdallah Arafa
**Version:** 1.0.0
**Last Updated:** April 2026

*Note: As specific brand guidelines were not provided, this document establishes a foundational design system based on modern architectural web standards—focusing on minimalism, structural grids, and high-contrast typography to let portfolio imagery take precedence.*

---

## 1. Design System Overview
**Philosophy:** Content-first, structural, and precise. The interface acts as a silent gallery. We rely on a monochromatic base with a single, earthy accent color to frame the architect's work without competing with it. 
**Core Principles:**
* **Invisible UI:** Interface elements should recede; photography and blueprints are the focal points.
* **Architectural Grid:** Strict adherence to alignment and proportions.
* **Tactile Interactions:** Snappy, deliberate hover states and transitions that mimic physical interactions.

---

## 2. Color Palette
The palette relies heavily on high-contrast neutrals to maintain a professional, blueprint-like aesthetic, using a corten steel-inspired terracotta for primary actions.

| Role | Color Name | Hex Value | RGB | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Background (Main)** | Pure White | `#FFFFFF` | `255, 255, 255` | Primary page backgrounds, card backgrounds. |
| **Background (Alt)** | Concrete Off-White | `#F4F4F4` | `244, 244, 244` | Secondary sections, alternating rows. |
| **Text (Primary)** | Charcoal Black | `#1A1A1A` | `26, 26, 26` | Headings, primary body copy, primary icons. |
| **Text (Secondary)** | Slate Grey | `#666666` | `102, 102, 102` | Meta text, project categories, disabled states. |
| **Accent / CTA** | Corten Terracotta | `#C25934` | `194, 89, 52` | Primary buttons, active links, focus rings. |
| **Accent (Hover)** | Deep Rust | `#9E4527` | `158, 69, 39` | Hover states for primary buttons/links. |
| **Border / Divider** | Light Grey | `#E0E0E0` | `224, 224, 224` | Section dividers, input borders, grid lines. |
| **State: Error** | Brick Red | `#D32F2F` | `211, 47, 47` | Form validation errors. |

---

## 3. Typography
Typography is highly structured. We use a geometric sans-serif for headings to evoke architectural drafting, paired with a highly legible neo-grotesque sans-serif for body copy.

**Typefaces:**
* **Headings:** `Syne`, sans-serif (Geometric, wide, structural)
* **Body:** `Inter`, sans-serif (Neutral, highly legible)

**Scale & Sizing (Base: 16px = 1rem):**

| Element | Font Family | Size (rem/px) | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero)** | Syne | 4.0rem (64px) | 700 (Bold) | 1.1 | -0.02em |
| **H2 (Section)** | Syne | 2.5rem (40px) | 600 (Semi) | 1.2 | -0.01em |
| **H3 (Card)** | Syne | 1.5rem (24px) | 600 (Semi) | 1.3 | 0 |
| **Body (Large)** | Inter | 1.125rem (18px) | 400 (Regular)| 1.6 | 0 |
| **Body (Default)**| Inter | 1.0rem (16px) | 400 (Regular)| 1.6 | 0 |
| **Button / Nav** | Inter | 0.875rem (14px) | 500 (Medium) | 1.0 | +0.05em |
| **Meta / Small** | Inter | 0.75rem (12px) | 400 (Regular)| 1.4 | +0.02em |

*Mobile Scaling:* H1 drops to `2.5rem` (40px), H2 drops to `2.0rem` (32px). Body text remains `1rem` (16px) for legibility.

---

## 4. Spacing & Layout
The layout uses a strict 8-point grid system to maintain vertical and horizontal rhythm.

**Grid System:**
* **Max-width:** `1440px` (centered)
* **Desktop:** 12 columns, `24px` gutter, `64px` margins.
* **Tablet:** 8 columns, `16px` gutter, `32px` margins.
* **Mobile:** 4 columns, `16px` gutter, `16px` margins.

**Spacing Scale (Variables):**
* `space-xs`: 8px (Component internals, e.g., icon to text)
* `space-sm`: 16px (Card padding, form field spacing)
* `space-md`: 32px (Margin between typography elements)
* `space-lg`: 64px (Margin between intra-page sections)
* `space-xl`: 120px (Margin between major page blocks)

**Breakpoints:**
* `sm`: 480px (Mobile Landscape)
* `md`: 768px (Tablet)
* `lg`: 1024px (Desktop)
* `xl`: 1440px (Large Desktop)

---

## 5. Components

### 5.1 Buttons
* **Primary Button:** Solid background. 
    * *Default:* Background `#1A1A1A`, Text `#FFFFFF`, Padding `16px 32px`.
    * *Hover:* Background `#C25934`, transition `0.3s ease-in-out`.
    * *Disabled:* Background `#E0E0E0`, Text `#666666`, cursor `not-allowed`.
* **Secondary Button:** Outlined.
    * *Default:* Border `1px solid #1A1A1A`, Text `#1A1A1A`, Background `transparent`.
    * *Hover:* Background `#F4F4F4`.
* **Text Link / Tertiary:** * *Default:* Text `#1A1A1A`, `border-bottom: 1px solid #C25934`.
    * *Hover:* Text `#C25934`.

### 5.2 Project Cards (Portfolio)
* **Structure:** Image wrapper (relative positioning) with absolute positioning for the text overlay.
* **Image Behavior:** `object-fit: cover`. `aspect-ratio` varies by masonry layout requirement (e.g., 1:1, 4:3, 3:4).
* **Interaction (Desktop):** * *Default:* Image only. 
    * *Hover:* Black gradient overlay (`linear-gradient(to top, rgba(0,0,0,0.8), transparent)`) fades in. Text translates slightly up (`translateY(-8px)`) into view.
* **Mobile Note:** Hover state is disabled. Meta text is persistently visible below the image.

### 5.3 Form Inputs (Contact Page)
* **Default State:** `border-bottom: 1px solid #1A1A1A`, no background, padding `12px 0`. Label rests inside the input field.
* **Focus State:** Border thickens to `2px solid #C25934`. Label floats above the input (Material Design style).
* **Error State:** Border becomes `2px solid #D32F2F`. Red error message appears 8px below the input.

### 5.4 Filter Pills (Portfolio Navigation)
* **Default:** `border-radius: 99px`, border `1px solid #E0E0E0`, Text `#666666`, padding `8px 24px`.
* **Active/Selected:** Background `#1A1A1A`, Text `#FFFFFF`, border `1px solid #1A1A1A`.

---

## 6. Patterns

* **Header Navigation:** The header is sticky. On scroll down, it transitions from transparent to a solid `#FFFFFF` background with a subtle drop shadow (`box-shadow: 0 4px 12px rgba(0,0,0,0.05)`) to ensure legibility over project images.
* **Image Loading:** All high-resolution images must use a "blur-up" loading pattern. A low-res base64 placeholder is shown until the full WebP image is loaded to prevent layout shift (CLS).
* **Process Timeline:** Vertical lines connecting process steps (Services page) use `#E0E0E0`. On scroll, the line "fills" with `#1A1A1A` to track the user's reading progress.

---

## 7. Accessibility Notes (a11y)

* **Color Contrast:** The primary text (`#1A1A1A`) on background (`#FFFFFF`) yields a contrast ratio of 16.5:1, passing WCAG AAA. Accent color (`#C25934`) on white yields 4.5:1, passing WCAG AA for normal text.
* **Focus Management:** All interactive elements (links, buttons, form fields) must have a clearly visible focus ring. Do not rely solely on color changes. Use `outline: 2px solid #C25934; outline-offset: 2px;` for keyboard navigation.
* **Semantic HTML:** * Use `<nav>` for main and footer navigation.
    * Use `<article>` for individual project cards.
    * Ensure absolute logical heading structures (H1 -> H2 -> H3) with no skipped levels.
* **Aria Labels:** Social media icons and mobile hamburger menus must include `aria-label` attributes indicating their function.

---

## 8. Asset Guidelines

* **Photography:** * Format: `WebP` with `JPEG` fallbacks.
    * Resolution: Export at 1.5x to 2x for Retina displays. Max width for hero images is `2880px`.
    * File Size: Hero images < `400KB`. Grid images < `150KB`.
* **Icons:**
    * Format: Inline `SVG` to allow color manipulation via CSS (`fill: currentColor`).
    * Grid: Designed on a `24x24px` viewBox.
    * Style: Line icons with a `1.5px` stroke weight to match the structural, blueprint-like aesthetic. Corners should be sharp (`stroke-linejoin: miter`) rather than rounded.
* **Logos:** Client/Trust logos must be single-color SVG (`#666666` or `#1A1A1A`) to prevent visual clutter.
*# Design System Documentation: Architecture Portfolio
**Version:** 1.0.0
**Last Updated:** April 2026

*Note: As specific brand guidelines were not provided, this document establishes a foundational design system based on modern architectural web standards—focusing on minimalism, structural grids, and high-contrast typography to let portfolio imagery take precedence.*

---

## 1. Design System Overview
**Philosophy:** Content-first, structural, and precise. The interface acts as a silent gallery. We rely on a monochromatic base with a single, earthy accent color to frame the architect's work without competing with it. 
**Core Principles:**
* **Invisible UI:** Interface elements should recede; photography and blueprints are the focal points.
* **Architectural Grid:** Strict adherence to alignment and proportions.
* **Tactile Interactions:** Snappy, deliberate hover states and transitions that mimic physical interactions.

---

## 2. Color Palette
The palette relies heavily on high-contrast neutrals to maintain a professional, blueprint-like aesthetic, using a corten steel-inspired terracotta for primary actions.

| Role | Color Name | Hex Value | RGB | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Background (Main)** | Pure White | `#FFFFFF` | `255, 255, 255` | Primary page backgrounds, card backgrounds. |
| **Background (Alt)** | Concrete Off-White | `#F4F4F4` | `244, 244, 244` | Secondary sections, alternating rows. |
| **Text (Primary)** | Charcoal Black | `#1A1A1A` | `26, 26, 26` | Headings, primary body copy, primary icons. |
| **Text (Secondary)** | Slate Grey | `#666666` | `102, 102, 102` | Meta text, project categories, disabled states. |
| **Accent / CTA** | Corten Terracotta | `#C25934` | `194, 89, 52` | Primary buttons, active links, focus rings. |
| **Accent (Hover)** | Deep Rust | `#9E4527` | `158, 69, 39` | Hover states for primary buttons/links. |
| **Border / Divider** | Light Grey | `#E0E0E0` | `224, 224, 224` | Section dividers, input borders, grid lines. |
| **State: Error** | Brick Red | `#D32F2F` | `211, 47, 47` | Form validation errors. |

---

## 3. Typography
Typography is highly structured. We use a geometric sans-serif for headings to evoke architectural drafting, paired with a highly legible neo-grotesque sans-serif for body copy.

**Typefaces:**
* **Headings:** `Syne`, sans-serif (Geometric, wide, structural)
* **Body:** `Inter`, sans-serif (Neutral, highly legible)

**Scale & Sizing (Base: 16px = 1rem):**

| Element | Font Family | Size (rem/px) | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero)** | Syne | 4.0rem (64px) | 700 (Bold) | 1.1 | -0.02em |
| **H2 (Section)** | Syne | 2.5rem (40px) | 600 (Semi) | 1.2 | -0.01em |
| **H3 (Card)** | Syne | 1.5rem (24px) | 600 (Semi) | 1.3 | 0 |
| **Body (Large)** | Inter | 1.125rem (18px) | 400 (Regular)| 1.6 | 0 |
| **Body (Default)**| Inter | 1.0rem (16px) | 400 (Regular)| 1.6 | 0 |
| **Button / Nav** | Inter | 0.875rem (14px) | 500 (Medium) | 1.0 | +0.05em |
| **Meta / Small** | Inter | 0.75rem (12px) | 400 (Regular)| 1.4 | +0.02em |

*Mobile Scaling:* H1 drops to `2.5rem` (40px), H2 drops to `2.0rem` (32px). Body text remains `1rem` (16px) for legibility.

---

## 4. Spacing & Layout
The layout uses a strict 8-point grid system to maintain vertical and horizontal rhythm.

**Grid System:**
* **Max-width:** `1440px` (centered)
* **Desktop:** 12 columns, `24px` gutter, `64px` margins.
* **Tablet:** 8 columns, `16px` gutter, `32px` margins.
* **Mobile:** 4 columns, `16px` gutter, `16px` margins.

**Spacing Scale (Variables):**
* `space-xs`: 8px (Component internals, e.g., icon to text)
* `space-sm`: 16px (Card padding, form field spacing)
* `space-md`: 32px (Margin between typography elements)
* `space-lg`: 64px (Margin between intra-page sections)
* `space-xl`: 120px (Margin between major page blocks)

**Breakpoints:**
* `sm`: 480px (Mobile Landscape)
* `md`: 768px (Tablet)
* `lg`: 1024px (Desktop)
* `xl`: 1440px (Large Desktop)

---

## 5. Components

### 5.1 Buttons
* **Primary Button:** Solid background. 
    * *Default:* Background `#1A1A1A`, Text `#FFFFFF`, Padding `16px 32px`.
    * *Hover:* Background `#C25934`, transition `0.3s ease-in-out`.
    * *Disabled:* Background `#E0E0E0`, Text `#666666`, cursor `not-allowed`.
* **Secondary Button:** Outlined.
    * *Default:* Border `1px solid #1A1A1A`, Text `#1A1A1A`, Background `transparent`.
    * *Hover:* Background `#F4F4F4`.
* **Text Link / Tertiary:** * *Default:* Text `#1A1A1A`, `border-bottom: 1px solid #C25934`.
    * *Hover:* Text `#C25934`.

### 5.2 Project Cards (Portfolio)
* **Structure:** Image wrapper (relative positioning) with absolute positioning for the text overlay.
* **Image Behavior:** `object-fit: cover`. `aspect-ratio` varies by masonry layout requirement (e.g., 1:1, 4:3, 3:4).
* **Interaction (Desktop):** * *Default:* Image only. 
    * *Hover:* Black gradient overlay (`linear-gradient(to top, rgba(0,0,0,0.8), transparent)`) fades in. Text translates slightly up (`translateY(-8px)`) into view.
* **Mobile Note:** Hover state is disabled. Meta text is persistently visible below the image.

### 5.3 Form Inputs (Contact Page)
* **Default State:** `border-bottom: 1px solid #1A1A1A`, no background, padding `12px 0`. Label rests inside the input field.
* **Focus State:** Border thickens to `2px solid #C25934`. Label floats above the input (Material Design style).
* **Error State:** Border becomes `2px solid #D32F2F`. Red error message appears 8px below the input.

### 5.4 Filter Pills (Portfolio Navigation)
* **Default:** `border-radius: 99px`, border `1px solid #E0E0E0`, Text `#666666`, padding `8px 24px`.
* **Active/Selected:** Background `#1A1A1A`, Text `#FFFFFF`, border `1px solid #1A1A1A`.

---

## 6. Patterns

* **Header Navigation:** The header is sticky. On scroll down, it transitions from transparent to a solid `#FFFFFF` background with a subtle drop shadow (`box-shadow: 0 4px 12px rgba(0,0,0,0.05)`) to ensure legibility over project images.
* **Image Loading:** All high-resolution images must use a "blur-up" loading pattern. A low-res base64 placeholder is shown until the full WebP image is loaded to prevent layout shift (CLS).
* **Process Timeline:** Vertical lines connecting process steps (Services page) use `#E0E0E0`. On scroll, the line "fills" with `#1A1A1A` to track the user's reading progress.

---

## 7. Accessibility Notes (a11y)

* **Color Contrast:** The primary text (`#1A1A1A`) on background (`#FFFFFF`) yields a contrast ratio of 16.5:1, passing WCAG AAA. Accent color (`#C25934`) on white yields 4.5:1, passing WCAG AA for normal text.
* **Focus Management:** All interactive elements (links, buttons, form fields) must have a clearly visible focus ring. Do not rely solely on color changes. Use `outline: 2px solid #C25934; outline-offset: 2px;` for keyboard navigation.
* **Semantic HTML:** * Use `<nav>` for main and footer navigation.
    * Use `<article>` for individual project cards.
    * Ensure absolute logical heading structures (H1 -> H2 -> H3) with no skipped levels.
* **Aria Labels:** Social media icons and mobile hamburger menus must include `aria-label` attributes indicating their function.

---

## 8. Asset Guidelines

* **Photography:** * Format: `WebP` with `JPEG` fallbacks.
    * Resolution: Export at 1.5x to 2x for Retina displays. Max width for hero images is `2880px`.
    * File Size: Hero images < `400KB`. Grid images < `150KB`.
* **Icons:**
    * Format: Inline `SVG` to allow color manipulation via CSS (`fill: currentColor`).
    * Grid: Designed on a `24x24px` viewBox.
    * Style: Line icons with a `1.5px` stroke weight to match the structural, blueprint-like aesthetic. Corners should be sharp (`stroke-linejoin: miter`) rather than rounded.
* **Logos:** Client/Trust logos must be single-color SVG (`#666666` or `#1A1A1A`) to prevent visual clutter.
*