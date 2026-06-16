'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { ArrowLeft, Briefcase, GraduationCap, Heart, MapPin, User, Info, CheckCircle2, ShieldAlert, Sparkles, Send, X, BrainCircuit, Medal } from 'lucide-react';
import Link from 'next/link';

const formatText = (text: string) => {
  if (!text) return null;
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-bold text-stone-900">{part.slice(2, -2).replace(/\*/g, '')}</strong>;
    }
    return <span key={i}>{part.replace(/\*/g, '')}</span>;
  });
};

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;
  const router = useRouter();
  
  const [customer, setCustomer] = useState<any>(null);
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [sentMatches, setSentMatches] = useState<Set<string>>(new Set());
  const [selectedMatch, setSelectedMatch] = useState<any>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get(`/customers/${id}`);
        setCustomer(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedMatch) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedMatch]);

  const loadMatches = async () => {
    setLoadingMatches(true);
    try {
      const res = await api.get(`/matches/${id}`);
      setMatches(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMatches(false);
    }
  };

  const handleSendMatch = async (matchId: string, intro: string) => {
    try {
      await api.post('/matches/send', { customerId: id, matchId, introMessage: intro });
      setSentMatches(new Set([...sentMatches, matchId]));
      alert('Match sent successfully!'); // In real app use a toast
    } catch (err) {
      console.error(err);
      alert('Failed to send match');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!customer) return <div>Customer not found</div>;

  return (
    <div className="min-h-screen bg-white pb-20 relative overflow-hidden">
      {/* Beautiful Glowing Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-rose-200/40 blur-[100px] mix-blend-multiply" />
        <div className="absolute top-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-amber-100/50 blur-[100px] mix-blend-multiply" />
        <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-purple-100/50 blur-[120px] mix-blend-multiply" />
      </div>

      <nav className="bg-white/80 backdrop-blur-xl sticky top-0 z-50 px-6 py-4 border-b border-stone-100 shadow-sm mb-8 relative">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-stone-600" />
          </Link>
          <h1 className="text-xl font-bold text-stone-800 font-serif">Profile Details</h1>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        {/* Left Column: Biodata */}
        <div className="lg:col-span-1 space-y-6">
          {/* Main Card */}
          <div className="bg-white/70 backdrop-blur-md rounded-[24px] p-8 border border-stone-100 shadow-sm relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-full h-32 bg-gradient-to-r from-rose-100 to-amber-100 opacity-50 z-0"></div>
            
            <div className="flex items-center gap-6 mb-8 relative z-10">
              <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-xl transform rotate-3 relative border-4 border-white">
                <img 
                  src={`https://randomuser.me/api/portraits/${customer.gender.toLowerCase() === 'male' ? 'men' : 'women'}/${customer.firstName.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0) % 90}.jpg`}
                  alt={`${customer.firstName} ${customer.lastName}`}
                  className="w-full h-full object-cover -rotate-3 scale-110"
                />
              </div>
              <div>
                <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-amber-500 tracking-tight font-serif pb-1">{customer.firstName} {customer.lastName}</h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className="bg-stone-100 text-stone-600 px-3 py-1 rounded-lg text-sm font-bold">
                    {customer.age} yrs
                  </span>
                  <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-lg text-sm font-bold">
                    {customer.gender}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4 relative z-10 bg-stone-50/80 p-6 rounded-2xl border border-stone-100">
              <div className="flex items-center">
                <span className="w-32 text-stone-500 font-medium text-sm">Location</span>
                <span className="font-bold text-stone-800">{customer.city}, {customer.country}</span>
              </div>
              <div className="flex items-center">
                <span className="w-32 text-stone-500 font-medium text-sm">Marital Status</span>
                <span className="font-bold text-stone-800">{customer.maritalStatus}</span>
              </div>
              <div className="flex items-center">
                <span className="w-32 text-stone-500 font-medium text-sm">Religion</span>
                <span className="font-bold text-stone-800">{customer.religion}</span>
              </div>
              {customer.caste !== 'None' && (
                <div className="flex items-center">
                  <span className="w-32 text-stone-500 font-medium text-sm">Caste</span>
                  <span className="font-bold text-stone-800">{customer.caste}</span>
                </div>
              )}
              <div className="flex items-center">
                <span className="w-32 text-stone-500 font-medium text-sm">Height</span>
                <span className="font-bold text-stone-800">{customer.height} cm</span>
              </div>
            </div>
          </div>

          {/* Education & Profession */}
          <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-stone-100 shadow-sm">
            <h3 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" /> Background
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-stone-50 pb-2">
                <span className="text-stone-500">College</span>
                <span className="font-medium text-stone-800">{customer.undergradCollege}</span>
              </div>
              <div className="flex justify-between border-b border-stone-50 pb-2">
                <span className="text-stone-500">Degree</span>
                <span className="font-medium text-stone-800">{customer.degree}</span>
              </div>
              <div className="flex justify-between border-b border-stone-50 pb-2">
                <span className="text-stone-500">Designation</span>
                <span className="font-medium text-stone-800">{customer.designation}</span>
              </div>
              <div className="flex justify-between border-b border-stone-50 pb-2">
                <span className="text-stone-500">Company</span>
                <span className="font-medium text-stone-800">{customer.currentCompany}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Income</span>
                <span className="font-medium text-stone-800">₹{customer.income.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-stone-100 shadow-sm">
            <h3 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" /> Preferences & Family
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-stone-50 pb-2">
                <span className="text-stone-500">Want Kids</span>
                <span className="font-medium text-stone-800">{customer.wantKids}</span>
              </div>
              <div className="flex justify-between border-b border-stone-50 pb-2">
                <span className="text-stone-500">Relocate</span>
                <span className="font-medium text-stone-800">{customer.openToRelocate}</span>
              </div>
              <div className="flex justify-between border-b border-stone-50 pb-2">
                <span className="text-stone-500">Pets</span>
                <span className="font-medium text-stone-800">{customer.openToPets}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Languages</span>
                <span className="font-medium text-stone-800 text-right">{customer.languagesKnown.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Matches */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Matchmaker Header */}
          <div className="relative overflow-hidden bg-gradient-to-br from-rose-400 to-amber-500 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-rose-200/30 rounded-full blur-2xl"></div>
            
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl font-black flex items-center justify-center md:justify-start gap-3 mb-2">
                <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md">
                  <BrainCircuit className="w-6 h-6 text-rose-100" />
                </div>
                AI Matchmaker
              </h2>
              <p className="text-rose-100 mt-1 max-w-md">Find the perfect match for {customer.firstName} using Gemini AI's advanced compatibility analysis.</p>
            </div>
            
            <button 
              onClick={loadMatches}
              disabled={loadingMatches}
              className="relative z-10 bg-white text-rose-900 px-8 py-4 rounded-2xl font-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:-translate-y-1 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none whitespace-nowrap flex items-center gap-2"
            >
              {loadingMatches ? (
                <><div className="animate-spin w-5 h-5 border-2 border-rose-900 border-t-transparent rounded-full"></div> Analyzing...</>
              ) : 'Find Matches'}
            </button>
          </div>

          {loadingMatches && (
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-12 text-center border border-stone-100">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-rose-500 mx-auto mb-4"></div>
              <h3 className="text-lg font-semibold text-stone-800">Gemini AI is analyzing profiles...</h3>
              <p className="text-stone-500 text-sm mt-2">Checking compatibility, values, and generating insights.</p>
            </div>
          )}

          {!loadingMatches && matches.length > 0 && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
              {matches.map((matchData, index) => (
                <div key={matchData.customer._id} className="group bg-white/70 backdrop-blur-md rounded-3xl p-1 border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                  {/* Premium Gradient Border effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-300 via-transparent to-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  
                  <div className="bg-white rounded-[23px] p-5 md:p-6 relative z-10 h-full flex flex-col justify-between">
                    
                    {index === 0 && (
                      <div className="absolute top-0 right-6 bg-gradient-to-b from-yellow-400 to-amber-500 text-yellow-950 text-[10px] font-black px-4 py-1.5 rounded-b-xl shadow-md uppercase tracking-widest flex items-center gap-1">
                        <Medal className="w-3 h-3" /> Top Match
                      </div>
                    )}
                    
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-inner flex-shrink-0 border-2 border-stone-100">
                          <img 
                            src={`https://randomuser.me/api/portraits/${matchData.customer.gender.toLowerCase() === 'male' ? 'men' : 'women'}/${matchData.customer.firstName.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0) % 90}.jpg`}
                            alt={`${matchData.customer.firstName} ${matchData.customer.lastName}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="text-lg md:text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-amber-500 tracking-tight font-serif pb-0.5">
                            {matchData.customer.firstName} {matchData.customer.lastName}
                          </h3>
                          <p className="text-stone-500 text-[11px] md:text-xs font-medium mt-0.5">
                            {matchData.customer.age} yrs • {matchData.customer.city} • {matchData.customer.designation}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end pt-1">
                        <span className="text-[9px] md:text-[10px] uppercase font-black tracking-widest text-stone-400 mb-1">Match Score</span>
                        <span className={`text-lg md:text-xl font-black px-3 py-1 rounded-xl shadow-sm ${
                          matchData.matchPercentage >= 90 ? 'bg-green-100 text-green-700' : 
                          matchData.matchPercentage >= 80 ? 'bg-blue-100 text-blue-700' : 
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {matchData.matchPercentage}%
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-2xl p-3 mb-4 border border-rose-100/50">
                        <div className="text-xs md:text-sm text-stone-700 leading-relaxed font-medium line-clamp-3">
                          {formatText(matchData.explanation)}
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => setSelectedMatch(matchData)}
                        className="w-full py-3 rounded-xl border-2 border-stone-100 text-stone-600 text-[13px] font-bold hover:border-primary hover:bg-primary/5 hover:text-primary transition-all flex items-center justify-center gap-2"
                      >
                        <BrainCircuit className="w-3.5 h-3.5" /> View Full AI Analysis
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal for Detailed Analysis */}
      {selectedMatch && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-stone-900/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 md:p-8 flex flex-col gap-8 animate-in fade-in zoom-in-95 duration-200">
            
            <button 
              onClick={() => setSelectedMatch(null)} 
              className="absolute top-6 right-6 p-2 bg-stone-100 text-stone-500 hover:bg-rose-100 hover:text-rose-600 rounded-full transition-colors z-20 cursor-pointer shadow-sm"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-inner flex-shrink-0 border-2 border-stone-100">
                <img 
                  src={`https://randomuser.me/api/portraits/${selectedMatch.customer.gender.toLowerCase() === 'male' ? 'men' : 'women'}/${selectedMatch.customer.firstName.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0) % 90}.jpg`}
                  alt={`${selectedMatch.customer.firstName} ${selectedMatch.customer.lastName}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-amber-500 tracking-tight font-serif pb-1">
                  {selectedMatch.customer.firstName} {selectedMatch.customer.lastName}
                </h3>
                <p className="text-stone-500 font-medium mt-1">
                  {selectedMatch.customer.age} yrs • {selectedMatch.customer.city} • {selectedMatch.customer.designation}
                </p>
              </div>
              <div className="ml-auto pr-12">
                <div className="flex flex-col items-end">
                  <span className="text-xs uppercase font-black tracking-widest text-stone-400 mb-1">Match Score</span>
                  <span className={`text-3xl font-black px-4 py-1 rounded-xl shadow-sm ${
                    selectedMatch.matchPercentage >= 90 ? 'bg-green-100 text-green-700' : 
                    selectedMatch.matchPercentage >= 80 ? 'bg-blue-100 text-blue-700' : 
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {selectedMatch.matchPercentage}%
                  </span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-2xl p-6 border border-rose-100/50">
              <h4 className="text-sm font-black text-rose-900 mb-4 flex items-center gap-2 uppercase tracking-wider">
                <div className="bg-rose-100 p-1.5 rounded-lg"><BrainCircuit className="w-5 h-5 text-rose-500" /></div>
                Full AI Analysis
              </h4>
              <div className="text-base text-stone-700 leading-relaxed font-medium">
                {formatText(selectedMatch.explanation)}
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100">
                <h4 className="font-black text-green-600 flex items-center gap-2 mb-4 uppercase tracking-wider text-xs">
                  <div className="bg-green-100 p-1.5 rounded-md"><CheckCircle2 className="w-4 h-4" /></div>
                  Strengths
                </h4>
                <ul className="space-y-3">
                  {selectedMatch.strengths.map((s: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-stone-600 font-medium">
                      <span className="w-2 h-2 rounded-full bg-green-400 mt-1.5 flex-shrink-0 shadow-sm"></span>
                      <span className="leading-relaxed">{formatText(s)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {selectedMatch.risks && selectedMatch.risks.length > 0 && (
                <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100">
                  <h4 className="font-black text-orange-500 flex items-center gap-2 mb-4 uppercase tracking-wider text-xs">
                    <div className="bg-orange-100 p-1.5 rounded-md"><ShieldAlert className="w-4 h-4" /></div>
                    Potential Risks
                  </h4>
                  <ul className="space-y-3">
                    {selectedMatch.risks.map((r: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-stone-600 font-medium">
                        <span className="w-2 h-2 rounded-full bg-orange-400 mt-1.5 flex-shrink-0 shadow-sm"></span>
                        <span className="leading-relaxed">{formatText(r)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            
            {/* Bottom Section: Intro Message & Action */}
            <div className="flex flex-col md:flex-row gap-6 items-stretch border-t border-stone-100 pt-8 mt-2">
              <div className="bg-stone-50 rounded-2xl p-6 flex-1 border border-stone-100 relative group-hover:bg-rose-50/50 transition-colors">
                <h4 className="text-xs font-black text-stone-400 mb-4 uppercase tracking-widest">Suggested Intro Message</h4>
                <div className="relative pl-8">
                  <span className="absolute left-0 top-[-10px] text-5xl text-stone-300 font-serif leading-none">"</span>
                  <p className="text-base text-stone-700 font-medium italic leading-relaxed relative z-10">
                    {formatText(selectedMatch.intro)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center">
                <button 
                  onClick={() => {
                    handleSendMatch(selectedMatch.customer._id, selectedMatch.intro);
                    setTimeout(() => setSelectedMatch(null), 1000); // Close modal after sending
                  }}
                  disabled={sentMatches.has(selectedMatch.customer._id)}
                  className={`w-full md:w-auto px-10 py-6 rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-sm hover:shadow-md h-full text-lg ${
                    sentMatches.has(selectedMatch.customer._id) 
                      ? 'bg-green-100 text-green-700 cursor-not-allowed border border-green-200'
                      : 'bg-rose-500 text-white hover:-translate-y-1 hover:bg-rose-600 active:scale-95 shadow-rose-200 shadow-lg'
                  }`}
                >
                  {sentMatches.has(selectedMatch.customer._id) ? (
                    <>Match Sent <CheckCircle2 className="w-6 h-6" /></>
                  ) : (
                    <>Send Match <Send className="w-6 h-6" /></>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
