import React from 'react';

export const BotanicalApothecaryHero: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full aspect-[16/10] md:aspect-[16/9] max-h-[500px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#243422] via-[#2E432C] to-[#1C281B] text-white p-6 md:p-10 flex flex-col justify-end shadow-xl border border-[#3E573B]/40 select-none ${className}`}>
      {/* Botanical Background Watermark and Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" viewBox="0 0 800 600" fill="none" preserveAspectRatio="none">
          <circle cx="650" cy="200" r="280" fill="#87E64C" />
          <path
            d="M 50,550 C 250,450 400,500 700,580"
            stroke="#87E64C"
            strokeWidth="2"
            strokeDasharray="6,8"
          />
        </svg>
      </div>

      {/* Decorative Traditional Mortar, Pestle and Apothecary Bottles in SVG */}
      <div className="absolute right-4 md:right-12 bottom-6 md:bottom-10 opacity-90 hidden sm:block pointer-events-none">
        <svg className="w-64 md:w-96 h-56 md:h-80" viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Mortar Base (Kharal) */}
          <path
            d="M 120 180 C 120 225 240 225 240 180 L 250 150 C 250 145 110 145 110 150 Z"
            fill="#3B4D39"
            stroke="#87E64C"
            strokeWidth="1.5"
            strokeOpacity="0.4"
          />
          {/* Kharal Inner Depth */}
          <ellipse cx="180" cy="150" rx="65" ry="14" fill="#243422" />
          
          {/* Crushed Herbs inside Mortar */}
          <ellipse cx="178" cy="152" rx="45" ry="8" fill="#87E64C" fillOpacity="0.3" />
          
          {/* Pestle (Musal) */}
          <path
            d="M 215 110 L 175 160 C 172 165 165 162 168 156 L 200 95 C 205 88 220 98 215 110 Z"
            fill="#4A6147"
            stroke="#87E64C"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />
          
          {/* Apothecary Amber Bottle Behind */}
          <rect x="50" y="100" width="60" height="95" rx="10" fill="#5E3814" opacity="0.9" />
          <rect x="68" y="80" width="24" height="20" fill="#3D2611" />
          <rect x="63" y="72" width="34" height="10" rx="3" fill="#87E64C" />
          <rect x="56" y="120" width="48" height="60" rx="4" fill="#F7FEF0" />
          <text x="80" y="145" fill="#293B27" fontSize="7" fontWeight="bold" textAnchor="middle">
            KANTI VEDA
          </text>
          <text x="80" y="157" fill="#1F1F1F" fontSize="5.5" textAnchor="middle">
            AYURVED
          </text>

          {/* Fresh Tulsi/Neem Leaves Sprig */}
          <path d="M 230 190 Q 270 170 290 195 Q 260 215 230 190 Z" fill="#87E64C" />
          <path d="M 235 190 Q 280 205 285 235 Q 255 230 235 190 Z" fill="#69B73B" />
          <path d="M 220 185 Q 240 145 270 150 Q 260 175 220 185 Z" fill="#87E64C" />
        </svg>
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 max-w-xl">
        <div className="inline-flex items-center gap-2 mb-3 text-xs md:text-sm font-medium tracking-wider text-[#87E64C] uppercase">
          <span>Traditional Ayurvedic Knowledge</span>
          <span aria-hidden="true">·</span>
          <span>Quality-Conscious Care</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight mb-3">
          Discover the Timeless Treasure of Ayurveda
        </h1>
        <p className="text-sm md:text-base text-[#D4E4CF] font-light leading-relaxed mb-4">
          “Ayurveda Ka Anmol Khazana” — Authentic Ayurvedic healthcare, herbal wellness, and natural personal care formulations guided by traditional wisdom and expert practitioners.
        </p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#87E64C]">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#87E64C]"></span>
            Expert-Guided Formulations
          </span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#87E64C]"></span>
            Carefully Selected Botanicals
          </span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#87E64C]"></span>
            Taking Ayurveda to Every Home
          </span>
        </div>
      </div>
    </div>
  );
};

export const QualitySealBadge: React.FC<{ title?: string; subtitle?: string }> = ({
  title = 'Quality You Can Trust',
  subtitle = 'Expert-Guided Ayurvedic Formulation',
}) => {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-[#E2EBDC] shadow-sm">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#293B27] flex items-center justify-center text-[#87E64C]">
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-[#1F1F1F]">{title}</h4>
        <p className="text-xs text-[#5C6E5A]">{subtitle}</p>
      </div>
    </div>
  );
};
