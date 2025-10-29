# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Frontend Development
```bash
# Install dependencies (uses pnpm)
pnpm install

# Start development server (auto-installs deps, runs on Vite)
pnpm dev

# Build for production (includes TypeScript compilation)
pnpm build

# Build for production with production mode flag
pnpm build:prod

# Preview production build locally
pnpm preview

# Run ESLint for code quality
pnpm lint

# Full cleanup (removes node_modules, lock files, and pnpm store)
pnpm clean
```

### Supabase Backend
```bash
# Reset database (applies all migrations)
supabase db reset

# Deploy edge functions
supabase functions deploy

# Deploy specific function
supabase functions deploy <function-name>

# Create demo user with sample data
supabase functions invoke create-demo-user

# Create admin user
supabase functions invoke create-admin-user
```

**Note**: There is no dedicated `type-check` script. TypeScript checking happens during the `build` command via `tsc -b`.

## Architecture Overview

### Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design tokens (Modern Minimalism Premium)
- **UI Components**: Radix UI primitives + custom components
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Edge Functions)
- **Payments**: PayPal REST API for subscriptions
- **State Management**: React Context (AuthContext for user session/profile)
- **Routing**: React Router v6 with protected routes

### Design Philosophy
This is a **mobile-first fitness SaaS app** based on the Kinobody methodology:
- **Reverse Pyramid Training (RPT)**: Heavy weights, low reps (3-8), long rest periods (2-3 min)
- **Intermittent Fasting (IF)**: 14-18 hour fasting windows with optimized meal timing
- **Minimal Time Commitment**: 2-3 workouts per week maximum
- **Three Physique Archetypes**: Warrior (6-8% BF), Greek God (8-10% BF), Superhero (muscle building)

### Frontend Structure
```
src/
├── components/         # Reusable UI components (BottomNav, ErrorBoundary, etc.)
├── pages/              # Main application screens/routes
│   ├── LandingPage.tsx       # Public landing page
│   ├── LoginPage.tsx         # Authentication
│   ├── OnboardingPage.tsx    # User setup flow (<2 min)
│   ├── DashboardPage.tsx     # Daily command center
│   ├── WorkoutPage.tsx       # RPT workout tracking
│   ├── NutritionPage.tsx     # IF-aware meal logging
│   ├── ProgressPage.tsx      # Photo comparisons, charts
│   └── CommunityPage.tsx     # SHRED60 challenges, social
├── contexts/           # React Context providers
│   └── AuthContext.tsx       # User authentication & profile state
├── hooks/              # Custom React hooks
│   └── use-mobile.tsx        # Mobile breakpoint detection
├── lib/                # Utilities and configurations
│   └── supabase.ts           # Supabase client initialization
└── styles/             # Global CSS and Tailwind config
```

### Backend Structure
```
supabase/
├── functions/          # Serverless Edge Functions (Deno)
│   ├── paypal-subscription/        # PayPal subscription handling
│   ├── upload-progress-photo/      # Photo upload to storage
│   ├── create-demo-user/           # Demo account creation
│   └── create-admin-user/          # Admin account creation
├── migrations/         # Database schema migrations (versioned SQL)
└── tables/             # Table creation scripts (12 core tables)
    ├── user_profiles.sql           # User info + preferences
    ├── workout_sessions.sql        # Workout tracking
    ├── exercise_sets.sql           # Set-by-set data (RPT)
    ├── nutrition_logs.sql          # Daily food intake
    ├── progress_photos.sql         # Before/after storage
    ├── challenges.sql              # SHRED60 community challenges
    └── ... (6 more tables)
```

### Database Schema (Key Tables)
- **user_profiles**: Core user data, physique goals, fasting windows, onboarding status
- **workout_sessions**: Individual workout tracking with RPT methodology
- **exercise_sets**: Granular set data (weight, reps, RPE, rest timers)
- **nutrition_logs**: Daily calorie/protein tracking with IF meal timing
- **progress_photos**: Before/after photos with date stamps
- **challenges**: Community challenges (e.g., SHRED60 with prizes)

**Security**: All tables use **Row Level Security (RLS)** policies to isolate user data.

## Authentication Flow

### User Journey
1. **Landing Page** (`/`) → Public marketing page
2. **Login/Signup** (`/login`) → Supabase Auth (email/password)
3. **Onboarding** (`/onboarding`) → First-time user setup (protected route)
   - Physique goal selection (Warrior/Greek God/Superhero)
   - Body metrics (weight, height, age)
   - Activity level (2-day vs 3-day workout split)
   - Intermittent fasting setup (wake time, eating window)
4. **Dashboard** (`/dashboard`) → Main app after onboarding completion

### Protected Routes
All main app screens (`/dashboard`, `/workout`, `/nutrition`, `/progress`, `/community`) are wrapped in `<ProtectedRoute>`:
- Redirects to `/login` if no authenticated user
- Redirects to `/onboarding` if user profile missing or `onboarding_completed = false`
- Prevents access to `/onboarding` if user already completed it

