'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Heart, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      router.push('/dashboard');
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdfaf8] p-4 sm:p-8">
      
      <div className="w-full max-w-5xl bg-[#f8f9fa] rounded-[40px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row p-3 sm:p-5 overflow-hidden">
        
        {/* Left Side: Form */}
        <div className="flex-1 flex flex-col justify-center px-8 lg:px-20 py-12 relative z-10">
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-4xl font-bold text-stone-900 tracking-tight font-serif">Welcome Back</h1>
            <p className="text-stone-500 font-medium mt-3 text-sm">Sign in to Matchmaker Hub to manage your clients</p>
          </div>

          {error && (
            <div className="bg-rose-100 text-rose-600 p-4 rounded-xl mb-6 text-center text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <input
                type="text"
                autoComplete="off"
                className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-100 text-stone-800 placeholder-stone-400 focus:bg-white focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all outline-none font-medium shadow-sm"
                placeholder="Email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-100 text-stone-800 placeholder-stone-400 focus:bg-white focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all outline-none font-medium shadow-sm"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                >
                  {showPassword ? (
                    <Eye className="w-5 h-5" />
                  ) : (
                    <EyeOff className="w-5 h-5" />
                  )}
                </button>
              </div>
              <div className="flex justify-end mt-2">
                <a href="#" className="text-xs text-stone-500 hover:text-stone-700 font-medium">Recovery Password</a>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white font-black py-4 rounded-2xl shadow-[0_10px_25px_-5px_rgba(244,63,94,0.3)] hover:shadow-[0_15px_30px_-5px_rgba(244,63,94,0.4)] transition-all active:scale-95 text-base mt-2"
            >
              Sign In
            </button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-stone-500 text-sm font-medium">
              Don't have an account?{' '}
              <a href="/register" className="text-rose-500 font-bold hover:text-amber-500 transition-colors">
                Register
              </a>
            </p>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="hidden lg:block lg:w-[500px] relative rounded-[32px] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop')" }}
          ></div>
          {/* Subtle gradient overlay to make text pop if added */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          
          <div className="absolute bottom-10 left-10 right-10">
            <h3 className="text-white font-serif text-2xl mb-2 opacity-100">Connect Hearts.</h3>
            <p className="text-stone-200 text-sm mb-4">Your journey to finding the perfect match begins here.</p>
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/20 backdrop-blur-sm transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
              </button>
              <button className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/20 backdrop-blur-sm transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </button>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
