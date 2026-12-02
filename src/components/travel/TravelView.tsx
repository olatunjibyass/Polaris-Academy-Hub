import React from 'react';
import {
  Plane,
  Globe,
  Compass,
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  Briefcase,
  Home,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TravelView: React.FC = () => {
  const { setCurrentPage } = useApp();

  const destinations = [
    {
      region: 'United Kingdom',
      tag: 'UK Pathways',
      summary: 'Tailored support for individuals and families exploring academic, career, and settlement opportunities across England, Scotland, Wales, and Northern Ireland.',
      highlights: [
        'School & university pathway orientation',
        'Family transition & local community integration',
        'Pre-arrival planning & milestone checklists'
      ]
    },
    {
      region: 'North America',
      tag: 'US & Canada',
      summary: 'Guidance for relocating families and young adults navigating educational systems, career launches, and neighborhood transitions across the United States and Canada.',
      highlights: [
        'K–12 school district & youth program matching',
        'Young adult career & college readiness',
        'Settlement guidance & local resource connections'
      ]
    },
    {
      region: 'Europe',
      tag: 'European Hubs',
      summary: 'Structured cross-border relocation planning to help individuals and families explore emerging academic and professional opportunities throughout Europe.',
      highlights: [
        'International & local schooling guidance',
        'Cultural readiness & family adjustment support',
        'Personalized transition roadmaps'
      ]
    }
  ];

  const supportPillars = [
    {
      icon: GraduationCap,
      title: 'Education & Youth Continuity',
      desc: 'Helping families align school enrollment, enrichment programs, and academic readiness before and after arriving in a new country.'
    },
    {
      icon: Briefcase,
      title: 'Opportunity Exploration',
      desc: 'Supporting individuals and young adults as they evaluate career pathways, training options, and long-term growth opportunities abroad.'
    },
    {
      icon: Home,
      title: 'Confident Family Settlement',
      desc: 'Practical preparation, orientation guidance, and community connection so every family member feels supported from day one.'
    }
  ];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Hero Banner */}
        <div className="bg-[#063A25] rounded-3xl p-8 sm:p-14 text-white border border-[#C5A021]/30 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#031D13] border border-[#C5A021]/40 text-[#FFD700] text-xs font-bold uppercase tracking-wider">
              <Plane className="w-3.5 h-3.5 text-[#C5A021]" />
              <span>Travel &amp; Relocation Support</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight">
              Travel &amp; Global Relocation Support
            </h1>

            <p className="text-sm sm:text-base text-emerald-100/95 leading-relaxed">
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
                  setCurrentPage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-xl border border-white/25 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="w-4 h-4 text-[#FFD700]" />
              </button>
            </div>
          </div>
        </div>

        {/* Regional Destinations Grid */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#063A25] border border-emerald-200 text-xs font-black uppercase tracking-wider">
              <Globe className="w-3.5 h-3.5 text-[#C5A021]" />
              <span>Supported Destinations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#063A25] font-heading">
              Moving to the UK, North America &amp; Europe
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {destinations.map((dest) => (
              <div
                key={dest.region}
                className="bg-white rounded-3xl p-8 border border-emerald-100 hover:border-[#C5A021] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#063A25] flex items-center justify-center">
                      <Compass className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-amber-50 text-[#063A25] border border-[#C5A021]/40">
                      {dest.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-[#063A25] font-heading">{dest.region}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{dest.summary}</p>

                  <ul className="space-y-2 pt-3 border-t border-slate-100">
                    {dest.highlights.map((item) => (
                      <li key={item} className="text-xs text-slate-700 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A021] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://app.acuityscheduling.com/schedule.php?owner=40157348"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#063A25] hover:bg-[#094D32] text-white text-xs font-bold text-center transition-colors border border-[#C5A021]/40"
                >
                  Schedule Planning Call
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* How Our Travel & Relocation Support Helps */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-emerald-100 shadow-sm space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold text-[#C5A021] uppercase tracking-wider">
              End-to-End Guidance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#063A25] font-heading">
              How We Support Your Move
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every individual and family journey is unique. Our advisors provide practical, structured guidance so you can plan your transition with clarity and peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {supportPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-slate-50 rounded-2xl p-6 border border-emerald-100/80 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#063A25] text-[#FFD700] flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#063A25] font-heading">{pillar.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#C5A021] shrink-0" />
              <span>Personalized consultations available for individuals, young adults, and relocating families.</span>
            </div>
            <a
              href="https://app.acuityscheduling.com/schedule.php?owner=40157348"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-xs font-black text-[#063A25] hover:text-emerald-800 underline shrink-0"
            >
              <span>Book an Appointment &rarr;</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
