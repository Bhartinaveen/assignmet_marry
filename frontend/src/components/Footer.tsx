import Link from 'next/link';
import { Heart, Mail, Globe, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-stone-950 text-stone-300 py-16 relative z-20 overflow-hidden mt-auto border-t border-white/5">
      {/* Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-amber-500 flex items-center justify-center text-white shadow-lg">
              <Heart className="w-5 h-5" />
            </div>
            <span className="font-serif font-bold text-2xl text-white tracking-tight">Matchmaker</span>
          </div>
          <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
            Discover your perfect match through advanced AI compatibility algorithms. 
            Join the most exclusive network of high-quality professionals today.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors hover:text-white"><Mail className="w-4 h-4" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors hover:text-white"><Globe className="w-4 h-4" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors hover:text-white"><Phone className="w-4 h-4" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors hover:text-white"><MapPin className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6 font-serif tracking-wide">Quick Links</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link href="#" className="hover:text-rose-400 transition-colors">Find Matches</Link></li>
            <li><Link href="#" className="hover:text-rose-400 transition-colors">Success Stories</Link></li>
            <li><Link href="#" className="hover:text-rose-400 transition-colors">Pricing Plans</Link></li>
            <li><Link href="#" className="hover:text-rose-400 transition-colors">About Us</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white font-bold mb-6 font-serif tracking-wide">Legal</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link href="#" className="hover:text-rose-400 transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-rose-400 transition-colors">Terms of Service</Link></li>
            <li><Link href="#" className="hover:text-rose-400 transition-colors">Cookie Policy</Link></li>
            <li><Link href="#" className="hover:text-rose-400 transition-colors">Contact Support</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-stone-500 font-medium">
          &copy; {new Date().getFullYear()} Matchmaker Inc. All rights reserved.
        </div>
        <div className="text-sm text-stone-500 font-medium flex items-center gap-2">
          Designed with <Heart className="w-3 h-3 text-rose-500" /> for the future of dating.
        </div>
      </div>
    </footer>
  );
}
