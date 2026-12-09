import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  GraduationCap,
  LayoutGrid,
  ListChecks,
  Mail,
  MapPin,
  Menu,
  Phone,
  Play,
  RotateCcw,
  Search,
  Send,
  Shield,
  Users,
  X
} from 'lucide-react';
import {
  FAQ_ITEMS,
  JOURNEY_STEPS,
  LAB_SCENARIOS,
  TECHNOLOGY_TRACKS,
  TRACK_CATEGORIES,
  buildWhatsAppUrl
} from '../data/career365Data';
import PlacementCompanies from '../Components/PlacementCompanies';

/**
 * Crisp inline WhatsApp SVG icon for universal brand recognition.
 */
const WhatsAppIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.614 4.65 1.78 6.674L2.55 29.45l6.948-1.822A13.28 13.28 0 0 0 16.004 29.333c7.363 0 13.33-5.973 13.33-13.333 0-7.36-5.967-13.333-13.33-13.333zm7.777 18.814c-.324.912-1.897 1.745-2.62 1.855-.672.103-1.523.146-2.46-.153-.567-.182-1.296-.424-2.23-.827-3.924-1.693-6.485-5.643-6.68-5.904-.195-.26-1.594-2.12-1.594-4.043 0-1.923 1.008-2.868 1.366-3.26.358-.39.78-.488 1.04-.488.26 0 .52.002.748.014.24.012.562-.091.879.67.324.782 1.105 2.7 1.203 2.895.098.195.163.423.033.683-.13.26-.195.423-.39.65-.195.228-.411.509-.586.683-.195.195-.398.407-.171.798.227.39 1.012 1.67 2.173 2.704 1.494 1.331 2.753 1.744 3.143 1.94.39.195.618.163.845-.098.228-.26.976-1.139 1.236-1.53.26-.39.52-.325.878-.195.358.13 2.277 1.074 2.667 1.27.39.195.65.292.748.455.098.163.098.943-.226 1.855z" />
  </svg>
);

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/share/1DAREzAAxt/?mibextid=wwXIfr',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    )
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/career365academy/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    )
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/career365academy?bqrl=ZWdzbHRmenBpa3ll&utm_source=qr',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    )
  }
];

