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
  HeartIcon,
  CameraIcon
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
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 via-neutral-800 to-primary-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(34,197,94,0.1),transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(59,130,246,0.1),transparent_70%)]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 pt-16 pb-24">
          {/* Navigation */}
          <nav className="flex items-center justify-between mb-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <BoltIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">FitSimple</span>
            </div>
            <div className="flex items-center space-x-6">
              <Link
                to="/login"
                className="px-4 py-2 text-primary-400 hover:text-primary-300 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/login"
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-all duration-200 hover:scale-105"
              >
                Try Demo
              </Link>
            </div>
          </nav>

          {/* Hero Content */}
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6">
              <span className="inline-flex items-center px-4 py-2 bg-primary-600/20 text-primary-400 rounded-full text-sm font-medium">
                <StarIcon className="w-4 h-4 mr-2" />
                #1 Minimalist Fitness App
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Look Better Than
              <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent"> 95%</span>
              <br />
              With 3 Workouts/Week
            </h1>
            
            <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Stop wasting time on complex programs. The Kinobody methodology gets busy professionals lean, strong, and confident with minimal time investment.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/login"
                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-lg font-semibold text-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-primary-600/25"
              >
                Start Free Trial
                <ArrowRightIcon className="w-5 h-5 ml-2 inline" />
              </Link>
              <button className="px-8 py-4 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg font-semibold text-lg transition-colors border border-neutral-700">
                Watch Demo (2 min)
              </button>
            </div>

            {/* Social Proof */}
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

      {/* Features Section */}
      <div className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Everything You Need. Nothing You Don't.
            </h2>
            <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
              Built for busy professionals who want maximum results with minimum complexity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-neutral-800/50 rounded-xl border border-neutral-700 hover:border-primary-600/50 transition-all duration-200 hover:bg-neutral-800/70"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-neutral-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-24 bg-gradient-to-r from-neutral-900 to-neutral-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Real Results from Real People
            </h2>
            <p className="text-xl text-neutral-400">
              Join thousands who've transformed their physique with minimal time investment
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-6 bg-neutral-800/60 rounded-xl border border-neutral-700 hover:border-primary-600/50 transition-all duration-200"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white mb-4 leading-relaxed">"{testimonial.content}"</p>
                <div className="border-t border-neutral-700 pt-4">
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-neutral-400 text-sm">{testimonial.role}</div>
                  <div className="text-primary-400 text-sm mt-1">{testimonial.beforeAfter}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-24 bg-neutral-900">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-neutral-400">
              Choose the plan that works for your commitment level
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl border transition-all duration-200 ${
                  plan.popular
                    ? 'border-primary-600 bg-gradient-to-b from-primary-600/10 to-neutral-800/50 scale-105'
                    : 'border-neutral-700 bg-neutral-800/50 hover:border-neutral-600'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-neutral-400 mb-4">{plan.description}</p>
                  <div className="mb-4">
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                    <span className="text-neutral-400 ml-2">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-neutral-300">
                      <CheckIcon className="w-5 h-5 text-primary-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/login"
                  className={`block w-full py-4 rounded-lg font-semibold text-center transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white shadow-lg shadow-primary-600/25'
                      : 'bg-neutral-700 hover:bg-neutral-600 text-white'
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
      <div className="py-24 bg-gradient-to-r from-primary-900 via-primary-800 to-secondary-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Physique?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join 10,000+ busy professionals who chose the smarter path to fitness.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              to="/login"
              className="px-8 py-4 bg-white text-primary-900 rounded-lg font-semibold text-lg hover:bg-neutral-100 transition-colors"
            >
              Start Your Transformation
            </Link>
            <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-900 transition-colors">
              Try Demo Account
            </button>
          </div>

          <p className="text-primary-200 text-sm">
            7-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 bg-neutral-900 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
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