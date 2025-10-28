# Content Structure Plan - FitSimple Mobile App

## 1. Material Inventory

**Content Files:**
- `docs/kinobody_training_analysis.md` (6,500+ words, sections: Training methodology, RPT, Warrior program, accessibility for busy people)
- `docs/kinobody_nutrition_analysis.md` (5,800+ words, sections: IF protocols, meal timing, calorie frameworks, sustainable strategies)
- `docs/kinobody_app_features.md` (5,200+ words, sections: Mobile-first features, workout tracking, progress dashboards, notifications)
- `docs/kinobody_engagement_strategies.md` (7,100+ words, sections: Engagement loops, community building, retention mechanics, challenges)

**Visual Assets:**
- No pre-existing images in workspace
- Visual patterns specified in Design Specification (progress charts, workout demonstrations, before/after layouts)

**Data Files:**
- No pre-existing data files
- Data structures will be specified for workout logs, nutrition tracking, progress metrics

## 2. Application Structure

**Type:** Single-Page Mobile Application (SPA)

**Reasoning:** 
- Mobile-first fitness app with unified navigation and state management
- 5 core screens with modal overlays for focused tasks
- Content volume moderate (~500-800 words per screen in educational content)
- Single user goal: Build Hollywood physique with minimal time investment
- Cohesive user journey from onboarding → daily tracking → progress review

## 3. Screen/Flow Breakdown

### Screen 1: Onboarding Flow (`/onboarding`)

**Purpose:** Capture user data and generate personalized plan in <2 minutes

**Content Mapping:**

| Step | Component Pattern | Data Source | Content to Extract | Interactive Elements |
|------|-------------------|-------------|-------------------|---------------------|
| Welcome | Hero intro | `kinobody_training_analysis.md` L1-20 | Core philosophy: "Train less, not more" tagline | Skip/Start button |
| Goal Selection | Card grid (3 cards) | `kinobody_training_analysis.md` L22-35 | Physique archetypes: Warrior (6-8% BF), Greek God (8-10% BF), Superhero | Single-select cards |
| Body Metrics | Multi-step form | `kinobody_nutrition_analysis.md` L79-94 | Current/goal weight, height, age inputs with auto-calculations | Number inputs + sliders |
| Activity Level | Radio group | `kinobody_training_analysis.md` L173-196 | Workout frequency: 2-day vs 3-day protocols | Radio buttons |
| IF Setup | Time picker + info | `kinobody_nutrition_analysis.md` L44-66 | Wake time, first meal timing (4-7 hours delay), eating window | Time pickers |
| Plan Generated | Result dashboard | Auto-calculated | Daily calories, protein target, workout schedule, fasting window | CTA: "Start My Journey" |

**CRITICAL: Content images ONLY (not decorative):**
- Archetype comparison chart (Warrior vs Greek God vs Superhero body composition)

**FORBIDDEN:**
- ❌ Styling instructions ("centered", "gradient overlay")
- ❌ Decorative hero backgrounds
- ❌ Color/spacing decisions

---

### Screen 2: Dashboard/Home (`/dashboard`)

**Purpose:** Daily command center - see today's targets and quick actions

**Content Mapping:**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|-------------------|-------------|-------------------|--------------|
| Daily Summary Header | Stats cards (4 cards) | Real-time user data | Calories remaining, Protein (g), Steps today, Workout status | - |
| Fasting Window | Progress ring + countdown | `kinobody_nutrition_analysis.md` L44-75 | Time until eating window, visual countdown | - |
| Today's Workout | Card with CTA | `kinobody_training_analysis.md` L72-87 | Exercise list preview (e.g., "Workout A: Incline Bench, Standing Press") | - |
| Quick Actions | Button grid (2×2) | Action buttons | Log Meal, Start Workout, Add Progress Photo, View Stats | - |
| Streak & Motivation | Achievement banner | `kinobody_engagement_strategies.md` L110-147 | Current streak, next milestone, motivational quote | - |

**CRITICAL: Content images ONLY:**
- None (all data-driven visualizations)

---

### Screen 3: Workout Interface (`/workout`)

**Purpose:** Execute RPT workouts with form guidance and rest timers