### AuthContext API
```typescript
const { user, userProfile, loading, signIn, signUp, signOut, refreshProfile } = useAuth();

// user: Supabase User object (auth session)
// userProfile: user_profiles table row (goal, fasting times, etc.)
// refreshProfile(): Re-fetch profile data after updates
```

## Development Guidelines

### Component Patterns
- **Pages**: Full-screen components in `src/pages/`, handle data fetching and layout
- **Components**: Reusable UI in `src/components/`, should be presentational when possible
- **Contexts**: Global state (AuthContext is the primary one)
- **Hooks**: Shared logic (e.g., `use-mobile` for responsive design)

### Path Aliases
Use `@/` alias for imports (configured in `vite.config.ts` and `tsconfig.json`):
```typescript
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
```

### Styling Approach
- **Tailwind CSS**: Primary styling method with custom design tokens
- **Design System**: "Modern Minimalism Premium" (see `docs/design-specification.md`)
  - 90% neutral colors, 8% primary green (progress), 2% blue/orange (info/motivation)
  - Mobile-first: 56px touch targets, bottom tab navigation
  - 8-point grid spacing system
- **Dark Mode**: Variant support (system-aware + manual toggle)
- **Accessibility**: WCAG AA compliance target

### Supabase Integration
- **Client**: Initialized in `src/lib/supabase.ts` with hardcoded URL/anon key
- **Environment Variables**: App expects `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_PAYPAL_CLIENT_ID` (currently hardcoded in supabase.ts)
- **Edge Functions**: Written in Deno, deployed separately from frontend
- **Storage**: Progress photos, exercise videos, user avatars in Supabase Storage buckets

### Kinobody Methodology Integration
When adding features, reference these core principles:
- **RPT Workouts**: 
  - Heavy first set (4-6 reps), drop 10% weight for set 2, another 10% for set 3
  - 2-3 minute rest timers between heavy sets
  - "Stop 2 reps shy of failure" on top sets
- **Intermittent Fasting**:
  - 14-18 hour fasting windows
  - Meal timing: First meal (30% cals), Main meal (50% cals), Snack (20% cals)
  - Visual countdown/progress rings for fasting status
- **Engagement Loops**:
  - Daily streaks, milestone achievements
  - SHRED60 60-day transformation challenges with prizes
  - Before/after photo comparisons as primary motivation

## Important Documentation

### Design & Planning
- `docs/design-specification.md`: Complete UI/UX design system, color tokens, typography, component specs
- `docs/content-structure-plan.md`: App architecture, screen breakdowns, user flows
- `docs/kinobody_training_analysis.md`: RPT methodology, workout programs
- `docs/kinobody_nutrition_analysis.md`: IF protocols, meal timing, macro calculations
- `docs/kinobody_engagement_strategies.md`: Retention mechanics, community features

### Key Design Tokens
```json
{
  "colors": {
    "primary-500": "#22C55E",  // Green - progress/CTAs
    "primary-600": "#16A34A",  // CTA hover
    "blue-500": "#3B82F6",     // Info/links
    "orange-500": "#F97316",   // Motivation/streaks
    "neutral-50": "#FAFAFA",   // Page backgrounds
    "neutral-900": "#171717"   // Primary text
  },
  "spacing": {
    "touch-target": "56px",    // Mobile button height
    "card-padding": "24-32px", // Mobile card padding
    "section-gap": "48px"      // Screen section spacing
  }
}
```

## Testing & Quality

### Demo Credentials
- **Live URL**: https://56t15rpmaleh.space.minimax.io
- **Email**: demo@fitsimple.com
- **Password**: demo123

### Testing Strategy
- Use demo account to verify auth flows
- Test mobile-first (320-428px viewport priority)
- Validate 56px touch targets on all interactive elements
- Check onboarding flow completes in <2 minutes

## Subscription & Monetization

### Pricing Tiers
- **Free Tier**: 30-day trial with full access
- **Premium**: $9.99/month recurring (PayPal)
- **Lifetime**: $199 one-time payment

### PayPal Integration
- Subscription management via `supabase/functions/paypal-subscription/`
- Edge function handles subscription webhooks and status updates

## Common Gotchas

1. **Supabase Credentials**: Currently hardcoded in `src/lib/supabase.ts`. For production, move to `.env.local` with `VITE_*` prefix.
2. **TypeScript Checking**: No separate `type-check` command; happens during `pnpm build`.
3. **Protected Routes**: Always check `userProfile.onboarding_completed` before allowing access to main app screens.
4. **Mobile-First**: Design breakpoints prioritize 320-428px. Test on mobile viewports first.
5. **RLS Policies**: All Supabase queries filtered by `auth.uid()`. Test with different users to avoid data leakage.
6. **Vite Caching**: If build issues occur, run `rm -rf node_modules/.vite-temp` before rebuilding.

## Codebase Conventions

- **Package Manager**: pnpm (not npm/yarn)
- **TypeScript**: Strict mode enabled
- **File Naming**: PascalCase for components (`.tsx`), camelCase for utilities (`.ts`)
- **Imports**: Use `@/` alias for src paths
- **Components**: Prefer functional components with hooks over class components
- **State**: Use AuthContext for global auth state; local useState for component state
- **Async/Await**: Preferred over `.then()` chains for Supabase queries
