import React from 'react';

const COMPANIES = [
  {
    name: 'Microsoft',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect x="1" y="1" width="10" height="10" fill="#F25022" />
          <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
          <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
          <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
        </svg>
        <span className="font-display font-bold text-slate-800 text-sm tracking-tight">Microsoft</span>
      </div>
    )
  },
  {
    name: 'Amazon',
    renderLogo: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="font-display font-extrabold text-slate-900 text-sm tracking-tight">amazon</span>
        <svg viewBox="0 0 64 14" className="w-12 h-2.5 -mt-0.5" aria-hidden="true">
          <path
            d="M4 4c16 9 36 9 52 1"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M52 2l6 2.5-3.5 5.5"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    )
  },
  {
    name: 'Adobe',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <polygon points="14.5,2 23,2 23,22" fill="#FA0F00" />
          <polygon points="9.5,2 1,2 1,22" fill="#FA0F00" />
          <polygon points="12,9.5 17.5,22 13.8,22 12.2,18 8.3,18" fill="#FA0F00" />
        </svg>
        <span className="font-display font-bold text-slate-900 text-sm tracking-tight">Adobe</span>
      </div>
    )
  },
  {
    name: 'Oracle',
    renderLogo: () => (
      <div className="flex items-center gap-1.5">
        <span className="w-6 h-3.5 rounded-full border-[3px] border-[#C74634] shrink-0" />
        <span className="font-display font-extrabold text-[#C74634] text-sm tracking-wider">ORACLE</span>
      </div>
    )
  },
  {
    name: 'Concentrix',
    renderLogo: () => (
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-[#003D5B] shrink-0" />
        <span className="font-display font-bold text-[#003D5B] text-xs sm:text-sm tracking-wide uppercase">
          Concentrix
        </span>
      </div>
    )
  },
  {
    name: 'Accenture',
    renderLogo: () => (
      <div className="flex items-center gap-1">
        <span className="font-display font-extrabold text-[#A100FF] text-sm leading-none">&gt;</span>
        <span className="font-display font-bold text-slate-900 text-sm tracking-tight">accenture</span>
      </div>
    )
  },
  {
    name: 'Wipro',
    renderLogo: () => (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="#341B6D" strokeWidth="2.2" strokeDasharray="4 2" />
          <circle cx="12" cy="12" r="3.5" fill="#00A8E8" />
        </svg>
        <span className="font-display font-bold text-[#341B6D] text-sm tracking-tight">wipro</span>
      </div>
    )
  },
  {
    name: 'TCS',
    renderLogo: () => (
      <div className="flex items-center gap-1.5">
        <span className="px-1.5 py-0.5 rounded bg-gradient-to-r from-[#0055A5] via-[#E31837] to-[#7B2D8E] text-white font-display font-extrabold text-[11px] tracking-wider">
          tcs
        </span>
        <span className="font-display font-bold text-slate-800 text-xs sm:text-sm tracking-tight">
          Tata Consultancy
        </span>
      </div>
    )
  },
  {
    name: 'NTT DATA',
    renderLogo: () => (
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-5 rounded-xs bg-[#0072BC] shrink-0" />
        <span className="font-display font-extrabold text-[#0072BC] text-sm tracking-tight">NTT DATA</span>
      </div>
    )
  },
  {
    name: 'Sopra Steria',
    renderLogo: () => (
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-xs bg-[#CF022B] shrink-0" />
        <span className="font-display font-bold text-slate-900 text-xs sm:text-sm tracking-tight">
          sopra <span className="text-[#CF022B]">steria</span>
        </span>
      </div>
    )
  },
  {
    name: 'Cognizant',
    renderLogo: () => (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <polygon points="4,12 13,3 20,12 13,21" fill="#0033A0" />
          <polygon points="9,12 14,7 18,12 14,17" fill="#26EFE9" />
        </svg>
        <span className="font-display font-bold text-[#0033A0] text-sm tracking-tight">Cognizant</span>
      </div>
    )
  },
  {
    name: 'HCLTech',
    renderLogo: () => (
      <div className="flex items-center">
        <span className="font-display font-extrabold text-[#006BB6] text-sm tracking-tight">HCL</span>
        <span className="font-display font-bold text-[#6A2C91] text-sm tracking-tight">Tech</span>
      </div>
    )
  },
  {
    name: 'Tech Mahindra',
    renderLogo: () => (
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rotate-45 bg-[#E31837] shrink-0" />
        <span className="font-display font-bold text-slate-900 text-xs sm:text-sm tracking-tight">
          Tech <span className="text-[#E31837]">Mahindra</span>
        </span>
      </div>
    )
  },
  {
    name: 'EY',
    renderLogo: () => (
      <div className="flex flex-col items-start leading-none">
        <div className="w-6 h-1 bg-[#FFE600] -rotate-6 mb-0.5" />
        <span className="font-display font-extrabold text-slate-900 text-base tracking-tight">EY</span>
      </div>
    )
  }
];

export default function PlacementCompanies() {
  return (
    <section className="py-12 sm:py-14 bg-white border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#0078D4]">
            Alumni &amp; Placement Outcomes
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 mt-1.5">
            Students placed across leading global enterprises
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-3.5">
          {COMPANIES.map((company) => (
            <div
              key={company.name}
              title={company.name}
              className="h-16 px-3 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/80 hover:border-sky-200 hover:shadow-sm transition-all flex items-center justify-center"
            >
              {company.renderLogo()}
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-slate-500 mt-5">
          And many more leading IT, cloud, and consulting organizations.
        </p>
      </div>
    </section>
  );
}