**Content Mapping:**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|-------------------|-------------|-------------------|--------------|
| Workout Header | Title + timer | Current workout session | Workout name (A/B), elapsed time, exercises remaining | - |
| Exercise Card (Active) | Expandable card | `kinobody_training_analysis.md` L72-87 | Exercise name, sets/reps (e.g., "3×4-6"), rest time (2-3 min), last session weights | - |
| Form Cues | Collapsible text | `kinobody_training_analysis.md` L60-63, L113-136 | Technique tips (e.g., "Stop 2 reps shy of failure") | - |
| Video Demo | Video player modal | Exercise library | Form demonstration videos | Video thumbnails |
| Set Logger | Input grid | User input | Weight, reps completed, RPE (Rate of Perceived Exertion) | - |
| Rest Timer | Full-screen overlay | Auto-triggered | Countdown (2-3 min for heavy, 60-90s for accessories), "Ready" notification | - |
| Workout Summary | Completion modal | Session totals | Total volume, PRs achieved, duration, next workout preview | - |

**CRITICAL: Content images:**
- Exercise video thumbnails (library format)
- Form diagram overlays (optional, for complex movements)

---

### Screen 4: Nutrition Tracking (`/nutrition`)

**Purpose:** Log meals with IF-aware interface and macro tracking

**Content Mapping:**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|-------------------|-------------|-------------------|--------------|
| Fasting Timeline | Horizontal timeline | `kinobody_nutrition_analysis.md` L54-66 | Visual fasting window (14-18 hours), eating window blocks, current time marker | - |
| Meal Logger | Card list + add button | `kinobody_nutrition_analysis.md` L221-232 | Meal slots: First Meal (30%), Main Meal (50%), Snack (20%) with calorie/protein | - |
| Quick Log Options | Action sheet | `kinobody_app_features.md` L64-78 | Voice log, barcode scan, photo recognition, manual entry | - |
| Macro Progress | Ring charts (2 rings) | Real-time calculations | Calories (target vs actual), Protein (target vs actual) | - |
| Meal Templates | Template library | `kinobody_nutrition_analysis.md` L110-133 | Pre-built meals: "Protein + Potatoes", "Protein + Rice + Veggies" | - |
| Daily Insights | Info card | `kinobody_nutrition_analysis.md` L168-187 | Meal timing suggestions, deficit/surplus status, hydration reminders | - |

**CRITICAL: Content images:**
- None (data-driven, user photos optional)

---

### Screen 5: Progress Hub (`/progress`)

**Purpose:** Visualize transformation through photos, measurements, and strength gains

**Content Mapping:**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|-------------------|-------------|-------------------|--------------|
| Photo Comparison | Before/after slider | User photos | Side-by-side comparison tool with swipe/slider interaction | User progress photos |
| Body Metrics Chart | Line graph | `kinobody_nutrition_analysis.md` L199-214 | Weight trend, waist measurement, weekly averages | - |
| Strength Progress | Card grid | `kinobody_app_features.md` L85-101 | PR cards by exercise: Incline Bench, Chin-ups, OHP with sparklines | - |
| Weekly Check-in | Form wizard | `kinobody_nutrition_analysis.md` L199-214 | Weight (3-day average), waist, energy level, strength notes | - |
| Milestones | Timeline | `kinobody_engagement_strategies.md` L136-147 | Achievements: "First 10 lbs lost", "Maintained 30-day streak", "Hit 100 lb bench PR" | Badge icons |
| Body Fat Estimate | Visual guide + percentage | `kinobody_nutrition_analysis.md` L204, L269 | BF% estimate based on abs visibility (~10% reference), comparison images | Reference body composition chart |

**CRITICAL: Content images:**
- User progress photos (managed by user)
- Body fat percentage reference chart (Warrior 6-8%, Greek God 8-10% visual guides)

---

### Screen 6: Community & Challenges (`/community`)

**Purpose:** Social engagement, challenges, and peer motivation

