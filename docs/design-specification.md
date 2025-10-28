# Design Specification - FitSimple Mobile App

**Version:** 1.0  
**Created:** 2025-10-29  
**Design System:** Modern Minimalism Premium (Mobile-First)  
**Target Devices:** iOS 13.4+, Android 8.0+  
**Primary Mode:** Light with Dark variant

---

## 1. Direction & Rationale

**Style:** Modern Minimalism Premium with mobile-first optimization for busy professionals.

**Essence:** FitSimple embodies professional restraint and purposeful simplicity. Every screen prioritizes essential actions—log workout, track meal, view progress—removing cognitive load through generous spacing (48-96px sections), 90% neutral palette, and micro-animations that provide instant feedback. The design mirrors Stripe's financial clarity and Notion's content hierarchy while adapting to thumb-driven mobile interactions. Light mode primary supports all-day use; dark mode variant accommodates evening workout sessions and late-night meal logging.

**Reference Examples:**
- Stripe Dashboard (financial clarity, card elevation)
- Notion Mobile (content hierarchy, clean forms)
- Headspace (wellness + minimalism, breathing room)
- Apple Fitness+ (workout tracking, progress rings)
- Strong App (workout logging, PR tracking)

---

## 2. Design Tokens

### 2.1 Color System

**Light Mode (Primary)**

| Token | Hex | Usage | WCAG Ratio |
|-------|-----|-------|------------|
| **Primary Brand (Green - Progress)** | | | |
| primary-50 | `#F0FDF4` | Hover backgrounds, success alerts | - |
| primary-100 | `#DCFCE7` | Light backgrounds, badges | - |
| primary-500 | `#22C55E` | Primary CTAs, progress indicators, success states | 3.2:1 ⚠️ (large text only) |
| primary-600 | `#16A34A` | CTA hover, active states | 4.6:1 ✅ AA |
| primary-900 | `#14532D` | Headings on light green backgrounds | 10.2:1 ✅ AAA |
| **Secondary (Blue - Calm)** | | | |
| blue-50 | `#EFF6FF` | Info backgrounds | - |
| blue-500 | `#3B82F6` | Links, informational icons | 4.6:1 ✅ AA |
| blue-600 | `#2563EB` | Link hover | 6.3:1 ✅ AA |
| **Accent (Orange - Motivation)** | | | |
| orange-50 | `#FFF7ED` | Warning backgrounds | - |
| orange-500 | `#F97316` | Motivation badges, streak counters | 3.4:1 ⚠️ (large text only) |
| orange-600 | `#EA580C` | Warning emphasis | 4.8:1 ✅ AA |
| **Neutrals (90% of UI)** | | | |
| neutral-50 | `#FAFAFA` | Page background (lightest) | - |
| neutral-100 | `#F5F5F5` | Card/surface background | - |
| neutral-200 | `#E5E5E5` | Borders, dividers | - |
| neutral-500 | `#A3A3A3` | Disabled text, placeholder | 3.9:1 ⚠️ (fails, use for disabled only) |
| neutral-700 | `#404040` | Secondary text, metadata | 8.6:1 ✅ AAA |
| neutral-900 | `#171717` | Primary text, headings | 16.5:1 ✅ AAA |
| **Semantic Colors** | | | |
| success-600 | `#16A34A` | Workout complete, goals achieved | 4.6:1 ✅ AA |
| error-600 | `#DC2626` | Form errors, warnings | 5.9:1 ✅ AA |
| warning-600 | `#EA580C` | Caution messages | 4.8:1 ✅ AA |
| info-600 | `#2563EB` | Tips, educational content | 6.3:1 ✅ AA |

**Dark Mode Variant**

| Token | Hex | Usage | WCAG Ratio (white text) |
|-------|-----|-------|------------------------|
| bg-primary | `#0A0A0A` | Main background | 19.3:1 ✅ AAA |
| bg-elevated | `#171717` | Cards, modals | 16.5:1 ✅ AAA |
| bg-hover | `#262626` | Interactive element hover | 13.1:1 ✅ AAA |
| border | `#404040` | Dividers, borders | - |
| text-primary | `#FAFAFA` | Headings, body text | 19.1:1 ✅ AAA |
| text-secondary | `#A3A3A3` | Metadata, captions | 3.8:1 (AA for large text) |

