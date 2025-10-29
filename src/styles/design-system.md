# FitSimple Design System

## Design Principles

### 1. Minimalist Aesthetic
- Emphasize "less is more" philosophy
- Remove cognitive load through generous spacing
- Focus on essential actions only
- Clean, focused UI with intuitive interactions

### 2. Professional Restraint
- Use 90% neutral palette with strategic accent colors
- Maintain consistent spacing and typography
- Avoid visual clutter or excessive decoration
- Purposeful simplicity in all interactions

### 3. Mobile-First Approach
- Optimize for thumb-driven mobile interactions
- 48px minimum touch targets as standard
- Responsive design that scales gracefully to desktop
- Prioritize mobile experience without compromising desktop

## Color Tokens

### Primary Colors
- `primary-50`: #F0FDF4 (Very light green)
- `primary-100`: #DCFCE7 (Light green)
- `primary-500`: #22C55E (Base green)
- `primary-600`: #16A34A (Dark green)
- `primary-700`: #15803D (Darker green)
- `primary-900`: #14532D (Darkest green)

### Secondary Colors
- `secondary-50`: #EFF6FF (Light blue)
- `secondary-500`: #3B82F6 (Base blue)
- `secondary-600`: #2563EB (Dark blue)

### Neutral Colors
- `neutral-50`: #FAFAFA (Very light gray)
- `neutral-100`: #F5F5F5 (Light gray)
- `neutral-200`: #E5E5E5 (Light-medium gray)
- `neutral-300`: #D4D4D4 (Medium gray)
- `neutral-500`: #A3A3A3 (Medium gray)
- `neutral-700`: #404040 (Dark-medium gray)
- `neutral-900`: #171717 (Dark gray - almost black)

### Semantic Colors
- `success`: #16A34A (Green for positive actions)
- `error`: #DC2626 (Red for errors)
- `warning`: #EA580C (Orange for warnings)
- `info`: #2563EB (Blue for information)

## Typography Tokens

### Font Family
- Primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

### Font Sizes
- `hero`: 40px (Mobile: 40-48px, Tablet: 56-64px)
- `title`: 32px (Mobile: 32-36px, Tablet: 40-48px)
- `subtitle`: 24px (Mobile: 24-28px)
- `body-large`: 18px
- `body`: 16px
- `small`: 14px
- `caption`: 12px

### Font Weights
- `regular`: 400
- `medium`: 500
- `semibold`: 600
- `bold`: 700

### Line Heights
- `tight`: 1.1 (Hero, headlines)
- `snug`: 1.2 (Titles)
- `normal`: 1.3 (Subtitles)
- `relaxed`: 1.5 (Body text)
- `loose`: 1.6 (Body large)

## Spacing Tokens

### Spacing Scale
- `xs`: 8px
- `sm`: 16px
- `md`: 24px
- `lg`: 32px
- `xl`: 48px
- `2xl`: 64px
- `3xl`: 96px

## Component Tokens

### Button Component
- Height: 56px (Mobile), 48px (Desktop)
- PaddingX: 24px
- PaddingY: 16px
- BorderRadius: 12px
- FontSize: 16px
- FontWeight: 600

### Input Component
- Height: 56px
- PaddingX: 16px
- BorderRadius: 12px
- FontSize: 16px
- BorderWidth: 1px
- FocusRingWidth: 2px

### Card Component
- PaddingMobile: 32px
- PaddingDesktop: 48px
- BorderRadius: 16px
- BorderWidth: 1px

### Navigation Component
- Height: 72px (Includes safe area)
- IconSize: 24px
- FontSize: 12px
- FontWeight: 500

### Touch Target
- Minimum: 44px (Apple HIG)
- Preferred: 48px (FitSimple standard)
- Spacing: 8px (Between targets)

## Animation Tokens

### Durations
- `fast`: 200ms
- `standard`: 250ms
- `slow`: 300ms
- `luxury`: 400ms

### Easings
- `default`: ease-out
- `smooth`: ease-in-out

## Design Rules

### 1. Consistent Spacing
- Use spacing tokens consistently throughout the application
- Maintain vertical rhythm with consistent spacing
- Use multiples of spacing tokens for complex layouts

### 2. Type Scale
- Maintain hierarchy with appropriate font sizes
- Use consistent line heights for readability
- Apply appropriate font weights for emphasis

### 3. Color Usage
- Use primary colors for main actions and highlights
- Use neutral colors for backgrounds and text
- Apply semantic colors consistently for feedback

### 4. Component Consistency
- Apply component tokens to all UI elements
- Maintain consistent interactions across the application
- Use the same touch target sizes throughout

## Accessibility Standards

### Contrast Ratios
- Maintain WCAG AA compliance (4.5:1 for normal text, 3:1 for large text)
- Ensure text is readable against backgrounds

### Touch Targets
- Minimum 48px touch targets for interactive elements
- Adequate spacing between interactive elements

### Focus Indicators
- Visible focus indicators for keyboard navigation
- Clear distinction between focus and hover states