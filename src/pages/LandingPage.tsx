import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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

const LandingPage = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Marcus Chen",
      role: "Software Engineer",
      content: "From 18% to 11% body fat in 3 months. Only 3 workouts per week. This actually works.",
      rating: 5,
      beforeAfter: "Lost 15 lbs, gained definition"
    },
    {
      name: "Sarah Rodriguez",
      role: "Marketing Director", 
      content: "Finally a program that fits my schedule. 20 minutes, 3x per week. Results speak for themselves.",
      rating: 5,
      beforeAfter: "Dropped 2 dress sizes"
    },
    {
      name: "David Kim",
      role: "Consultant",
      content: "I travel constantly. This is the only program I've stuck with for over a year. Game changer.",
      rating: 5,
      beforeAfter: "Best shape of my life at 34"
    }
  ];

  const features = [
    {
      icon: <BoltIcon className="w-6 h-6" />,
      title: "Reverse Pyramid Training",
      description: "Heavy sets first when you're strongest. Maximum results in minimum time."
    },
    {
      icon: <ClockIcon className="w-6 h-6" />,
      title: "Intermittent Fasting",
      description: "Effortless fat loss with 16:8 protocol. Eat what you love in your window."
    },
    {
      icon: <DevicePhoneMobileIcon className="w-6 h-6" />,
      title: "Mobile-First Design",
      description: "Track workouts, log meals, monitor progress. Everything in your pocket."
    },
    {
      icon: <ChartBarIcon className="w-6 h-6" />,
      title: "Progress Analytics",
      description: "Visual tracking with photos, measurements, and strength progression."
    },
    {
      icon: <UserGroupIcon className="w-6 h-6" />,
      title: "SHRED60 Challenge",
      description: "Join 60-day transformation challenges with real accountability."
    },
    {
      icon: <HeartIcon className="w-6 h-6" />,
      title: "Sustainable Results",
      description: "No extreme diets. No 2-hour workouts. Just proven methodology that works."
    }
  ];

  const pricingPlans = [
    {
      name: "Monthly",
      price: "$9.99",
      period: "/month",
      description: "Get started with full access",
      features: [
        "All workout programs",
        "Nutrition tracking",
        "Progress photos",
        "Community access",
        "24/7 support"
      ],
      popular: false,
      buttonText: "Start Free Trial"
    },
    {
      name: "Lifetime",
      price: "$199",
      period: "one-time",
      description: "Best value - save $920+",
      features: [
        "Everything in Monthly",
        "Lifetime updates",
        "Premium challenges",
        "Direct coach access",
        "Early feature access"
      ],
      popular: true,
      buttonText: "Get Lifetime Access"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 via-slate-900 to-emerald-950 pt-16">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-full blur-2xl"></div>
          <div className="absolute top-1/3 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-full blur-2xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
          {/* Hero Content */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="mb-6">
              <div className="inline-flex items-center px-3 py-1.5 bg-emerald-500/20 rounded-full text-xs font-medium text-emerald-300">
                <StarIcon className="w-3 h-3 mr-1.5 text-yellow-400" />
                #1 Minimalist Fitness App
              </div>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight">
              <span className="text-white">Look Better Than</span>
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">95%</span>
              <span className="text-white"> With 3 Workouts/Week</span>
            </h1>
            
            <p className="text-base sm:text-lg text-neutral-300 mb-8 max-w-xl mx-auto leading-relaxed">
              Stop wasting time on complex programs. The Kinobody methodology gets busy professionals lean, strong, and confident with minimal time investment.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              <Link
                to="/login"
                className="px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-lg font-semibold transition-all duration-300 flex items-center justify-center text-sm"
              >
                Start Free Trial
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Link>
              <button className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-lg font-semibold transition-colors border border-white/20 text-sm">
                Watch Demo (2 min)
              </button>
            </div>

            {/* Social Proof */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mt-6">
              <div className="text-center p-3">
                <div className="text-xl font-bold text-white">10,000+</div>
                <div className="text-xs text-neutral-400">Active Users</div>
              </div>
              <div className="text-center p-3">
                <div className="flex items-center justify-center text-xl font-bold text-white">
                  4.9 <StarIcon className="w-3 h-3 text-yellow-400 ml-1" />
                </div>
                <div className="text-xs text-neutral-400">Rating</div>
              </div>
              <div className="text-center p-3">
                <div className="text-xl font-bold text-white">89%</div>
                <div className="text-xs text-neutral-400">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Transform Your Body in Just 3 Workouts Per Week
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 max-w-xl mx-auto">
              Join thousands who've transformed their physique with minimal time investment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-xl p-5 border border-white/20">
              <div className="w-11 h-11 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2.5">Maximum Results</h3>
              <p className="text-sm text-neutral-400">
                Get lean, strong, and confident with just 2-3 workouts per week. No 2-hour gym sessions required.
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-5 border border-white/20">
              <div className="w-11 h-11 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2.5">Science-Backed</h3>
              <p className="text-sm text-neutral-400">
                Built on the proven Kinobody methodology with 378,329+ real transformations to date.
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-5 border border-white/20">
              <div className="w-11 h-11 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2.5">Sustainable</h3>
              <p className="text-sm text-neutral-400">
                No extreme diets or unsustainable practices. Develop a lifestyle that lasts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16 bg-gradient-to-b from-slate-900/50 to-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Why FitSimple Works Better Than Traditional Programs
            </h2>
            <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
              Our science-backed approach delivers real results without the complexity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/10 rounded-xl p-6 border border-white/20 hover:border-emerald-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center mb-6">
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
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center mb-6">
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
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center mb-6">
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

      {/* Features Section */}
      <div className="py-16 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Everything You Need. Nothing You Don't.
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 max-w-xl mx-auto">
              Built for busy professionals who want maximum results with minimum complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-5 bg-white/10 rounded-xl border border-white/20"
              >
                <div className="w-11 h-11 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-neutral-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Before/After Transformations */}
      <div id="results" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Real Transformations. Real Results.
            </h2>
            <p className="text-base sm:text-lg text-neutral-400">
              See how busy professionals changed their lives with just 2-3 workouts per week
            </p>
          </div>

          {/* Transformation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                
                <div className="absolute inset-0 flex opacity-30">
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-12 h-12" />
                  </div>
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-12 h-12" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-neutral-300 italic">"From 18% to 11% body fat in 3 months. Only 3 workouts per week. This actually works."</p>
              </div>
            </div>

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
                
                <div className="absolute inset-0 flex opacity-30">
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-12 h-12" />
                  </div>
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-12 h-12" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-neutral-300 italic">"Finally a program that fits my schedule. 20 minutes, 3x per week. Results speak for themselves."</p>
              </div>
            </div>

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
                
                <div className="absolute inset-0 flex opacity-30">
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-12 h-12" />
                  </div>
                  <div className="w-1/2 flex items-center justify-center p-2">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-12 h-12" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-neutral-300 italic">"I travel constantly. This is the only program I've stuck with for over a year. Game changer."</p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 text-center">
            <div className="p-4">
              <div className="text-xl font-bold text-white mb-1">10,000+</div>
              <div className="text-sm text-neutral-400">Active Users</div>
            </div>
            <div className="p-4">
              <div className="text-xl font-bold text-white mb-1">4.9</div>
              <div className="text-sm text-neutral-400">Average Rating</div>
            </div>
            <div className="p-4">
              <div className="text-xl font-bold text-white mb-1">89%</div>
              <div className="text-sm text-neutral-400">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-16 bg-neutral-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Simple, Transparent Pricing
            </h2>
            <p className="text-base sm:text-lg text-neutral-400">
              Choose the plan that works for your commitment level
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative p-6 rounded-xl border ${plan.popular
                  ? 'border-emerald-500 bg-white/10'
                  : 'border-white/20 bg-white/5'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-2.5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-neutral-400 mb-4">{plan.description}</p>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-white">{plan.price}</span>
                    <span className="text-neutral-400 ml-1">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-neutral-400 text-sm">
                      <CheckIcon className="w-4 h-4 text-emerald-500 mr-2.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/login"
                  className={`block w-full py-3.5 rounded-lg font-medium text-center ${plan.popular
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-16 bg-gradient-to-r from-emerald-900/30 via-teal-900/20 to-cyan-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5">
            Ready to Transform Your Physique?
          </h2>
          <p className="text-base sm:text-lg text-white/90 mb-7 max-w-xl mx-auto">
            Join 10,000+ busy professionals who chose the smarter path to fitness.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-7">
            <Link
              to="/login"
              className="px-7 py-3.5 bg-gradient-to-r from-white to-neutral-100 text-emerald-900 rounded-lg font-semibold hover:from-neutral-100 hover:to-neutral-200 transition-all"
            >
              Start Your Transformation
            </Link>
            <button className="px-7 py-3.5 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-emerald-900 transition-all">
              Try Demo Account
            </button>
          </div>

          <p className="text-white/70 text-sm">
            7-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20 bg-gradient-to-r from-slate-900/80 via-neutral-900/60 to-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Real Transformations. Real Results.
            </h2>
            <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
              See how busy professionals changed their lives with just 2-3 workouts per week
            </p>
          </div>

          {/* Before/After Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Transformation 1 */}
            <div className="bg-white/10 rounded-2xl border border-white/20 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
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
                <div className="text-emerald-400 text-sm font-medium mb-4">Lost 24 lbs, gained definition</div>
              </div>
              
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 h-full bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">BEFORE</span>
                  </div>
                  <div className="w-1/2 h-full bg-gradient-to-l from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">AFTER</span>
                  </div>
                </div>
                
                <div className="absolute inset-0 flex opacity-50">
                  <div className="w-1/2 flex items-center justify-center p-4">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-24 h-32" />
                  </div>
                  <div className="w-1/2 flex items-center justify-center p-4">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-24 h-32" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-neutral-300 italic">"From 18% to 11% body fat in 3 months. Only 3 workouts per week. This actually works."</p>
              </div>
            </div>

            {/* Transformation 2 */}
            <div className="bg-white/10 rounded-2xl border border-white/20 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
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
                <div className="text-emerald-400 text-sm font-medium mb-4">Dropped 2 dress sizes</div>
              </div>
              
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 h-full bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">BEFORE</span>
                  </div>
                  <div className="w-1/2 h-full bg-gradient-to-l from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">AFTER</span>
                  </div>
                </div>
                
                <div className="absolute inset-0 flex opacity-50">
                  <div className="w-1/2 flex items-center justify-center p-4">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-24 h-32" />
                  </div>
                  <div className="w-1/2 flex items-center justify-center p-4">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-24 h-32" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-neutral-300 italic">"Finally a program that fits my schedule. 20 minutes, 3x per week. Results speak for themselves."</p>
              </div>
            </div>

            {/* Transformation 3 */}
            <div className="bg-white/10 rounded-2xl border border-white/20 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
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
                <div className="text-emerald-400 text-sm font-medium mb-4">Best shape of my life at 34</div>
              </div>
              
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 h-full bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">BEFORE</span>
                  </div>
                  <div className="w-1/2 h-full bg-gradient-to-l from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">AFTER</span>
                  </div>
                </div>
                
                <div className="absolute inset-0 flex opacity-50">
                  <div className="w-1/2 flex items-center justify-center p-4">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-24 h-32" />
                  </div>
                  <div className="w-1/2 flex items-center justify-center p-4">
                    <div className="bg-gray-600 border-2 border-dashed rounded-xl w-24 h-32" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-neutral-300 italic">"I travel constantly. This is the only program I've stuck with for over a year. Game changer."</p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white/10 rounded-xl border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">10,000+</div>
              <div className="text-neutral-400">Active Users</div>
            </div>
            <div className="p-6 bg-white/10 rounded-xl border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">4.9</div>
              <div className="text-neutral-400">Average Rating</div>
            </div>
            <div className="p-6 bg-white/10 rounded-xl border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">89%</div>
              <div className="text-neutral-400">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-10 bg-neutral-900/50 border-t border-white/10">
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
  );
};

export default LandingPage;