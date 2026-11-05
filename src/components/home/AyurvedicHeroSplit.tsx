import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useWebsiteTour } from '../../context/WebsiteTourContext';
import { ArrowRight, MessageSquare, Sparkles, ShieldCheck, Leaf, Compass } from 'lucide-react';

export const AyurvedicHeroSplit: React.FC = () => {
  const { navigate } = useNavigation();
  const { startTour } = useWebsiteTour();

  return (
    <section className="relative w-full bg-gradient-to-b from-[#F7FEF0] via-[#FAFDF7] to-[#FFFFFF] dark:from-[#121212] dark:via-[#161616] dark:to-[#121212] border-b border-[#E2EBDC] dark:border-[#3A3A3A] overflow-hidden">
      {/* Subtle organic background ambient glow */}
      <div 
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#87E64C]/10 rounded-full blur-3xl pointer-events-none -mr-32 -mt-32" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#293B27]/5 dark:bg-[#87E64C]/5 rounded-full blur-3xl pointer-events-none -ml-32 -mb-32" 
        aria-hidden="true" 
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        {/* Split Layout: Left ~45%, Right ~55% on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* ========================================================= */}
          {/* 1. LEFT SIDE – BRAND CONTENT (approx 45% width = 5 cols)  */}
          {/* ========================================================= */}
          <div id="hero-brand-section" className="lg:col-span-5 flex flex-col justify-center text-left space-y-5 lg:pr-4 z-10 scroll-mt-28">
            
            {/* Traditional Heritage Micro-Eyebrow */}
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-white dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-xs text-xs font-semibold text-[#293B27] dark:text-[#87E64C] tracking-wider uppercase animate-fade-in-down">
              <span className="w-2 h-2 rounded-full bg-[#87E64C]" aria-hidden="true" />
              <span>Authentic Ayurvedic Heritage</span>
            </div>

            {/* Brand Name: KANTI VEDA */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black text-[#1F1F1F] dark:text-white tracking-tight leading-[1.08] select-none animate-fade-in-up">
              KANTI VEDA
            </h1>

            {/* Official Tagline: "Ayurved Ka Anmol Khazana" */}
            <p className="text-xl sm:text-2xl lg:text-[26px] font-serif italic text-[#293B27] dark:text-[#87E64C] font-semibold tracking-wide leading-snug animate-fade-in-up" style={{ animationDelay: '80ms' }}>
              “Ayurved Ka Anmol Khazana”
            </p>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-[#3A4D38] dark:text-[#D4E4CF] leading-relaxed font-normal max-w-xl animate-fade-in-up" style={{ animationDelay: '150ms' }}>
              Discover the timeless wisdom of Ayurveda through thoughtfully crafted herbal wellness formulations, inspired by nature and traditional Ayurvedic knowledge.
            </p>

            {/* Key Quality Micro-badges */}
            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-[#293B27] dark:text-[#87E64C] font-medium animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <span className="inline-flex items-center gap-1.5 bg-[#F2F9EC] dark:bg-[#1E1E1E] px-2.5 py-1 rounded-md border border-[#E2EBDC] dark:border-[#3A3A3A]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />
                Guided by B.A.M.S. Doctors
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#F2F9EC] dark:bg-[#1E1E1E] px-2.5 py-1 rounded-md border border-[#E2EBDC] dark:border-[#3A3A3A]">
                <Leaf className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />
                100% Botanical Ingredients
              </span>
            </div>

            {/* Two CTA Buttons: Side-by-Side on Desktop & Mobile-friendly */}
            <div className="pt-3 flex flex-row items-center gap-3 sm:gap-4 flex-wrap sm:flex-nowrap animate-fade-in-up" style={{ animationDelay: '260ms' }}>
              
              {/* Button 1: Explore Products (Primary) */}
              <button
                onClick={() => navigate('/shop')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-13 px-6 sm:px-7 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs sm:text-sm tracking-wide shadow-sm hover:bg-[#78d73d] hover:shadow-lg hover:-translate-y-1 active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer select-none group"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 text-[#1F1F1F] group-hover:translate-x-1 transition-transform duration-200 ease-in-out" />
              </button>

              {/* Button 2: Contact Our Team (Secondary) */}
              <button
                onClick={() => navigate('/contact')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-13 px-6 sm:px-7 rounded-xl bg-transparent sm:bg-[#F7FEF0]/70 dark:sm:bg-[#1E1E1E] border-2 border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] font-bold text-xs sm:text-sm tracking-wide hover:bg-[#293B27] dark:hover:bg-[#87E64C] hover:text-[#F7FEF0] dark:hover:text-[#121212] hover:shadow-lg hover:-translate-y-1 active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer select-none group"
              >
                <MessageSquare className="w-4 h-4 group-hover:scale-110 transition-transform duration-200 ease-in-out" />
                <span>Contact Our Team</span>
              </button>
            </div>

            {/* Website Tour Button (Interactive Guided Tour) */}
            <div className="pt-2 animate-fade-in-up" style={{ animationDelay: '320ms' }}>
              <button
                type="button"
                onClick={startTour}
                id="hero-tour-btn"
                className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-white/95 dark:bg-[#1E1E1E] hover:bg-white dark:hover:bg-[#242424] border border-[#293B27]/30 dark:border-[#3A3A3A] hover:border-[#293B27] dark:hover:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-bold tracking-wide transition-all duration-200 ease-in-out shadow-2xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 group focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer"
                aria-label="Take an interactive website tour of Kanti Veda"
              >
                <Compass className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] group-hover:rotate-45 group-hover:scale-115 transition-transform duration-300 ease-out" />
                <span>Take a Website Tour</span>
                <span className="text-[10px] bg-[#87E64C] text-[#1F1F1F] font-bold px-1.5 py-0.5 rounded-full ml-1 uppercase tracking-wider group-hover:bg-[#78d73d] transition-colors">
                  Interactive
                </span>
              </button>
            </div>
          </div>

          {/* ========================================================= */}
          {/* 2. RIGHT SIDE – VISUAL DESIGN (approx 55% width = 7 cols) */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 relative flex items-center justify-center z-10 w-full animate-fade-in" style={{ animationDelay: '100ms' }}>
            
            {/* Visual Frame with soft studio lighting & layered depth */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] max-h-[520px] rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#FAFDF7] to-[#F1F8ED] dark:from-[#1E1E1E] dark:via-[#242424] dark:to-[#181818] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-xl overflow-hidden flex items-center justify-center p-4 sm:p-8 transition-transform duration-500 ease-out hover:shadow-2xl">
              
              {/* Natural Sunlight & Botanical Shadow Filter in SVG */}
              <svg 
                className="absolute inset-0 w-full h-full pointer-events-none opacity-40" 
                viewBox="0 0 700 500" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                {/* Soft sunbeam ray */}
                <path d="M -50 -50 L 300 0 L 750 550 L 400 550 Z" fill="url(#sunbeam-grad)" opacity="0.4" />
                {/* Organic leaf shadow projections */}
                <path d="M 620 20 Q 680 80 640 140 Q 590 120 620 20 Z" fill="#293B27" opacity="0.06" />
                <path d="M 580 90 Q 640 160 590 220 Q 550 180 580 90 Z" fill="#293B27" opacity="0.05" />
                <path d="M 630 180 Q 710 240 650 310 Q 600 270 630 180 Z" fill="#293B27" opacity="0.04" />
                
                <defs>
                  <linearGradient id="sunbeam-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#87E64C" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Classical Architectural Podium Base */}
              <div className="absolute inset-x-8 bottom-4 sm:bottom-8 h-20 sm:h-24 bg-gradient-to-t from-[#E5EFE1] to-[#FAFDF7] rounded-2xl border-t border-[#D5E5CF] shadow-inner pointer-events-none" />

              {/* Main Product Showcase Arrangement */}
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <svg
                  className="w-full h-full max-h-[460px] drop-shadow-2xl"
                  viewBox="0 0 680 460"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    {/* Amber Glass Gradient */}
                    <linearGradient id="amberGlass" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#4A260C" />
                      <stop offset="25%" stopColor="#7E4717" />
                      <stop offset="50%" stopColor="#A46123" />
                      <stop offset="80%" stopColor="#6C3911" />
                      <stop offset="100%" stopColor="#3A1C07" />
                    </linearGradient>

                    {/* Dark Forest Green Bottle Gradient */}
                    <linearGradient id="forestGlass" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#182717" />
                      <stop offset="20%" stopColor="#293B27" />
                      <stop offset="50%" stopColor="#3F5A3C" />
                      <stop offset="80%" stopColor="#243422" />
                      <stop offset="100%" stopColor="#121D11" />
                    </linearGradient>

                    {/* Ceramic / Stone Jar Gradient */}
                    <linearGradient id="stonewareGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#D5DFCF" />
                      <stop offset="50%" stopColor="#F2F8EE" />
                      <stop offset="100%" stopColor="#C4D1BD" />
                    </linearGradient>

                    {/* Brass Kharal Mortar Gradient */}
                    <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#C29B38" />
                      <stop offset="40%" stopColor="#E5BE5E" />
                      <stop offset="70%" stopColor="#A68026" />
                      <stop offset="100%" stopColor="#785915" />
                    </linearGradient>

                    {/* Soft Shadow Filter */}
                    <filter id="heroDropShadow" x="-10%" y="-10%" width="130%" height="130%">
                      <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#182717" floodOpacity="0.22" />
                    </filter>

                    {/* Clip path for Najlantak Rasayan authentic packaging photo */}
                    <clipPath id="heroNajlantakClip">
                      <rect x="330" y="130" width="150" height="170" rx="14" />
                    </clipPath>

                    {/* Clip path for Pylodev D.S. Tablets authentic packaging photo */}
                    <clipPath id="heroPylodevClip">
                      <rect x="208" y="148" width="114" height="154" rx="14" />
                    </clipPath>

                    {/* Clip path for Dev Ortho Tablet authentic packaging photo */}
                    <clipPath id="heroDevOrthoClip">
                      <rect x="494" y="148" width="114" height="154" rx="14" />
                    </clipPath>
                  </defs>

                  {/* ---------------------------------------------------- */}
                  {/* 1. Classical Ayurvedic Mortar & Pestle (Kharal) Background Left */}
                  {/* ---------------------------------------------------- */}
                  <g filter="url(#heroDropShadow)" opacity="0.95">
                    {/* Mortar Bowl */}
                    <path
                      d="M 110 330 C 110 375 220 375 220 330 L 225 300 C 225 295 105 295 105 300 Z"
                      fill="url(#brassGrad)"
                    />
                    <ellipse cx="165" cy="298" rx="58" ry="12" fill="#523F14" />
                    {/* Crushed Green Herbs in Mortar */}
                    <ellipse cx="163" cy="300" rx="44" ry="7" fill="#69B73B" />
                    <circle cx="150" cy="299" r="2.5" fill="#87E64C" />
                    <circle cx="172" cy="301" r="2" fill="#4B772A" />
                    <circle cx="160" cy="298" r="3" fill="#87E64C" />
                    {/* Pestle (Musal) */}
                    <path
                      d="M 195 240 L 160 305 C 158 310 151 306 153 301 L 180 230 C 185 222 200 230 195 240 Z"
                      fill="#8C6B1C"
                    />
                  </g>

                  {/* ---------------------------------------------------- */}
                  {/* 2. PRODUCT 1 (Left-Center): Pylodev D.S. Tablets Authentic Packaging */}
                  {/* ---------------------------------------------------- */}
                  <g 
                    filter="url(#heroDropShadow)"
                    className="cursor-pointer group"
                    onClick={() => navigate('/products/pylodev-ds-tablets')}
                    role="button"
                    tabIndex={0}
                    aria-label="View Pylodev D.S. Tablets"
                  >
                    {/* Soft Backing Ambient Glow */}
                    <circle cx="265" cy="245" r="75" fill="#87E64C" fillOpacity="0.14" />

                    {/* Pedestal Cast Shadow */}
                    <ellipse cx="265" cy="346" rx="58" ry="12" fill="#182717" fillOpacity="0.28" />

                    {/* Outer Frame / Container Card with gold/lime accent border */}
                    <rect 
                      x="206" 
                      y="146" 
                      width="118" 
                      height="196" 
                      rx="16" 
                      fill="#FFFFFF" 
                      stroke="#87E64C" 
                      strokeWidth="2" 
                    />

                    {/* Authentic Product Image: Images/Pylodev D.S. Tablets.png */}
                    <image
                      href="/Images/Pylodev%20D.S.%20Tablets.png"
                      xlinkHref="/Images/Pylodev%20D.S.%20Tablets.png"
                      x="208"
                      y="148"
                      width="114"
                      height="154"
                      preserveAspectRatio="xMidYMid meet"
                      clipPath="url(#heroPylodevClip)"
                    />

                    {/* Label Bezel Band */}
                    <rect x="207" y="302" width="116" height="39" rx="0 0 15 15" fill="#293B27" />
                    <text x="265" y="316" fill="#FFFFFF" fontSize="7.5" fontWeight="900" fontFamily="serif" textAnchor="middle" letterSpacing="0.6">
                      PYLODEV D.S.
                    </text>
                    <text x="265" y="326" fill="#87E64C" fontSize="5" fontWeight="bold" textAnchor="middle" letterSpacing="0.3">
                      DOUBLE STRENGTH TABLETS
                    </text>
                    <text x="265" y="335" fill="#D4E4CF" fontSize="4.5" textAnchor="middle">
                      60 TABLETS · ANORECTAL EASE
                    </text>
                  </g>

                  {/* ---------------------------------------------------- */}
                  {/* 3. PRODUCT 2 (Center Hero): Najlantak Rasayan Authentic Packaging */}
                  {/* ---------------------------------------------------- */}
                  <g 
                    filter="url(#heroDropShadow)"
                    className="cursor-pointer group"
                    onClick={() => navigate('/products/najlantak-rasayan')}
                    role="button"
                    tabIndex={0}
                    aria-label="View Najlantak Rasayan"
                  >
                    {/* Soft Backing Ambient Glow */}
                    <circle cx="405" cy="225" r="95" fill="#87E64C" fillOpacity="0.18" />

                    {/* Pedestal Cast Shadow */}
                    <ellipse cx="405" cy="346" rx="72" ry="14" fill="#182717" fillOpacity="0.32" />

                    {/* Outer Frame / Container Card with gold/lime accent border */}
                    <rect 
                      x="328" 
                      y="128" 
                      width="154" 
                      height="215" 
                      rx="18" 
                      fill="#FFFFFF" 
                      stroke="#87E64C" 
                      strokeWidth="2.5" 
                    />

                    {/* Authentic Product Image: Images/Najlantak Rasayan.jpeg */}
                    <image
                      href="/Images/Najlantak%20Rasayan.jpeg"
                      xlinkHref="/Images/Najlantak%20Rasayan.jpeg"
                      x="330"
                      y="130"
                      width="150"
                      height="170"
                      preserveAspectRatio="xMidYMid meet"
                      clipPath="url(#heroNajlantakClip)"
                    />

                    {/* Label Bezel Band */}
                    <rect x="329" y="300" width="152" height="42" rx="0 0 16 16" fill="#293B27" />
                    <text x="405" y="315" fill="#FFFFFF" fontSize="8.5" fontWeight="900" fontFamily="serif" textAnchor="middle" letterSpacing="0.8">
                      NAJLANTAK RASAYAN
                    </text>
                    <text x="405" y="326" fill="#87E64C" fontSize="5.5" fontWeight="bold" textAnchor="middle" letterSpacing="0.4">
                      CLASSICAL AYURVEDIC RASAYAN
                    </text>
                    <text x="405" y="336" fill="#D4E4CF" fontSize="5" textAnchor="middle">
                      40 TABLETS · BHASMA FORMULA
                    </text>
                  </g>

                  {/* ---------------------------------------------------- */}
                  {/* 4. PRODUCT 3 (Right): Dev Ortho Tablet Authentic Packaging */}
                  {/* ---------------------------------------------------- */}
                  <g 
                    filter="url(#heroDropShadow)" 
                    className="cursor-pointer group"
                    onClick={() => navigate('/products/dev-ortho-tablet')}
                    role="button"
                    tabIndex={0}
                    aria-label="View Dev Ortho Tablet"
                  >
                    {/* Soft Backing Ambient Glow */}
                    <circle cx="551" cy="245" r="75" fill="#87E64C" fillOpacity="0.14" />

                    {/* Pedestal Cast Shadow */}
                    <ellipse cx="551" cy="346" rx="58" ry="12" fill="#182717" fillOpacity="0.28" />

                    {/* Outer Frame / Container Card with gold/lime accent border */}
                    <rect 
                      x="492" 
                      y="146" 
                      width="118" 
                      height="196" 
                      rx="16" 
                      fill="#FFFFFF" 
                      stroke="#87E64C" 
                      strokeWidth="2" 
                    />

                    {/* Authentic Product Image: Images/Dev Ortho Tablet.jpeg */}
                    <image
                      href="/Images/Dev%20Ortho%20Tablet.jpeg"
                      xlinkHref="/Images/Dev%20Ortho%20Tablet.jpeg"
                      x="494"
                      y="148"
                      width="114"
                      height="154"
                      preserveAspectRatio="xMidYMid meet"
                      clipPath="url(#heroDevOrthoClip)"
                    />

                    {/* Label Bezel Band */}
                    <rect x="493" y="302" width="116" height="39" rx="0 0 15 15" fill="#293B27" />
                    <text x="551" y="316" fill="#FFFFFF" fontSize="7.5" fontWeight="900" fontFamily="serif" textAnchor="middle" letterSpacing="0.6">
                      DEV ORTHO TABLET
                    </text>
                    <text x="551" y="326" fill="#87E64C" fontSize="5" fontWeight="bold" textAnchor="middle" letterSpacing="0.3">
                      AYURVEDIC JOINT RELIEF
                    </text>
                    <text x="551" y="335" fill="#D4E4CF" fontSize="4.5" textAnchor="middle">
                      60 TABLETS · SHALLAKI & RASNA
                    </text>
                  </g>

                  {/* ---------------------------------------------------- */}
                  {/* 5. FRESH BOTANICAL INGREDIENTS IN FOREGROUND         */}
                  {/* ---------------------------------------------------- */}

                  {/* A. Golden Fresh Turmeric (Curcuma longa) Rhizome Right */}
                  <g filter="url(#heroDropShadow)">
                    {/* Turmeric Root */}
                    <path
                      d="M 540 370 C 560 360 600 370 615 390 C 600 405 570 400 545 385 Z"
                      fill="#C97E1C"
                      stroke="#8C520C"
                      strokeWidth="1"
                    />
                    {/* Cut Surface displaying bright saffron-golden interior */}
                    <ellipse cx="546" cy="378" rx="14" ry="10" fill="#FF9E0D" stroke="#E07C00" strokeWidth="1.5" />
                    <ellipse cx="546" cy="378" rx="8" ry="5" fill="#FFB938" />
                  </g>

                  {/* B. Whole Dried Amla (Emblica officinalis) Berries */}
                  <g filter="url(#heroDropShadow)">
                    {/* Amla 1 */}
                    <circle cx="330" cy="365" r="14" fill="#6B8838" />
                    <path d="M 330 351 C 334 358 334 372 330 379" stroke="#486022" strokeWidth="1.2" fill="none" />
                    <path d="M 322 355 C 326 362 326 370 322 377" stroke="#486022" strokeWidth="1" fill="none" opacity="0.6" />
                    <circle cx="326" cy="360" r="3" fill="#8AA84A" opacity="0.6" />

                    {/* Amla 2 */}
                    <circle cx="350" cy="375" r="12" fill="#58742B" />
                    <path d="M 350 363 C 353 369 353 381 350 387" stroke="#374E18" strokeWidth="1" fill="none" />
                  </g>

                  {/* C. Fresh Tulsi (Holy Basil) Leaves Sprig Front & Left */}
                  <g filter="url(#heroDropShadow)">
                    {/* Stem */}
                    <path d="M 200 395 Q 230 380 255 385" stroke="#3B5724" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    
                    {/* Leaf 1 (Large Fresh Leaf) */}
                    <path
                      d="M 210 390 Q 235 355 260 375 Q 240 405 210 390 Z"
                      fill="#63A832"
                    />
                    <path d="M 213 388 Q 235 372 256 376" stroke="#87E64C" strokeWidth="1" fill="none" />

                    {/* Leaf 2 */}
                    <path
                      d="M 230 378 Q 260 350 280 370 Q 260 395 230 378 Z"
                      fill="#79C53E"
                    />
                    <path d="M 233 377 Q 257 362 277 371" stroke="#A6F076" strokeWidth="1" fill="none" />

                    {/* Leaf 3 (Tender green leaf) */}
                    <path
                      d="M 185 400 Q 195 375 220 385 Q 210 408 185 400 Z"
                      fill="#4E8626"
                    />
                    
                    {/* Dew drop highlight on leaf */}
                    <ellipse cx="242" cy="372" rx="2.5" ry="1.5" fill="#FFFFFF" opacity="0.8" />
                  </g>

                  {/* D. Ashwagandha Roots Bundle Left */}
                  <g filter="url(#heroDropShadow)">
                    <path d="M 140 375 L 180 385 L 175 395 L 135 385 Z" fill="#997C52" rx="3" />
                    <path d="M 145 365 L 190 380 L 186 390 L 140 375 Z" fill="#BA9C6E" rx="3" />
                    {/* Jute Twine Binding */}
                    <rect x="160" y="372" width="6" height="18" rx="1.5" fill="#E8D1A7" stroke="#7A5E35" strokeWidth="0.8" />
                  </g>

                  {/* ---------------------------------------------------- */}
                  {/* Floating Trust Verification Seal Right               */}
                  {/* ---------------------------------------------------- */}
                  <g transform="translate(480, 75)">
                    {/* Outer soft badge */}
                    <rect x="0" y="0" width="165" height="48" rx="24" fill="#FFFFFF" fillOpacity="0.95" stroke="#E2EBDC" strokeWidth="1.5" filter="url(#heroDropShadow)" />
                    {/* Green Accent Dot */}
                    <circle cx="24" cy="24" r="14" fill="#F2F9EC" stroke="#87E64C" strokeWidth="1.5" />
                    <circle cx="24" cy="24" r="5" fill="#87E64C" />
                    {/* Copy */}
                    <text x="46" y="21" fill="#1F1F1F" fontSize="8" fontWeight="bold">
                      100% BOTANICAL
                    </text>
                    <text x="46" y="33" fill="#5C6E5A" fontSize="7" fontWeight="medium">
                      B.A.M.S. Verified Formulations
                    </text>
                  </g>
                </svg>
              </div>

              {/* Bottom Subtle Glass Strip Indicator */}
              <div className="absolute bottom-3 sm:bottom-4 inset-x-4 sm:inset-x-8 bg-white/80 backdrop-blur-md rounded-xl py-2 px-3 sm:px-4 border border-[#E2EBDC]/80 flex items-center justify-between text-[11px] text-[#293B27] font-semibold">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#87E64C]" />
                  <span>Classical Ayurvedic Formulations</span>
                </span>
                <span className="text-[#5C6E5A] font-normal hidden sm:inline">
                  Taking Ayurveda to Every Home
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
