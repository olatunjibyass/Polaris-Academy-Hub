import React from 'react';
import { Compass, CalendarCheck, ArrowRight, CheckCircle2, Plane } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const RelocationSupportSection: React.FC = () => {
  const { setCurrentPage } = useApp();

  const regions = [
    {
      name: 'United Kingdom',
      detail: 'Education pathways, career transitions & family settlement guidance'
    },
    {
      name: 'North America',
      detail: 'U.S. & Canada community integration, schooling & opportunity navigation'
    },
    {
      name: 'Europe',
      detail: 'Cross-border relocation planning, academic readiness & local orientation'
    }
  ];

  return (
    <section id="travel" className="py-12 bg-gradient-to-br from-[#031D13] via-[#063A25] to-[#042417] text-white border-b border-[#C5A021]/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/5 backdrop-blur-md border border-[#C5A021]/40 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A021]/20 border border-[#C5A021]/50 text-[#FFD700] text-xs font-extrabold uppercase tracking-wider">
                <Plane className="w-3.5 h-3.5" />
                <span>Travel</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading leading-tight">
                Travel &amp;{' '}
                <span className="text-[#FFD700]">Global Relocation Support</span>
              </h2>

              <p className="text-sm sm:text-base text-emerald-50 leading-relaxed font-normal">
                We now offer relocation support, helping individuals and families explore opportunities and make their move to the UK, North America, and Europe with confidence.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href="https://app.acuityscheduling.com/schedule.php?owner=40157348"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#C5A021] via-[#D4AF37] to-[#C5A021] hover:from-[#D4AF37] hover:to-[#FFD700] text-slate-950 font-black px-6 py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book Relocation Consultation</span>
                </a>

                <button
                  onClick={() => {
                    setCurrentPage('travel');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-xl border border-white/25 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <span>Explore Travel Section</span>
                  <ArrowRight className="w-4 h-4 text-[#FFD700]" />
                </button>
              </div>
            </div>

            {/* Right Destination Highlights */}
            <div className="lg:col-span-5 space-y-3">
              {regions.map((region) => (
                <div
                  key={region.name}
                  className="bg-white/10 hover:bg-white/15 border border-white/15 hover:border-[#C5A021]/60 rounded-2xl p-4 transition-all flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#031D13] border border-[#C5A021]/50 text-[#FFD700] flex items-center justify-center shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-black text-white font-heading">{region.name}</h3>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD700]" />
                    </div>
                    <p className="text-xs text-emerald-100/90 leading-relaxed">{region.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
