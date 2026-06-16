'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Search, Users, LogOut, ArrowRight, User, MapPin, Heart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface Customer {
  _id: string;
  firstName: string;
  lastName: string;
  age: number;
  city: string;
  maritalStatus: string;
  gender: string;
}

export default function DashboardPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const router = useRouter();

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await api.get('/customers');
        setCustomers(res.data);
      } catch (err) {
        console.error(err);
        if ((err as any).response?.status === 401) {
          router.push('/login');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchCustomers();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  // Reset to first page when searching
  const handleSearchChange = (val: string) => {
    setSearch(val);
    setCurrentPage(1);
  };

  const filteredCustomers = customers.filter(c => 
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  );

  const ITEMS_PER_PAGE = 20;
  const totalPages = Math.ceil(filteredCustomers.length / ITEMS_PER_PAGE);
  const paginatedCustomers = filteredCustomers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );



  return (
    <div className="min-h-screen relative bg-white overflow-hidden">
      {/* Beautiful Glowing Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-rose-200/40 blur-[100px] mix-blend-multiply" />
        <div className="absolute top-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-amber-100/50 blur-[100px] mix-blend-multiply" />
        <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-purple-100/50 blur-[120px] mix-blend-multiply" />
      </div>

      <div className="relative z-10">
        {/* Navbar */}
        <nav className="bg-white/80 backdrop-blur-xl fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center border-b border-stone-100 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-rose-500 p-2 rounded-xl shadow-sm">
            <Users className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold text-stone-800 font-serif">Matchmaker Hub</h1>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-stone-500 hover:text-rose-500 transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8 pt-28">
        {/* Hero Header */}
        <div className="mb-12 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-rose-200/40 via-transparent to-amber-200/40 rounded-[32px] -z-10 blur-2xl"></div>
          <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[32px] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
            
            {/* Decorative background element for the card */}
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br from-rose-100 to-amber-50 rounded-full blur-3xl opacity-60"></div>
            
            {/* Left Column: Text and Search */}
            <div className="max-w-xl relative z-10 flex flex-col justify-center">
              <div className="inline-flex w-fit items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold uppercase tracking-widest mb-6 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                Active Matchmaker
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-800 font-serif tracking-tight mb-4 leading-tight">
                Client Directory
              </h2>
              <p className="text-stone-500 text-lg mb-8">
                Manage your {customers.length} clients and discover perfect matches across the network.
              </p>
            
              <div className="w-full relative z-10">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-rose-200 to-amber-200 rounded-full blur opacity-40 group-hover:opacity-70 transition duration-500"></div>
                  <div className="relative">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search by name or city..."
                      className="w-full pl-14 pr-16 py-4.5 rounded-full border-2 border-white bg-white/90 backdrop-blur-md focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all shadow-md text-stone-800 placeholder-stone-400 text-base"
                      value={search}
                      onChange={(e) => handleSearchChange(e.target.value)}
                    />
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
                      <button className="bg-stone-800 hover:bg-rose-500 text-white p-2.5 rounded-full transition-colors shadow-sm">
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Beautiful Image */}
            <div className="hidden md:block w-[300px] h-[300px] lg:w-[380px] lg:h-[380px] relative z-10 rounded-[28px] overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 border-4 border-white/80">
              <Image 
                src="/hero_matchmaker.png" 
                alt="Happy diverse couple laughing" 
                fill 
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/20 to-transparent"></div>
            </div>

          </div>
        </div>

        {/* Client Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
            {paginatedCustomers.map((customer, index) => {
              // Calculate global index for color assignment so colors don't jump around when paging
              const globalIndex = (currentPage - 1) * ITEMS_PER_PAGE + index;
              
              // Match screenshot vibrant pastel solid colors
              const colors = [
                'bg-[#6ef0bd] text-emerald-900', // Mint Green
                'bg-[#a3cbfc] text-blue-900',    // Soft Blue
                'bg-[#ffc4d9] text-pink-900',    // Soft Pink
                'bg-[#fed8a7] text-orange-900',  // Peach/Orange
                'bg-[#c4b5fd] text-purple-900',  // Lavender
                'bg-[#fca5a5] text-red-900'      // Coral
              ];
              const colorClass = colors[globalIndex % colors.length];
              const [bgColor, textColor] = colorClass.split(' ');

              return (
                <Link href={`/profile/${customer._id}`} key={customer._id}>
                  <div className="group bg-white rounded-[16px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full flex flex-col relative overflow-hidden border border-stone-100">
                    
                    {/* Top colored half */}
                    <div className={`h-28 w-full ${bgColor} relative transition-colors duration-300`}>
                      {/* Top right floating icon button (like screenshot) */}
                      <div className="absolute top-3 right-3">
                        <div className="w-6 h-6 rounded-full bg-white/40 text-white flex items-center justify-center backdrop-blur-sm">
                          <span className="text-lg font-bold leading-none -mt-0.5">+</span>
                        </div>
                      </div>
                      

                    </div>

                    {/* Bottom half */}
                    <div className="px-6 pb-6 pt-0 flex-1 flex flex-col items-center text-center relative">
                      {/* Overlapping Avatar */}
                      <div className="w-16 h-16 -mt-8 mb-3 rounded-full bg-white p-1 shadow-sm z-10 mx-auto">
                        <img 
                          src={`https://randomuser.me/api/portraits/${customer.gender.toLowerCase() === 'male' ? 'men' : 'women'}/${customer.firstName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % 90}.jpg`}
                          alt={`${customer.firstName} ${customer.lastName}`}
                          className="w-full h-full rounded-full object-cover"
                        />
                      </div>

                      {/* Name (Script/Serif) */}
                      <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-amber-500 font-serif mb-3">
                        {customer.firstName} {customer.lastName}
                      </h3>

                      {/* Descriptive Paragraph (Matches screenshot format) */}
                      <p className="text-stone-500 text-[11px] leading-relaxed mb-6 font-medium">
                        Hi! I am {customer.firstName}. I am {customer.age} years old from {customer.city}. Currently {customer.maritalStatus.toLowerCase()}.
                        <br/><span className="text-stone-400 text-[10px] uppercase mt-2 block">{customer.gender}</span>
                      </p>
                      
                      {/* Bottom Footer Area (Icons matching screenshot) */}
                      <div className="mt-auto w-full flex justify-center gap-6 text-stone-300">
                        <div className="hover:text-stone-600 transition-colors tooltip" title={`Age: ${customer.age}`}><User className="w-[14px] h-[14px]" /></div>
                        <div className="hover:text-stone-600 transition-colors tooltip" title={`City: ${customer.city}`}><MapPin className="w-[14px] h-[14px]" /></div>

                        <div className="hover:text-stone-600 transition-colors tooltip" title="View Profile"><ArrowRight className="w-[14px] h-[14px]" /></div>
                      </div>
                    </div>

                  </div>
                </Link>
              );
            })}
          </div>
        )}
        
        {/* Pagination Controls */}
        {!loading && totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-4">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-6 py-3 rounded-full font-bold text-stone-600 bg-white border border-stone-200 hover:bg-stone-50 hover:text-stone-800 disabled:opacity-50 disabled:hover:bg-white shadow-sm transition-all"
            >
              Previous
            </button>
            <div className="text-stone-500 font-medium">
              Page <span className="text-stone-800 font-bold">{currentPage}</span> of <span className="text-stone-800 font-bold">{totalPages}</span>
            </div>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-6 py-3 rounded-full font-bold text-white bg-stone-800 hover:bg-rose-500 disabled:opacity-50 shadow-sm transition-colors"
            >
              Next
            </button>
          </div>
        )}
        
        {!loading && filteredCustomers.length === 0 && (
          <div className="text-center py-20 text-stone-500">
            No clients found matching your search.
          </div>
        )}
      </main>
      </div>
    </div>
  );
}
