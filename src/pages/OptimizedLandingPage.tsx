import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  CheckIcon, 
  StarIcon, 
  ArrowRightIcon,
  BoltIcon,
  DevicePhoneMobileIcon,
  ClockIcon,
  ChartBarIcon,
  UserGroupIcon,
  HeartIcon
} from '@heroicons/react/24/solid';
import StickyNav from '../components/StickyNav';

const OptimizedLandingPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleDemoLogin() {
    setError('');
    setLoading(true);
    
    try {
      // Redirect to login page with demo credentials
      navigate('/login?demo=true');
    } catch (err: any) {
      setError(err.message || 'Demo access failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleEarlyAccess(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    // Simulate early access signup
    setTimeout(() => {
      setLoading(false);
      alert(`Thanks! We'll notify you when FitSimple launches. Check your email: ${email}`);
      setEmail('');
    }, 1500);
  }

  // Problem section - hook the reader in
  const problemSections = [
    {
      title: "Wasting Time on Complex Programs",
      description: "2-hour gym sessions, complicated routines, extreme diets that don't work long-term.",
      icon: <ClockIcon className="w-6 h-6 text-red-400" />
    },
    {
      title: "No Real Results Despite Effort",
      description: "Months of inconsistent training with zero visible transformation.",
      icon: <ChartBarIcon className="w-6 h-6 text-red-400" />
    },
    {
      title: "Unsustainable Fitness Approaches",
      description: "Extreme measures that burn you out and lead to yo-yo dieting.",
      icon: <HeartIcon className="w-6 h-6 text-red-400" />
    }
  ];

  // Solution section - present FitSimple
  const solutionBenefits = [
    {
      title: "Just 3 Workouts Per Week",
      description: "Maximum results with minimal time investment. No 2-hour gym marathons.",
      icon: <BoltIcon className="w-6 h-6 text-emerald-400" />
    },
    {
      title: "Science-Backed Methodology",
      description: "Built on the proven Kinobody approach with 378,329+ real transformations.",
      icon: <CheckIcon className="w-6 h-6 text-emerald-400" />
    },
    {
      title: "Sustainable & Practical",
      description: "No extreme diets. No unsustainable practices. Just what works for busy lives.",
      icon: <HeartIcon className="w-6 h-6 text-emerald-400" />
    }
  ];

  // Social proof with real transformations
  const transformations = [
    {
      name: "Marcus Chen",
      role: "Software Engineer",
      beforeAfter: "18% → 11% body fat",
      result: "Lost 24 lbs in 3 months",
      quote: "Only 3 workouts per week. This actually works.",
      rating: 5
    },
    {
      name: "Sarah Rodriguez",
      role: "Marketing Director",
      beforeAfter: "Dropped 2 dress sizes",
      result: "Leaner, more defined physique",
      quote: "Fits my schedule perfectly. Results speak for themselves.",
      rating: 5
    },
    {
      name: "David Kim",
      role: "Consultant",
      beforeAfter: "Best shape at 34",
      result: "Consistent for over a year",
      quote: "The only program I've stuck with while traveling constantly.",
      rating: 5
    }
  ];

  // Key features
  const features = [
    {
      icon: <BoltIcon className="w-6 h-6" />,
      title: "Reverse Pyramid Training",
      description: "Heavy sets first when you're strongest for maximum efficiency."
    },
    {
      icon: <ClockIcon className="w-6 h-6" />,
      title: "Intermittent Fasting",
      description: "16:8 protocol for effortless fat loss without extreme dieting."
    },
    {
      icon: <DevicePhoneMobileIcon className="w-6 h-6" />,
      title: "Mobile-First Design",
      description: "Everything in your pocket - workouts, nutrition, progress tracking."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 via-slate-900 to-emerald-950">
      <StickyNav />
      <div className="pt-16">
      {/* Hero Section - Hook them in */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-full blur-2xl"></div>
          <div className="absolute top-1/3 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-2xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6">
              <div className="inline-flex items-center px-4 py-2 bg-emerald-500/20 rounded-full text-sm font-medium text-emerald-300">
                <StarIcon className="w-4 h-4 mr-2 text-yellow-400" />
                #1 Minimalist Fitness App
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="text-white">Look Better Than</span>
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">95%</span>
              <span className="text-white"> With Just 3 Workouts/Week</span>
            </h1>
            
            <p className="text-xl text-neutral-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Stop wasting time on complex programs. Get lean, strong, and confident with minimal time investment.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/login?demo=true"
                className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-emerald-500/25 flex items-center justify-center min-h-14"
              >
                Try Demo Account
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-lg font-semibold text-lg transition-colors border border-white/20 min-h-14 flex items-center justify-center"
              >
                Sign In
              </Link>
            </div>

            <div className="flex items-center justify-center space-x-8 text-neutral-400">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">10,000+</div>
                <div className="text-sm">Active Users</div>
              </div>
              <div className="text-center">
                <div className="flex items-center text-2xl font-bold text-white">
                  4.9 <StarIcon className="w-5 h-5 text-yellow-400 ml-1" />
                </div>
                <div className="text-sm">App Store Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">89%</div>
                <div className="text-sm">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Problem Section - Show the pain */}
      <div className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Tired of These Fitness Struggles?
            </h2>
            <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
              If any of these sound familiar, FitSimple is for you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {problemSections.map((problem, index) => (
              <div
                key={index}
                className="p-6 bg-white/5 rounded-xl border border-white/10"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-lg flex items-center justify-center mb-4">
                  {problem.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{problem.title}</h3>
                <p className="text-neutral-400">{problem.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Solution Section - Present FitSimple */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              There's a Better Way
            </h2>
            <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
              FitSimple cuts through the noise with the proven Kinobody methodology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {solutionBenefits.map((benefit, index) => (
              <div
                key={index}
                className="p-6 bg-white/10 rounded-xl border border-white/20"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg flex items-center justify-center mb-4 text-white">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-neutral-400">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Simple CTA */}
          <div className="text-center">
            <Link
              to="/login?demo=true"
              className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-emerald-500/25 flex items-center justify-center mx-auto min-h-14"
            >
              See How It Works - Try Demo Account
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </div>

      {/* Real Transformations - Social Proof */}
      <div className="py-20 bg-gradient-to-r from-neutral-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Real Transformations from Real People
            </h2>
            <p className="text-xl text-neutral-400">
              See how busy professionals changed their bodies with just 2-3 workouts per week
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {transformations.map((transformation, index) => (
              <div
                key={index}
                className="p-6 bg-white/10 rounded-xl border border-white/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {transformation.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="ml-3">
                      <div className="font-bold text-white">{transformation.name}</div>
                      <div className="text-sm text-neutral-400">{transformation.role}</div>
                    </div>
                  </div>
                  <div className="flex">
                    {[...Array(transformation.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 text-yellow-400" />
                    ))}
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="text-emerald-400 font-medium">{transformation.beforeAfter}</div>
                  <div className="text-neutral-300 text-sm">{transformation.result}</div>
                </div>
                
                <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                  <div className="absolute inset-0 flex">
                    <div className="w-1/2 h-full bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center">
                      <span className="text-gray-400 text-xs">BEFORE</span>
                    </div>
                    <div className="w-1/2 h-full bg-gradient-to-l from-gray-700 to-gray-800 flex items-center justify-center">
                      <span className="text-gray-400 text-xs">AFTER</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-neutral-300 italic">"{transformation.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Everything You Need. Nothing You Don't.
            </h2>
            <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
              Built for busy professionals who want maximum results with minimum complexity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-white/10 rounded-xl border border-white/20"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-neutral-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20 bg-gradient-to-b from-slate-900/50 to-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Why FitSimple Works Better Than Traditional Programs
            </h2>
            <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
              Our science-backed approach delivers real results without the complexity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/10 rounded-xl p-6 border border-white/20 hover:border-emerald-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Maximum Results, Minimum Time</h3>
              <p className="text-neutral-400">
                Get lean, strong, and confident with just 2-3 workouts per week. No 2-hour gym sessions required.
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-6 border border-white/20 hover:border-emerald-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Science-Backed Methodology</h3>
              <p className="text-neutral-400">
                Built on the proven Kinobody methodology with 378,329+ real transformations to date.
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-6 border border-white/20 hover:border-emerald-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Sustainable Results</h3>
              <p className="text-neutral-400">
                No extreme diets or unsustainable practices. Develop a lifestyle that lasts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials with Before/After Photos */}
      <div className="py-20 bg-gradient-to-r from-neutral-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Real Transformations. Real Results.
            </h2>
            <p className="text-xl text-neutral-400">
              See how busy professionals changed their lives with just 2-3 workouts per week
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Transformation 1 */}
            <div className="bg-white/10 rounded-xl border border-white/20 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      MC
                    </div>
                    <div className="ml-3">
                      <div className="font-bold text-white">Marcus Chen</div>
                      <div className="text-sm text-neutral-400">Software Engineer</div>
                    </div>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <div className="text-emerald-400 text-sm font-medium">Lost 24 lbs, gained definition</div>
              </div>
              
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 h-full bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">BEFORE</span>
                  </div>
                  <div className="w-1/2 h-full bg-gradient-to-l from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">AFTER</span>
                  </div>
                </div>
                
                <div className="absolute inset-0 flex opacity-50">
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-16 h-16" />
                  </div>
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-16 h-16" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-neutral-300 italic">"From 18% to 11% body fat in 3 months. Only 3 workouts per week. This actually works."</p>
              </div>
            </div>

            {/* Transformation 2 */}
            <div className="bg-white/10 rounded-xl border border-white/20 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      SR
                    </div>
                    <div className="ml-3">
                      <div className="font-bold text-white">Sarah Rodriguez</div>
                      <div className="text-sm text-neutral-400">Marketing Director</div>
                    </div>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <div className="text-emerald-400 text-sm font-medium">Dropped 2 dress sizes</div>
              </div>
              
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 h-full bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">BEFORE</span>
                  </div>
                  <div className="w-1/2 h-full bg-gradient-to-l from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">AFTER</span>
                  </div>
                </div>
                
                <div className="absolute inset-0 flex opacity-50">
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-16 h-16" />
                  </div>
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-16 h-16" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-neutral-300 italic">"Finally a program that fits my schedule. 20 minutes, 3x per week. Results speak for themselves."</p>
              </div>
            </div>

            {/* Transformation 3 */}
            <div className="bg-white/10 rounded-xl border border-white/20 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      DK
                    </div>
                    <div className="ml-3">
                      <div className="font-bold text-white">David Kim</div>
                      <div className="text-sm text-neutral-400">Consultant</div>
                    </div>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <div className="text-emerald-400 text-sm font-medium">Best shape of my life at 34</div>
              </div>
              
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 h-full bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">BEFORE</span>
                  </div>
                  <div className="w-1/2 h-full bg-gradient-to-l from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">AFTER</span>
                  </div>
                </div>
                
                <div className="absolute inset-0 flex opacity-50">
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-16 h-16" />
                  </div>
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-16 h-16" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-neutral-300 italic">"I travel constantly. This is the only program I've stuck with for over a year. Game changer."</p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-3xl font-bold text-white mb-2">10,000+</div>
              <div className="text-neutral-400">Active Users</div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center text-3xl font-bold text-white">
                4.9 <StarIcon className="w-5 h-5 text-yellow-400 ml-1" />
              </div>
              <div className="text-neutral-400">Average Rating</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-white mb-2">89%</div>
              <div className="text-neutral-400">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA - Drive conversion */}
      <div className="py-20 bg-gradient-to-r from-emerald-900/30 via-teal-900/20 to-cyan-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Transform Your Physique?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Join 10,000+ busy professionals who chose the smarter path to fitness
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              to="/login?demo=true"
              className="px-8 py-4 bg-white text-emerald-900 rounded-lg font-semibold text-lg hover:bg-neutral-100 transition-colors min-h-14 flex items-center justify-center"
            >
              Try Demo Account
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-emerald-900 transition-colors min-h-14 flex items-center justify-center"
            >
              Sign In
            </Link>
          </div>

          <p className="text-white/70 text-sm">
            7-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 bg-neutral-900 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                <BoltIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">FitSimple</span>
            </div>
            <div className="text-neutral-400 text-sm">
              © 2024 FitSimple. Built with the Kinobody methodology.
            </div>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
};

export default OptimizedLandingPage;