**Color Usage Rules:**
- 90% neutral (backgrounds, text, borders), 8% primary green (CTAs, progress), 2% blue/orange (info/motivation)
- Max 1 accent element per screen section (60-30-10 rule within modules)
- Primary green for all workout/progress CTAs, blue for educational links, orange for streaks/motivation
- Validate contrast: Body text uses neutral-900 (16.5:1), CTAs use primary-600 (4.6:1), large elements allow primary-500

---

### 2.2 Typography

**Font Family:**
```
Primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
Weights: Regular (400), Medium (500), Semibold (600), Bold (700)
```

**Mobile Type Scale (320-428px)**

| Token | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| hero | 40-48px | Bold 700 | 1.1 | -0.02em | Onboarding headlines, achievement modals |
| title | 32-36px | Bold 700 | 1.2 | -0.01em | Screen titles, section headers |
| subtitle | 24-28px | Semibold 600 | 1.3 | 0 | Card titles, subsections |
| body-large | 18-20px | Regular 400 | 1.6 | 0 | Intro paragraphs, feature descriptions |
| body | 16px | Regular 400 | 1.5 | 0 | Standard content, list items |
| small | 14px | Regular 400 | 1.5 | 0 | Metadata, helper text, captions |
| caption | 12px | Regular 400 | 1.4 | 0.01em | Timestamps, legal text, fine print |

**Tablet/Desktop Adjustments (768px+):**
- Hero: 56-64px
- Title: 40-48px
- Subtitle: 28-32px

**Readability:**
- Max line length: 60-75 characters (~320-380px at 16px on mobile)
- Body line-height: 1.5-1.6
- Heading line-height: 1.1-1.3 (tighter for impact)

---

### 2.3 Spacing System (8-Point Grid)

| Token | Value | Usage |
|-------|-------|-------|
| xs | 8px | Tight inline (icon + label), list item gaps |
| sm | 16px | Standard element spacing, form field gaps |
| md | 24px | Related group spacing, card internal sections |
| lg | 32px | Card padding (minimum), section internal |
| xl | 48px | Screen section spacing, modal padding |
| 2xl | 64px | Major section boundaries, hero padding |
| 3xl | 96px | Dramatic spacing (rare, desktop only) |

**Mobile Spacing Adjustments:**
- Reduce desktop spacing by 25-40%: 64px → 40-48px, 96px → 64px
- Card padding: 24-32px mobile, 32-48px tablet+
- Touch target spacing: Minimum 8px between tappable elements

---

### 2.4 Additional Tokens

**Border Radius:**

| Token | Value | Usage |
|-------|-------|-------|
| sm | 8px | Small badges, tags |
| md | 12px | Buttons, input fields |
| lg | 16px | Cards, modals |
| xl | 24px | Bottom sheets, large containers |
| full | 9999px | Pills, circular avatars |

**Shadows:**

```
card: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)
card-hover: 0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)
modal: 0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04)
```

**Animation Durations:**

| Token | Value | Usage |
|-------|-------|-------|
| fast | 200ms | Button clicks, checkbox toggles |
| standard | 250ms | Most transitions, hover states |
| slow | 300ms | Modals, drawers, page transitions |

---

## 3. Component Specifications

### 3.1 Primary Button (CTA)

**Structure:**
- Height: 56px (mobile), 48px (desktop)
- Padding: 24px horizontal, 16px vertical
- Border radius: 12px
- Font: Semibold 600, 16px
- Min width: 120px (prevent narrow buttons)