**Content Mapping:**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|-------------------|-------------|-------------------|--------------|
| Active Challenge | Hero card | `kinobody_engagement_strategies.md` L79-90 | SHRED60 challenge: 60-day transformation, $1,000 prize, days remaining | - |
| Leaderboard | Ranked list | Challenge data | Top transformations, current rank, view full standings | User avatars |
| Success Stories | Card carousel | `kinobody_engagement_strategies.md` L95-108, L217-229 | Testimonials: weight loss, waist reduction, strength gains | Before/after thumbnails |
| Discussion Feed | Post list | Community posts | Recent posts, questions, achievements shared | User avatars |
| My Submissions | Gallery | User data | User's challenge entries, community posts, received reactions | User content |

**CRITICAL: Content images:**
- User-generated before/after photos
- Community member avatars

---

## 4. Modal Overlays & Secondary Flows

| Modal | Trigger | Component Pattern | Content Source |
|-------|---------|-------------------|----------------|
| Exercise Video | Tap video icon in workout | Full-screen video player | Exercise library |
| Form Check Tips | Tap info icon on exercise | Bottom sheet with text + diagram | `kinobody_training_analysis.md` technique guidance |
| Meal Entry | "Log Meal" action | Multi-step form (search food, quantity, confirm) | Food database |
| Progress Photo Upload | "Add Photo" button | Camera/gallery picker + crop tool | Device camera/photos |
| Notification Settings | Settings menu | Toggle list (workout reminders, meal timing, milestone alerts) | User preferences |
| Rest Timer | Auto-triggered after set | Full-screen countdown with motivational quote | Timer + quotes library |
| Achievement Earned | Milestone reached | Celebratory modal with confetti animation | Achievement system |

---

## 5. Navigation Structure

**Primary Navigation:** Bottom tab bar (5 tabs)
1. **Dashboard** (Home icon) - Daily overview
2. **Workout** (Dumbbell icon) - Training interface
3. **Nutrition** (Fork/knife icon) - Meal tracking
4. **Progress** (Chart icon) - Transformation metrics
5. **Community** (People icon) - Social features

**Secondary Navigation:** 
- Settings (gear icon in dashboard header)
- Profile (avatar in dashboard header)
- Help/FAQ (question mark icon)

---

## 6. Content Analysis

**Information Density:** Medium
- Core screens: 300-500 words educational content per screen
- Onboarding: ~800 words total across 6 steps
- Workout guidance: 200-300 words per exercise (collapsible)
- Total app content: ~4,000 words (mostly educational/guidance)

**Content Balance:**
- Educational Text: ~4,000 words (30%)
- User-Generated Data: Workout logs, nutrition entries, photos (50%)
- Visual Feedback: Charts, graphs, progress rings (20%)

**Content Type:** Mixed
- Instructional content (training methodology, nutrition principles)
- Data visualization (progress tracking, macro rings)
- User input interfaces (workout logging, meal tracking)
- Social proof (testimonials, success stories, leaderboards)

**Key Content Principles:**
1. **Concise Guidance**: Educational content delivered in 50-100 word chunks (scannable)
2. **Just-In-Time Help**: Form tips, technique cues appear contextually when needed
3. **Data-Driven Feedback**: Visualize progress through charts, not lengthy text
4. **Motivational Moments**: Streak counters, achievement unlocks, PR celebrations
5. **Progressive Disclosure**: Hide complexity behind expandable sections

---

## 7. Content Sources Summary

| Screen/Section | Primary Source Document | Content Type |
|----------------|------------------------|--------------|
| Onboarding (Archetypes) | `kinobody_training_analysis.md` L22-35 | Educational (physique goals) |
| Onboarding (IF Setup) | `kinobody_nutrition_analysis.md` L44-66 | Educational (meal timing) |
| Workout Interface | `kinobody_training_analysis.md` L72-87, L113-136 | Instructional (RPT protocol) |
| Nutrition Tracking | `kinobody_nutrition_analysis.md` L110-133, L221-232 | Educational + templates |
| Progress Tracking | `kinobody_nutrition_analysis.md` L199-214 | Data visualization guidelines |
| Community/Challenges | `kinobody_engagement_strategies.md` L79-90, L217-229 | Social proof + challenge structure |

---

**Document Version:** 1.0  
**Created:** 2025-10-29  
**Project:** FitSimple Mobile App  
**Design Philosophy:** Modern Minimalism Premium (Mobile-First)