const INITIAL_FORM_DATA = {
  name: '',
  role: 'Faculty / Placement Cell',
  institution: '',
  email: '',
  phone: '',
  batchSize: '30–50 Students (Pilot)',
  notes: ''
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedTrackId, setSelectedTrackId] = useState('m365');
  const [trackViewMode, setTrackViewMode] = useState('explorer'); // 'explorer' | 'grid'
  const [trackCategoryFilter, setTrackCategoryFilter] = useState('All');
  const [trackSearch, setTrackSearch] = useState('');
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);
  const [activeLabId, setActiveLabId] = useState('exchange');
  const [labRunning, setLabRunning] = useState(false);
  const [visibleLabLines, setVisibleLabLines] = useState(LAB_SCENARIOS[0].output.length);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [pilotModalOpen, setPilotModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [whatsappWidgetOpen, setWhatsappWidgetOpen] = useState(false);
  const [whatsappCustomMsg, setWhatsappCustomMsg] = useState('');
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeLab = LAB_SCENARIOS.find((l) => l.id === activeLabId) || LAB_SCENARIOS[0];

  const triggerLabSimulation = (labId) => {
    setActiveLabId(labId);
    const targetLab = LAB_SCENARIOS.find((l) => l.id === labId) || LAB_SCENARIOS[0];
    setLabRunning(true);
    setVisibleLabLines(1);
    let currentLine = 1;
    const interval = setInterval(() => {
      currentLine += 1;
      setVisibleLabLines(currentLine);
      if (currentLine >= targetLab.output.length) {
        clearInterval(interval);
        setLabRunning(false);
      }
    }, 110);
  };

  const filteredTracks = TECHNOLOGY_TRACKS.filter((track) => {
    const matchesCat = trackCategoryFilter === 'All' || track.category === trackCategoryFilter;
    const query = trackSearch.trim().toLowerCase();
    const matchesSearch =
      !query ||
      track.name.toLowerCase().includes(query) ||
      track.summary.toLowerCase().includes(query) ||
      track.roles.some((r) => r.toLowerCase().includes(query));
    return matchesCat && matchesSearch;
  });

  const selectedTrack =
    TECHNOLOGY_TRACKS.find((t) => t.id === selectedTrackId) || TECHNOLOGY_TRACKS[0];
  const selectedTrackIndex = TECHNOLOGY_TRACKS.findIndex((t) => t.id === selectedTrackId);

  const resetAndCloseModal = () => {
    setPilotModalOpen(false);
    setFormSubmitted(false);
    setFormError('');
    setFormData(INITIAL_FORM_DATA);
  };

  const buildPilotWhatsAppMessage = (data) => {
    const lines = [
      'Hello Career365Academy, I would like to schedule a Pilot Batch.',
      `Name: ${data.name}`,
      `Role: ${data.role}`,
      `Institution: ${data.institution}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      `Batch Size: ${data.batchSize}`
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handlePilotSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError('');
    try {
      await axios.post('/pilot-inquiries', formData);
      const whatsappUrl = buildWhatsAppUrl(buildPilotWhatsAppMessage(formData));
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setFormSubmitted(true);
    } catch (err) {
      setFormError(
        err?.response?.data?.message || 'Could not save your request. Please check your details and try again.'
      );
    } finally {
      setFormSubmitting(false);
    }
  };

  const SelectedTrackIcon = selectedTrack.icon;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-sky-200 selection:text-slate-950">
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes subtleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        .animate-float {
          animation: subtleFloat 3.6s ease-in-out infinite;
        }
      `}</style>

      {/* ==================== TOP READING PROGRESS BAR ==================== */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#0B467C] via-[#0078D4] to-[#00C4E8] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ==================== STICKY NAVIGATION ==================== */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs'
            : 'bg-white/80 backdrop-blur-sm border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#0B467C] to-[#0078D4] text-white flex items-center justify-center shadow-md shadow-blue-900/15 font-display font-extrabold text-sm shrink-0">
              365
            </div>
            <div className="min-w-0">
              <div className="font-display font-extrabold text-slate-950 leading-none tracking-tight text-sm sm:text-base truncate">
                Career365Academy
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                Enterprise Cloud &amp; M365 Training
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#methodology" className="hover:text-[#0B467C] transition-colors">
              5-Layer Model
            </a>
            <a href="#labs" className="hover:text-[#0B467C] transition-colors">
              Live Labs
            </a>
            <a href="#tracks" className="hover:text-[#0B467C] transition-colors">
              Tech Tracks
            </a>
            <a href="#partnership" className="hover:text-[#0B467C] transition-colors">
              Contact &amp; FAQ
            </a>
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={buildWhatsAppUrl(
                'Hello Career365Academy, I visited your site and would like to connect.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/80 text-sm font-semibold transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => setPilotModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B467C] hover:bg-[#083561] text-white text-sm font-semibold shadow-md shadow-blue-900/15 hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>Start Pilot Batch</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-slate-700">
              <a
                href="#methodology"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-50"
              >
                5-Layer Model
              </a>
              <a
                href="#labs"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-50"
              >
                Live Labs
              </a>
              <a
                href="#tracks"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-50"
              >
                Tech Tracks
              </a>
              <a
                href="#partnership"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-50"
              >
                Contact &amp; FAQ
              </a>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <a
                href={buildWhatsAppUrl(
                  'Hello Career365Academy, I would like to connect regarding training programs.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-semibold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPilotModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B467C] text-white text-sm font-semibold"
              >
                <span>Schedule Pilot Batch</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ==================== HERO SECTION ==================== */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-b from-white via-sky-50/50 to-slate-50 pt-14 pb-20 sm:pt-20 sm:pb-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/80 border border-sky-200 text-[#0B467C] text-xs font-semibold">
                <GraduationCap className="w-4 h-4" />
                <span>Career365Academy • Cloud &amp; M365 Readiness</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-slate-950 tracking-tight leading-[1.08]">
                Enterprise Cloud &amp; Microsoft 365 Readiness for{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B467C] to-[#0078D4]">
                  Campus Placements
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Bridge the gap between academic degrees and production IT roles. Career365Academy delivers hands-on tenant labs, industry-aligned technology tracks, and lifetime career support for final-year graduates.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  onClick={() => setPilotModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0B467C] hover:bg-[#083561] text-white font-semibold text-sm shadow-lg shadow-blue-900/20 transition-all cursor-pointer"
                >
                  <span>Schedule Pilot Workshop</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#tracks"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-semibold text-sm transition-all"
                >
                  <Compass className="w-4 h-4 text-[#0078D4]" />
                  <span>Explore Tracks</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-6 border-t border-slate-200/80 max-w-xl">
                <div>
                  <div className="font-display text-xl sm:text-3xl font-extrabold text-slate-950">Hands-On</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">Enterprise Tech Tracks</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-3xl font-extrabold text-slate-950">5-Layer</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">Hands-On Lab Model</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-3xl font-extrabold text-slate-950">Lifetime</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">Placement Support</div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Campus Journey Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#0078D4]">
                    Campus Rollout Roadmap
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                    Zero-Friction Pilot
                  </span>
                </div>

                <div className="space-y-2.5">
                  {JOURNEY_STEPS.map((item, idx) => {
                    const active = activeJourneyStep === idx;
                    return (
                      <button
                        key={item.step}
                        onClick={() => setActiveJourneyStep(idx)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? 'bg-sky-50/70 border-sky-300 shadow-xs'
                            : 'bg-slate-50/60 border-slate-200/70 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`font-mono-code text-xs font-bold px-2 py-1 rounded-lg ${
                                active
                                  ? 'bg-[#0B467C] text-white'
                                  : 'bg-white border border-slate-200 text-slate-500'
                              }`}
                            >
                              {item.step}
                            </span>
                            <div>
                              <div className="font-display font-bold text-sm text-slate-900">
                                {item.title}
                              </div>
                              <div className="text-xs text-slate-500">{item.subtitle}</div>
                            </div>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 transition-transform ${
                              active ? 'rotate-180 text-[#0078D4]' : ''
                            }`}
                          />
                        </div>
                        {active && (
                          <div className="mt-3 pt-3 border-t border-sky-200/60 text-xs text-slate-600 leading-relaxed space-y-1.5">
                            <p>{item.description}</p>
                            <p className="font-semibold text-[#0B467C]">Outcome: {item.outcome}</p>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PLACEMENT COMPANIES ==================== */}
      <PlacementCompanies />

      {/* ==================== METHODOLOGY & LIVE LABS SECTION ==================== */}
      <section id="methodology" className="py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#0078D4]">
                Career &amp; Interview Readiness
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Trained for Day-1 IT Administration, Not Just Exams
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Every student progresses through real enterprise support tickets, live PowerShell &amp; CLI labs, and structured mock interviews before facing recruiters.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  'Scenario-based technical questions',
                  'Structured Technical + HR mock interviews',
                  'Resume guidance & project positioning',
                  'Workplace communication skills coaching',
                  'Career guidance on IT roles & growth paths',
                  'Actionable feedback after every mock session'
                ].map((prep) => (
                  <div
                    key={prep}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{prep}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Hands-On Lab Simulator (Top-1% Craft Showcase) */}
          <div id="labs" className="mt-12 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl shadow-slate-900/20 overflow-hidden">
            <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono-code text-xs text-slate-400">
                  Interactive Lab Preview — {activeLab.env}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {LAB_SCENARIOS.map((lab) => (
                  <button
                    key={lab.id}
                    onClick={() => triggerLabSimulation(lab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      activeLabId === lab.id
                        ? 'bg-[#00A8FF] text-slate-950 shadow-sm'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {lab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 font-mono-code text-xs sm:text-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
                <div className="flex items-start gap-2 text-sky-300 break-all">
                  <span className="text-emerald-400 select-none shrink-0">PS C:\Career365Lab&gt;</span>
                  <span className="text-white">{activeLab.command}</span>
                </div>
                <button
                  onClick={() => triggerLabSimulation(activeLabId)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-sky-300 text-xs font-sans font-semibold transition-colors cursor-pointer shrink-0"
                >
                  {labRunning ? (
                    <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  )}
                  <span>{labRunning ? 'Executing...' : 'Run Lab'}</span>
                </button>
              </div>

              <div className="space-y-1.5 min-h-[170px] overflow-x-auto">
                {activeLab.output.slice(0, visibleLabLines).map((line, i) => (
                  <div
                    key={`${activeLab.id}-${i}`}
                    className={`whitespace-pre ${
                      line.startsWith('✓')
                        ? 'text-emerald-400 font-semibold pt-1'
                        : line.startsWith('Connecting') || line.startsWith('Importing') || line.startsWith('Querying')
                        ? 'text-slate-400'
                        : 'text-slate-200'
                    }`}
                  >
                    {line || '\u00A0'}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 11 TECHNOLOGY TRACKS ==================== */}
      <section id="tracks" className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#0078D4]">
                Industry-Aligned Tracks
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mt-2">
                Comprehensive 5-Layer Curriculum Explorer
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                Inspect any track’s progressive 5-layer syllabus, target job roles, and vendor certification alignment.
              </p>
            </div>

            {/* Explorer / Grid View Toggle */}
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-200/80 self-start">
              <button
                onClick={() => setTrackViewMode('explorer')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  trackViewMode === 'explorer'
                    ? 'bg-white text-[#0B467C] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ListChecks className="w-4 h-4" />
                <span>Interactive Explorer</span>
              </button>
              <button
                onClick={() => setTrackViewMode('grid')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  trackViewMode === 'grid'
                    ? 'bg-white text-[#0B467C] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>All Tracks Overview</span>
              </button>
            </div>
          </div>

          {/* Search & Category Filter Bar (Grid Mode) */}
          {trackViewMode === 'grid' && (
            <div className="mb-7 space-y-3">
              <div className="relative max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={trackSearch}
                  onChange={(e) => setTrackSearch(e.target.value)}
                  placeholder="Search tracks, tools, or job roles (e.g. Entra, SOC, Azure)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/30 focus:border-[#0078D4]"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {TRACK_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setTrackCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      trackCategoryFilter === cat
                        ? 'bg-[#0B467C] text-white shadow-xs'
                        : 'bg-slate-200/70 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {trackViewMode === 'explorer' ? (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left Sidebar Track List */}
              <div className="lg:col-span-5 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 no-scrollbar">
                {TECHNOLOGY_TRACKS.map((track) => {
                  const Icon = track.icon;
                  const isSelected = track.id === selectedTrackId;
                  return (
                    <button
                      key={track.id}
                      onClick={() => setSelectedTrackId(track.id)}
                      className={`shrink-0 lg:shrink max-w-[260px] sm:max-w-[300px] lg:max-w-none flex items-center justify-between gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-white border-sky-300 shadow-md shadow-sky-900/5'
                          : 'bg-white/60 border-slate-200/80 hover:bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${track.accent} text-white flex items-center justify-center shrink-0`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display font-bold text-sm text-slate-900 truncate">
                            {track.name}
                          </div>
                          <div className="text-[11px] text-slate-500">{track.category}</div>
                        </div>
                      </div>
                      <span className="font-mono-code text-xs font-bold text-slate-400 shrink-0">
                        {track.number}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Track Detail Inspector */}
              <div className="lg:col-span-7 min-w-0 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-900/5 p-5 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${selectedTrack.accent} text-white flex items-center justify-center shadow-md`}
                    >
                      <SelectedTrackIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-code text-xs font-bold text-[#0078D4]">
                          TRACK {selectedTrack.number}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span className="text-xs font-semibold text-slate-500">
                          {selectedTrack.category}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-extrabold text-slate-950 mt-0.5">
                        {selectedTrack.name}
                      </h3>
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-slate-500">
                    {selectedTrackIndex + 1} / {TECHNOLOGY_TRACKS.length}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {selectedTrack.summary}
                </p>

                {/* 5-Layer Syllabus */}
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    5-Layer Progressive Curriculum
                  </div>
                  {selectedTrack.layers.map((layer) => (
                    <div
                      key={layer}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0078D4] shrink-0 mt-0.5" />
                      <span>{layer}</span>
                    </div>
                  ))}
                </div>

                {/* Target Roles & Certifications */}
                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      <Briefcase className="w-3.5 h-3.5 text-[#0078D4]" />
                      <span>Target Roles</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedTrack.roles.map((role) => (
                        <span
                          key={role}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      <Award className="w-3.5 h-3.5 text-[#0078D4]" />
                      <span>Exam Alignment</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedTrack.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="px-2.5 py-1 rounded-lg bg-sky-50 border border-sky-200 text-[#0B467C] font-mono-code text-xs font-semibold"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* All 11 Overview Grid Mode */
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTracks.length === 0 ? (
                <div className="sm:col-span-2 lg:col-span-3 text-center py-12 rounded-2xl bg-white border border-dashed border-slate-300">
                  <p className="text-slate-600 font-medium">No technology tracks matched your filter.</p>
                  <button
                    onClick={() => {
                      setTrackCategoryFilter('All');
                      setTrackSearch('');
                    }}
                    className="mt-3 text-xs font-semibold text-[#0078D4] hover:underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                filteredTracks.map((track) => {
                  const Icon = track.icon;
                  return (
                    <div
                      key={track.id}
                      onClick={() => {
                        setSelectedTrackId(track.id);
                        setTrackViewMode('explorer');
                      }}
                      className="group rounded-2xl bg-white hover:bg-white border border-slate-200 hover:border-sky-300 p-6 transition-all hover:shadow-lg cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${track.accent} text-white flex items-center justify-center shadow-sm`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-mono-code text-xs font-bold text-slate-400">
                            {track.number}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-slate-950 group-hover:text-[#0B467C] transition-colors">
                          {track.name}
                        </h3>
                        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                          {track.summary}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-semibold text-[#0078D4]">
                        <span>Inspect 5-layer syllabus</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </section>

      {/* ==================== CONTACT & FAQ SECTION ==================== */}
      <section id="partnership" className="py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#0078D4]">
                Career365Academy
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Launch a Zero-Friction Pilot Batch
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Start with an introductory Microsoft 365 &amp; Cloud workshop for final-year students, evaluate engagement and lab completion, and scale seamlessly with your academic calendar.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
                  <MapPin className="w-5 h-5 text-[#0078D4]" />
                  <div className="font-display font-bold text-sm text-slate-900">
                    Flexible Live &amp; Hybrid Batches
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Interactive online, weekend, and campus-aligned sessions built around student schedules.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
                  <Shield className="w-5 h-5 text-[#0078D4]" />
                  <div className="font-display font-bold text-sm text-slate-900">
                    Live Labs &amp; Lifetime Support
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Hands-on M365 &amp; Azure sandboxes paired with mock interviews and career guidance.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-900/5 p-6 sm:p-8 space-y-4">
                <div className="font-display text-xl font-bold text-slate-950">
                  Connect with Career365Academy
                </div>
                <p className="text-sm text-slate-600">
                  Reach out directly to schedule an introductory workshop or connect with our team.
                </p>

                <div className="space-y-3 pt-1">
                  <a
                    href="mailto:info@career365academy.com"
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-200 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0078D4] group-hover:scale-105 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">Email Us</div>
                      <div className="text-sm font-semibold text-slate-900">info@career365academy.com</div>
                    </div>
                  </a>

                  <a
                    href={buildWhatsAppUrl(
                      'Hello Career365Academy, I would like to discuss the Pilot Batch & training programs.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3.5 p-3.5 rounded-2xl bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-200 transition-colors group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <WhatsAppIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-emerald-700 font-semibold">Instant WhatsApp Connect</div>
                        <div className="text-sm font-bold text-slate-900">Message Career365Academy Directly</div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-emerald-700 shrink-0" />
                  </a>
                </div>

                <button
                  onClick={() => setPilotModalOpen(true)}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#0B467C] hover:bg-[#083561] text-white font-semibold text-sm shadow-lg shadow-blue-900/20 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Introductory Workshop</span>
                </button>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <span className="text-xs font-medium text-slate-500">Follow Career365Academy</span>
                  <div className="flex items-center gap-2">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-200 text-slate-600 hover:text-[#0078D4] flex items-center justify-center transition-colors"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 text-center mt-4 leading-relaxed">
                  Career support &amp; placement assistance provided — employment and exam results are not guaranteed.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="mt-20 pt-16 border-t border-slate-200/80">
            <div className="max-w-2xl mb-8">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#0078D4]">
                Program FAQs
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
                Quick answers for faculty &amp; students
              </h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? 'bg-white border-sky-200 shadow-sm'
                        : 'bg-white/70 border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                    >
                      <span className="font-display font-bold text-slate-900 text-sm sm:text-base">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0078D4] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-slate-950 text-slate-400 pt-10 pb-24 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 sm:pr-24 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-slate-200 font-semibold">
            <span className="w-7 h-7 rounded-lg bg-[#0078D4] text-white flex items-center justify-center font-display font-extrabold text-[11px]">
              365
            </span>
            <span>Career365Academy</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildWhatsAppUrl('Hello Career365Academy, I would like to connect.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>Chat on WhatsApp</span>
            </a>
            <a href="mailto:info@career365academy.com" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              <span>info@career365academy.com</span>
            </a>
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-800">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ==================== PILOT CONSULTATION MODAL ==================== */}
      {pilotModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg max-h-[92vh] flex flex-col rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-5 bg-gradient-to-r from-[#0B467C] to-[#0078D4] text-white flex items-center justify-between shrink-0">
              <div>
                <h3 className="font-display font-bold text-lg">Schedule Pilot Batch Consultation</h3>
                <p className="text-xs text-sky-100 mt-0.5">
                  Career365Academy • Enterprise Cloud &amp; M365 Readiness
                </p>
              </div>
              <button
                onClick={resetAndCloseModal}
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formSubmitted ? (
              <div className="p-6 sm:p-8 text-center space-y-5 overflow-y-auto">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{formData.name || 'Partner'}</span>. Your pilot workshop request for{' '}
                  <span className="font-semibold text-slate-900">{formData.institution}</span> is ready. Send it directly on WhatsApp for an instant response from Career365Academy.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(buildPilotWhatsAppMessage(formData))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    onClick={resetAndCloseModal}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePilotSubmit} className="p-6 space-y-4 overflow-y-auto">
                {formError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                    {formError}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Dr. / Prof. Name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/30 focus:border-[#0078D4]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Role / Department *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/30 focus:border-[#0078D4]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Institution / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    placeholder="Your institution or organization"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/30 focus:border-[#0078D4]"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="info@career365academy.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/30 focus:border-[#0078D4]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone / WhatsApp (10 digits) *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      minLength={10}
                      maxLength={10}
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phone: e.target.value.replace(/\D/g, '').slice(0, 10)
                        })
                      }
                      placeholder="9876543210"
                      title="Enter a valid 10-digit mobile number"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/30 focus:border-[#0078D4]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Estimated Pilot Batch Size
                  </label>
                  <select
                    value={formData.batchSize}
                    onChange={(e) => setFormData({ ...formData, batchSize: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/30 focus:border-[#0078D4]"
                  >
                    <option>Individual Student</option>
                    <option>30–50 Students (Pilot)</option>
                    <option>50–100 Students</option>
                    <option>100+ Students (Department-Wide)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B467C] hover:bg-[#083561] disabled:opacity-60 text-white font-semibold text-sm shadow-md transition-all cursor-pointer mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{formSubmitting ? 'Saving...' : 'Confirm Pilot Consultation'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ==================== FLOATING WHATSAPP QUICK-CONNECT WIDGET ==================== */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {whatsappWidgetOpen && (
          <div className="w-[calc(100vw-2.5rem)] max-w-[360px] rounded-3xl bg-white border border-slate-200 shadow-2xl shadow-slate-900/20 overflow-hidden">
            {/* Widget Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full bg-white/15 flex items-center justify-center font-display font-bold text-xs">
                  365
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-300 border-2 border-emerald-600" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm leading-tight">Career365Academy</div>
                  <div className="text-[11px] text-emerald-100">Replies quickly</div>
                </div>
              </div>
              <button
                onClick={() => setWhatsappWidgetOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                aria-label="Close WhatsApp widget"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Widget Body */}
            <div className="p-4 bg-slate-50 space-y-3">
              <div className="p-3 rounded-2xl rounded-tl-sm bg-white border border-slate-200/80 text-xs text-slate-700 leading-relaxed shadow-2xs">
                Hi there! 👋 Have a question about the <strong>Pilot Batch</strong>, <strong>Tech Tracks</strong>, or <strong>Student Enrollment</strong>? Pick a quick topic or message us directly on WhatsApp.
              </div>

              {/* One-Tap Preset Messages */}
              <div className="space-y-1.5">
                {[
                  'Hi Career365Academy, I want to schedule a Pilot Batch.',
                  'Hi Career365Academy, please share student enrollment & fee details.',
                  'Hi Career365Academy, I would like the curriculum brochure.'
                ].map((preset) => (
                  <a
                    key={preset}
                    href={buildWhatsAppUrl(preset)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-xs font-medium text-slate-700 hover:text-emerald-800 transition-colors"
                  >
                    <span className="truncate">{preset}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  </a>
                ))}
              </div>

              {/* Custom Message Input */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={whatsappCustomMsg}
                  onChange={(e) => setWhatsappCustomMsg(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && whatsappCustomMsg.trim()) {
                      window.open(buildWhatsAppUrl(whatsappCustomMsg.trim()), '_blank', 'noopener,noreferrer');
                    }
                  }}
                  placeholder="Type your message..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
                <a
                  href={buildWhatsAppUrl(
                    whatsappCustomMsg.trim() ||
                      'Hello Career365Academy, I would like to connect regarding training programs.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors shrink-0"
                  aria-label="Send WhatsApp message"
                >
                  <Send className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Floating WhatsApp Trigger Button */}
        <button
          onClick={() => setWhatsappWidgetOpen((prev) => !prev)}
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-900/25 hover:shadow-2xl transition-all active:scale-95 cursor-pointer animate-float"
          aria-label="Open WhatsApp Chat"
        >
          <span className="relative flex h-6 w-6 items-center justify-center">
            {!whatsappWidgetOpen && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-60" />
            )}
            <WhatsAppIcon className="relative w-6 h-6" />
          </span>
        </button>
      </div>
    </div>
  );
}
