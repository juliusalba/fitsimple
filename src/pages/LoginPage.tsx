import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BoltIcon, ArrowRightIcon } from '@heroicons/react/24/solid';
import StickyNav from '../components/StickyNav';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn, signUp, loading: authLoading, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [copied, setCopied] = useState<null | 'email' | 'password'>(null);

  // Removed demo auto-login and button; use normal credentials login

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await signIn(email, password);
        navigate('/dashboard');
      } else {
        await signUp(email, password);
        navigate('/onboarding');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy(text: string, field: 'email' | 'password') {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(field);
      setTimeout(() => setCopied(null), 1500);
    } catch (err) {
      console.error('Clipboard copy failed:', err);
    }
  }

  // Redirect to dashboard once authenticated and auth context finished loading
  useEffect(() => {
    if (user && !authLoading) {
      console.log('➡️ LoginPage: authenticated user detected, redirecting to /dashboard');
      navigate('/dashboard');
    }
  }, [user, authLoading, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 via-slate-900 to-emerald-950 flex flex-col">
      <StickyNav />
      <div className="flex-1 flex items-center justify-center px-4 py-8">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-full blur-2xl"></div>
      </div>
      
      <div className="w-full max-w-xs relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl mb-4 shadow-md shadow-emerald-500/20 mx-auto">
            <BoltIcon className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white to-neutral-300 bg-clip-text text-transparent mb-2">
            FitSimple
          </h1>
          <p className="text-sm text-neutral-400">
            Look better than 95% with 2-3 workouts/week
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-5">
          <div className="flex gap-1 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-lg text-sm font-medium transition-colors ${
                isLogin
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm shadow-emerald-500/20'
                  : 'bg-white/10 text-neutral-300 hover:bg-white/20'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-lg text-sm font-medium transition-colors ${
                !isLogin
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm shadow-emerald-500/20'
                  : 'bg-white/10 text-neutral-300 hover:bg-white/20'
              }`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-xs text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-neutral-300 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-3 bg-white/5 border border-white/20 rounded-lg text-white text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-transparent transition-all"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-neutral-300 mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 px-3 bg-white/5 border border-white/20 rounded-lg text-white text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-transparent transition-all"
                placeholder="Enter password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm"
            >
              {loading ? (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : null}
              {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account'}
            </button>

            {/* Demo account login removed; use credentials via the form */}
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-neutral-500">
              Demo account includes sample workouts, nutrition data, and progress tracking
            </p>
          </div>

          {/* Demo Credentials Display */}
          <div className="mt-5 rounded-xl border border-neutral-200/70 bg-white/70 backdrop-blur p-4 sm:p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <BoltIcon className="h-5 w-5 text-primary-600" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-neutral-800">Demo Account</h3>
            </div>
            <p className="mt-1 text-xs text-neutral-600">Use for a quick walkthrough of workouts, nutrition, and progress.</p>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center justify-between rounded-lg bg-neutral-100 px-3 py-2">
                <div className="text-sm text-neutral-800">
                  <span className="font-medium">Email:</span>
                  <code className="ml-2 rounded bg-white px-1.5 py-0.5">demo@fitsimple.com</code>
                </div>
                <button
                  type="button"
                  className="text-xs font-medium text-primary-700 hover:text-primary-800"
                  onClick={() => handleCopy('demo@fitsimple.com', 'email')}
                  aria-label="Copy demo email"
                >
                  {copied === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-neutral-100 px-3 py-2">
                <div className="text-sm text-neutral-800">
                  <span className="font-medium">Password:</span>
                  <code className="ml-2 rounded bg-white px-1.5 py-0.5">demo123</code>
                </div>
                <button
                  type="button"
                  className="text-xs font-medium text-primary-700 hover:text-primary-800"
                  onClick={() => handleCopy('demo123', 'password')}
                  aria-label="Copy demo password"
                >
                  {copied === 'password' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <p className="mt-2 text-xs text-neutral-500">Enter these above to sign in. Credentials are for demo use only.</p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
