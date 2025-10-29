# FitSimple - Minimalist Fitness SaaS App

> **"Look better than 95% of people with just 2-3 workouts per week"**

FitSimple is a production-ready fitness SaaS application built on the proven Kinobody methodology, targeting busy professionals (18-40) who want elite physique results without complex programs.

## 🚀 Live Demo

**Live Application:** https://56t15rpmaleh.space.minimax.io

**Demo Account:**
- Email: `demo@fitsimple.com`
- Password: `demo123`

## ✨ Key Features

### 🏋️ Core Fitness Features
- **RPT Workouts**: Reverse Pyramid Training with intelligent rest timers (2-3 minutes)
- **Intermittent Fasting**: Visual countdown and meal timing optimization (14-18 hour windows)
- **3 Physique Archetypes**: Warrior (6-8% BF), Greek God (8-10% BF), Superhero (muscle building)
- **Progressive Overload**: Automatic strength progression tracking
- **Exercise Library**: Form cues and coaching tips integrated

### 📱 Mobile-First Experience
- **56px Touch Targets**: Optimized for thumb navigation
- **Responsive Design**: Mobile-first approach with perfect tablet/desktop scaling
- **Push Notifications**: Smart reminders for workouts, eating windows, progress updates
- **Bottom Tab Navigation**: Intuitive mobile app feel

### 🎯 User Journey
- **Smart Onboarding**: <2 minute setup with physique goal selection
- **Daily Dashboard**: Calories, protein, steps, fasting countdown
- **Progress Tracking**: Before/after photo comparisons, strength charts
- **Community Features**: SHRED60 challenges with prizes

### 💼 SaaS Infrastructure
- **Authentication**: Secure user registration/login with Supabase
- **Subscription Management**: Free tier (30 days) + Premium ($9.99/month) + Lifetime ($199)
- **Payment Integration**: PayPal subscriptions
- **Data Security**: Row-level security policies protecting user data

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling with design system tokens
- **Lucide React** for icons
- **Mobile-first responsive design**

### Backend
- **Supabase** (PostgreSQL database, authentication, real-time, storage)
- **Edge Functions** for serverless API endpoints
- **Row Level Security (RLS)** for data protection
- **PayPal REST API** for subscription management

### Design System
- **W3C Design Tokens** (colors, typography, spacing)
- **Modern Minimalism Premium** aesthetic
- **Dark mode support** (system-aware + manual toggle)
- **WCAG AA compliance** for accessibility

## 📁 Project Structure

```
fitsimple-repo/
├── src/                          # React frontend application
│   ├── components/               # Reusable UI components
│   ├── pages/                    # Application screens/pages
│   ├── contexts/                 # React context providers
│   ├── hooks/                    # Custom React hooks
│   └── lib/                      # Utilities and configurations
├── supabase/                     # Backend infrastructure
│   ├── functions/                # Edge functions (API endpoints)
│   ├── migrations/               # Database schema migrations
│   └── tables/                   # Table creation scripts
├── docs/                         # Design specifications and research
│   ├── design-specification.md   # Complete UI/UX design system
│   ├── design-tokens.json        # W3C design tokens
│   ├── content-structure-plan.md # App architecture and user flows
│   └── kinobody_*.md            # Research on methodology integration
└── README.md                     # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and pnpm
- Supabase account
- PayPal Developer account (for payments)

### 1. Frontend Setup
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### 2. Environment Variables
Create `.env.local`:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_PAYPAL_CLIENT_ID=your_paypal_client_id
```

### 3. Database Setup
```bash
# Apply database migrations
supabase db reset

# Deploy edge functions
supabase functions deploy
```

### 4. Demo Data (Optional)
```bash
# Create demo user and sample data
supabase functions invoke create-demo-user
```

## 🔧 Development

### Available Scripts
```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm preview      # Preview production build
pnpm lint         # Run ESLint
pnpm type-check   # TypeScript type checking
```

### Database Schema
The application uses 12 core tables:
- `user_profiles` - User information and preferences
- `workout_sessions` - Individual workout tracking
- `exercise_sets` - Set-by-set exercise data
- `nutrition_logs` - Daily food intake tracking
- `progress_photos` - Before/after photo storage
- `challenges` - Community challenges (SHRED60)
- And more... (see `supabase/tables/` for complete schema)

## 🎨 Design Philosophy

### Kinobody Methodology Integration
- **Reverse Pyramid Training (RPT)**: Heavy weights, low reps (3-8), long rest periods
- **Intermittent Fasting**: Optimized meal timing and eating windows
- **Minimal Time Commitment**: 2-3 workouts per week maximum
- **Proven Results**: Based on methodology with 378,329+ success stories

### User Experience Principles
- **Mobile-First**: Designed for people "always on their phone"
- **Engagement-Focused**: Notifications and habit formation as top priority
- **Simplicity**: "Less is more" philosophy throughout
- **Quality Standard**: Targeting 4.9/5 app store rating

## 💳 Monetization

### Pricing Tiers
- **Free Tier**: 30-day trial with full access
- **Premium**: $9.99/month recurring subscription
- **Lifetime**: $199 one-time payment

### Payment Features
- PayPal subscription integration
- Automatic trial-to-paid conversion
- Subscription management interface
- Payment status tracking

## 🔐 Security

### Authentication
- Supabase Auth with email/password
- Social authentication ready (Google, Apple)
- Secure session management
- Password reset functionality

### Data Protection
- Row Level Security (RLS) policies on all tables
- User data isolation
- Secure file uploads to Supabase Storage
- API key protection in edge functions

## 📊 Analytics & Engagement

### User Engagement Features
- Daily streak counters
- Progress photo comparisons
- Community challenges with prizes
- Achievement system
- 5-minute daily journal (behavior change)

### Success Metrics
- Workout completion rates
- Nutrition adherence tracking
- Progress photo frequency
- Community participation
- Subscription conversion rates

## 🛣️ Roadmap

### Planned Enhancements
- [ ] **HealthKit Integration**: Apple Watch data synchronization
- [ ] **Advanced Dark Mode**: Comprehensive theme system
- [ ] **Push Notifications**: Native mobile notifications
- [ ] **Social Features**: Friend connections and workout sharing
- [ ] **AI Coaching**: Personalized form feedback and recommendations

### Platform Expansion
- [ ] **iOS App**: React Native conversion
- [ ] **Android App**: React Native conversion
- [ ] **Apple Watch App**: Standalone workout tracking
- [ ] **API Access**: Third-party integrations

## 📄 License

This project is private and proprietary. All rights reserved.

## 🤝 Contributing

This is a private project. For feature requests or bug reports, please contact the development team.

## 📞 Support

For technical support or business inquiries:
- **Demo**: Try the live application with demo@fitsimple.com
- **Documentation**: See `/docs/` directory for complete specifications
- **Architecture**: Review `/supabase/` for backend implementation

---

**Built with ❤️ for busy professionals who want elite results without the complexity.**
## Demo Account

For evaluation, a Supabase-authenticated demo user is available. Use the standard login form with these credentials:

- Email: `demo@fitsimple.com`
- Password: `demo123`

Notes:
- The demo account is a regular Supabase user; there is no special client-side demo login.
- If onboarding is required, complete it once and you will be routed to the dashboard subsequently.
- Do not change the demo password in production deployments. For production demos, rotate the password regularly and limit access as needed.