**Tokens:**
- Background: `primary-600` (Green #16A34A)
- Text: `#FFFFFF`
- Hover: Darken to `primary-700`, lift -2px, scale(1.02)
- Active: `primary-800`, scale(0.98)
- Disabled: `neutral-200` background, `neutral-500` text

**States:**
- Default: Solid green, white text, subtle shadow
- Hover/Press: 250ms transition, translateY(-2px), scale(1.02)
- Loading: Spinner replaces text, button stays full width
- Disabled: Reduced opacity (0.5), no pointer events

**Note:** Use sparingly—1 primary CTA per screen max (e.g., "Start Workout", "Log Meal", "Complete Check-In").

---

### 3.2 Secondary Button

**Structure:** Same as primary button

**Tokens:**
- Background: `transparent` or `neutral-100`
- Border: 2px solid `neutral-200`
- Text: `neutral-900`
- Hover: Background `neutral-100`, border `neutral-300`

**Usage:** Alternative actions, "Cancel", "Skip", secondary navigation.

---

### 3.3 Input Field (Text/Number)

**Structure:**
- Height: 56px
- Padding: 16px horizontal
- Border radius: 12px
- Font: Regular 400, 16px (prevents iOS zoom on focus)

**Tokens:**
- Background: `#FFFFFF` (light), `bg-elevated` (dark)
- Border: 1px solid `neutral-200`, focus: 2px `primary-500` ring (no border jump via box-shadow)
- Text: `neutral-900`
- Placeholder: `neutral-500`

**States:**
- Default: Subtle border, white background
- Focus: 2px green ring, remove default border
- Error: Red ring (`error-600`), helper text below in red
- Disabled: `neutral-100` background, `neutral-500` text

**Note:** Label above input (14px, semibold 600, neutral-700), helper text below (12px, neutral-500).

---

### 3.4 Card (Surface Container)

**Structure:**
- Padding: 32px (mobile), 48px (tablet+)
- Border radius: 16px
- Background: `#FFFFFF` or `neutral-100` (≥5% lightness contrast from page)
- Border: Optional 1px `neutral-200`

**Tokens:**
- Background: `#FFFFFF` (light), `bg-elevated` (dark)
- Shadow: `card` (default), `card-hover` (interactive cards)
- Text: `neutral-900` (headings), `neutral-700` (body)

**Interactive Card (e.g., Workout Card, Challenge Card):**
- Hover: Lift translateY(-4px), shadow upgrade to `card-hover`, scale(1.02)
- Transition: 250ms ease-out
- Active state: Scale(0.98)

**Note:** Cards float on surface—ensure page background is `neutral-50` and cards are `#FFFFFF` for depth perception.

---

### 3.5 Progress Ring (Macro Tracker, Fasting Window)

**Structure:**
- Diameter: 120-160px (mobile), 180-200px (tablet)
- Stroke width: 12-16px
- Ring colors: Primary green for calories/progress, blue for protein, orange for streaks

**Tokens:**
- Active ring: `primary-600` (green), `blue-500`, or `orange-500`
- Background ring: `neutral-200` (light), `neutral-700` (dark)
- Center text: Large number (32-40px bold), label below (14px regular)

**Animation:**
- On load: Animate stroke-dashoffset from 100% to actual percentage over 600ms ease-out
- Pulse on milestone: Scale(1.1) → scale(1) over 400ms when goal reached

**Usage:** Dashboard macro rings, fasting countdown timer, workout completion percentage.

---

### 3.6 Bottom Tab Navigation

**Structure:**
- Height: 72px (includes safe area inset)
- Icons: 24px (outline style, 2px stroke)
- Labels: 12px, medium 500
- Active indicator: 4px height bar above icon OR fill icon with primary color

**Tokens:**
- Background: `#FFFFFF` with blur (light), `bg-elevated` with blur (dark)
- Active: `primary-600` (green), bold label
- Inactive: `neutral-500`, regular label
- Shadow: Subtle top shadow (inset style)

**Items (5 max):**
1. Dashboard (home icon)
2. Workout (dumbbell icon)
3. Nutrition (fork/knife icon)
4. Progress (chart icon)
5. Community (people icon)

**Touch Target:** 56px height (icon + label area), 48px width minimum, 8px gap between items.

---

## 4. Layout Patterns & Screen Architecture

### 4.1 Mobile App Layout Principles

**Screen Structure:**
```
┌─────────────────────┐
│  Header (64-80px)   │ ← Screen title, back button, actions
├─────────────────────┤
│                     │
│  Content Area       │ ← Scrollable, 16-24px horizontal padding
│  (Safe area inset)  │
│                     │
├─────────────────────┤
│  Bottom Tab (72px)  │ ← Fixed navigation
└─────────────────────┘
```

**Safe Area Handling:**
- Top: Status bar + 16px padding
- Bottom: Tab bar + home indicator (34px iOS)
- Sides: 16-24px horizontal padding (prevents edge clipping)

---

### 4.2 Screen-Specific Patterns

**Onboarding Flow (6 Steps):**
- Layout: Centered content, max-width 400px
- Progression: 48-56px headline, 16-24px body, large CTA (56px), progress dots at top
- Navigation: "Back" button top-left, "Skip" top-right (steps 1-4 only)
- Spacing: 64px vertical between sections, 24px between form fields

**Dashboard (Home):**
- Hero: Daily summary cards (2×2 grid, 160px height each, 16px gap)
- Fasting Ring: 160px diameter, centered horizontally, 32px margin
- Today's Workout: Full-width card, 24px from ring
- Quick Actions: 2×2 grid, 56px height buttons, 12px gap
- Section gaps: 48px vertical between major sections

**Workout Interface:**
- Active Exercise: Full-width card at top (sticky), 32px padding, exercise name (24px bold), sets/reps (16px)
- Exercise List: Scrollable below, collapsed cards (80px height), expand to show form cues
- Rest Timer: Full-screen modal overlay, 200px countdown number, "Skip Rest" button below
- Set Logger: Bottom sheet with weight/reps inputs, "Log Set" primary CTA

**Nutrition Tracking:**
- Fasting Timeline: Horizontal scroll, 120px height, visual blocks for fasting/eating windows
- Macro Rings: 2 rings side-by-side (120px each, 24px gap), calories left, protein right
- Meal List: Vertical cards, 100px height, meal name, calories/protein, "+Add" button
- Quick Log: Bottom sheet with 4 options (voice, barcode, photo, manual), 64px button height

**Progress Hub:**
- Photo Comparison: Full-width before/after slider, 320-400px height, swipe gesture
- Charts: Line graphs (weight, waist), 240px height, 32px margin
- Strength Cards: 3-column grid (tablet), 1-column (mobile), sparkline charts, PR badge
- Check-In Form: Vertical stepper, 56px inputs, "Save Progress" CTA at bottom

---

### 4.3 Responsive Breakpoints

```
Mobile:     320-767px   (Primary target)
Tablet:     768-1023px  (Landscape layouts, 2-column grids)
Desktop:    1024px+     (Web companion app, optional)
```

**Adaptation Rules:**
- Mobile: 1-column, 16-24px padding, 56px touch targets
- Tablet: 2-column grids, 32-48px padding, 48px touch targets
- Desktop: Max-width 1200px centered, 48px touch targets, mouse hover states

**Touch Targets:**
- Minimum: 44×44px (Apple HIG)
- Preferred: 48×48px (FitSimple standard)
- Spacing: 8px minimum between tappable elements

---

### 4.4 Modal & Overlay Patterns

**Bottom Sheet (Exercise Video, Meal Logger):**
- Handle: 4px height, 36px width, 8px radius, `neutral-300`, centered top
- Max height: 90% viewport, scrollable content
- Background: `#FFFFFF` (light), `bg-elevated` (dark)
- Backdrop: rgba(0,0,0,0.5) blur(8px)

**Full-Screen Modal (Rest Timer, Achievement):**
- Overlay: Full viewport, centered content
- Backdrop: rgba(0,0,0,0.7) blur(12px)
- Close: "×" button top-right, 44×44px touch target
- Animation: Fade + scale(0.95 → 1) over 300ms

**Toast Notifications:**
- Position: Top center, 16px from status bar
- Size: Auto-width (max 360px), 56px height, 12px radius
- Duration: 3-4 seconds, swipe up to dismiss
- Types: Success (green), error (red), info (blue), warning (orange)

---

## 5. Interaction & Animation

### 5.1 Animation Standards

**Durations:**
- Fast: 200ms (button clicks, toggles, checkboxes)
- Standard: 250ms (hover states, card interactions, transitions)
- Slow: 300ms (modals, bottom sheets, screen transitions)
- Luxury: 400ms (achievement celebrations, milestone animations)

**Easing:**
- Default: `ease-out` (90% of cases - natural deceleration)
- Smooth: `ease-in-out` (modals, drawers - elegant entry/exit)
- Never: `linear` (feels robotic)

**Performance Rule (GPU-Accelerated Only):**
```
✅ transform:  translateX/Y/Z, scale, rotate
✅ opacity:    fade effects
❌ width, height, margin, padding, top, left (causes reflow)
```

---

### 5.2 Micro-Interactions

**Button Press:**
- Hover: translateY(-2px) + scale(1.02) + shadow increase (250ms ease-out)
- Active: scale(0.98) (100ms)
- Ripple: Material-style ripple from touch point (300ms)

**Card Interaction:**
- Hover: translateY(-4px) + shadow upgrade + scale(1.02) (250ms)
- Tap: scale(0.98) (100ms), then navigate

**Input Focus:**
- Ring: 2px `primary-500` ring fades in (200ms)
- Label: Color shift to `primary-600`, slight scale(1.05) (200ms)

**Progress Ring Animation:**
- On load: Stroke-dashoffset animates 100% → actual percentage (600ms ease-out)
- Milestone: Pulse scale(1.1 → 1) + glow effect (400ms)

**Tab Navigation:**
- Switch: Icon cross-fade + label color shift (250ms)
- Active indicator: Slide from old tab to new (300ms ease-in-out)

---

### 5.3 Page Transitions

**Screen Navigation (Bottom Tab):**
- Fade: Opacity 0 → 1 (300ms ease-out)
- Slide: translateY(20px) → 0 + opacity (300ms, stagger elements by 50ms)

**Modal Entry/Exit:**
- Entry: Scale(0.95 → 1) + opacity 0 → 1 + backdrop blur (300ms ease-out)
- Exit: Scale(1 → 0.95) + opacity 1 → 0 (250ms ease-in)

**Bottom Sheet:**
- Swipe up: translateY(100% → 0) + backdrop fade (300ms ease-out)
- Dismiss: translateY(0 → 100%) or swipe down gesture (250ms ease-in)

---

### 5.4 Notification & Alert Animations

**Toast Slide-In:**
- Entry: translateY(-100px) → 0 + opacity 0 → 1 (300ms ease-out)
- Exit: translateY(0 → -100px) + opacity 1 → 0 (250ms ease-in) after 3s

**Achievement Modal:**
- Entry: Scale(0.8 → 1.1 → 1) bounce effect + confetti animation (600ms)
- Badge: Rotate(0 → 360deg) + scale pulse (800ms)

**Streak Counter:**
- Increment: Number scale(1 → 1.2 → 1) + color flash `orange-500` (400ms)

---

### 5.5 Reduced Motion Support

**Respect User Preferences:**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Fallbacks:**
- Replace scale/translate with simple opacity fades
- Remove bounce/spring effects
- Disable confetti/particle animations
- Keep functional animations (progress rings) but reduce duration to 100ms

---

## 6. Dark Mode Specifications

**Activation:**
- Automatic: Respect system preference (`prefers-color-scheme: dark`)
- Manual toggle: Settings screen, persist preference

**Color Adjustments (Dark Mode):**
- Page background: `#0A0A0A` (near-black for OLED)
- Elevated surfaces: `#171717` (cards, modals)
- Text: `#FAFAFA` (primary), `#A3A3A3` (secondary)
- Primary green: Slightly lighter `#22C55E` (better contrast on dark)
- Borders: `#404040` (subtle but visible)

**Shadow Adjustments:**
- Reduce shadow intensity by 50% (less depth needed in dark mode)
- Add subtle highlight borders: 1px rgba(255,255,255,0.1) on card tops

**Image Treatment:**
- Reduce image brightness by 10-15% (less glare)
- Add subtle overlay: rgba(0,0,0,0.2) on hero images

---

## 7. Visual Design Checklist

**Mandatory Elements:**
✅ 48-96px spacing between major screen sections  
✅ 32-48px card padding (minimum 24px mobile)  
✅ 90% neutral, 10% accent color distribution  
✅ Cards float with ≥5% lightness contrast from background  
✅ 56px touch targets on mobile (minimum 44px)  
✅ WCAG AA contrast for body text (≥4.5:1)  
✅ Micro-animations on all interactive elements  
✅ 12-16px border radius consistently  
✅ Transform/opacity animations only (GPU-accelerated)  
✅ Dark mode support with system preference respect  

**Forbidden Anti-Patterns:**
❌ Emojis as UI icons (use SVG: Lucide, Heroicons, Phosphor)  
❌ Gradients on backgrounds or buttons (solid colors only)  
❌ Neon/fluorescent accent colors (#00FF00, #FF00FF)  
❌ Touch targets <44px or <8px spacing between targets  
❌ Animating width/height/margin/padding (causes reflow)  
❌ Flat single-color UI (needs surface depth with shadows)  
❌ Card padding <24px (feels cramped on mobile)  

---

**Document Version:** 1.0  
**Word Count:** ~2,950 words  
**Created:** 2025-10-29  
**Design System:** Modern Minimalism Premium (Mobile-First)  
**Target:** FitSimple - Minimalist Fitness SaaS App
