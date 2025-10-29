# AI Development Rules - FitSimple App

## Tech Stack Overview

- **React 18** with TypeScript for component-based UI development
- **Vite** as the build tool and development server
- **Tailwind CSS** for styling with custom design tokens (Modern Minimalism Premium)
- **Supabase** for backend services (PostgreSQL, Auth, Storage, Edge Functions)
- **React Router v6** for client-side routing and navigation

## Library Usage Rules

### UI Components & Styling
- **Use shadcn/ui components** as the primary UI library (already installed)
- **Lucide React** for all icons (already installed)
- **Tailwind CSS** for all styling - no inline styles or CSS-in-JS
- Follow the design tokens in `docs/design-specification.md` for colors, spacing, and typography
- Mobile-first responsive design with breakpoints: 320-767px (mobile), 768-1023px (tablet), 1024px+ (desktop)

### State Management
- **React Context** for global state (AuthContext is the primary example)
- **useState/useReducer** for local component state
- No external state management libraries (Redux, Zustand, etc.)

### Data Fetching & API
- **Supabase client** for all database operations and authentication
- **Edge Functions** (Deno runtime) for server-side logic and external API integrations
- No external HTTP clients (axios, fetch is sufficient)

### Forms & Validation
- **React Hook Form** with **Zod** for form validation (already installed)
- Use @hookform/resolvers for Zod integration

### Routing & Navigation
- **React Router v6** for all routing needs
- Protected routes using the ProtectedRoute component pattern
- Bottom tab navigation for mobile (MobileNav component)

### Authentication
- **Supabase Auth** exclusively for user authentication
- Row Level Security (RLS) policies for data protection
- No third-party auth providers unless specifically requested

### File Structure & Organization
- **Pages** in `src/pages/` for route components
- **Components** in `src/components/` for reusable UI elements
- **Hooks** in `src/hooks/` for custom React hooks
- **Services** in `src/services/` for business logic and external integrations
- **Lib** in `src/lib/` for utilities and configurations

### Development Practices
- **TypeScript** strict mode enabled - all code must be properly typed
- **ESLint** configuration must be followed
- Components should be functional with hooks (no class components)
- Use `@/` path alias for imports (configured in vite.config.ts)
- Follow the existing naming conventions (PascalCase for components, camelCase for utilities)

### Performance & Optimization
- Use React.memo() for expensive components when needed
- Lazy load routes and heavy components using React.lazy()
- Optimize images and assets for mobile-first experience
- Use GPU-accelerated animations only (transform, opacity)

### Security & Best Practices
- Never expose Supabase service role key on the client side
- Use environment variables for all sensitive configuration
- Implement proper error boundaries and error handling
- Follow Supabase RLS patterns for data security

### Mobile-First Specific Rules
- Minimum touch target: 44x44px (Apple HIG), preferred 48x48px
- Test on mobile viewports first (320-428px priority)
- Bottom navigation for primary app navigation
- Consider safe area insets for iOS devices
- Optimize for thumb navigation patterns

## Forbidden Patterns

- ❌ No CSS-in-JS libraries (styled-components, emotion)
- ❌ No external state management (Redux, MobX, Zustand)
- ❌ No class components - use functional components with hooks only
- ❌ No inline styles or style tags
- ❌ No direct DOM manipulation (use React refs when necessary)
- ❌ No external authentication providers
- ❌ No non-Supabase database connections
- ❌ No emojis as UI icons (use Lucide React icons)
- ❌ No animations that cause layout reflow (use transform/opacity only)

## Code Quality Standards

- All functions must have proper TypeScript types
- Components should be <100 lines when possible
- Use descriptive variable and function names
- Add JSDoc comments for complex functions
- Follow the existing code formatting and linting rules
- Test on mobile devices before considering features complete

## Integration Guidelines

- When adding new Supabase tables, create corresponding SQL files in `supabase/tables/`
- Edge Functions must be written in Deno runtime TypeScript
- All new features must respect the mobile-first design system
- Consider offline functionality and loading states
- Implement proper error handling and user feedback

---

**Last Updated:** 2025-10-29  
**App:** FitSimple - Minimalist Fitness SaaS App  
**Design System:** Modern Minimalism Premium (Mobile-First)