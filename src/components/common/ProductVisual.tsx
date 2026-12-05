import React, { useState, useEffect } from 'react';
import { buildSafeImageSrc, normalizeProductImageUrl } from '../../utils/productImage';

interface ProductVisualProps {
  type: 'tablet-bottle' | 'oil-bottle' | 'decoction-flask' | 'churna-jar' | 'capsule-bottle' | 'herbal-paste';
  productName: string;
  category: string;
  accentColor?: string;
  imageUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  type,
  productName,
  category,
  accentColor = '#87E64C',
  imageUrl,
  size = 'md',
  className = '',
}) => {
  const normalizedInitial = normalizeProductImageUrl(imageUrl);
  const [resolvedUrl, setResolvedUrl] = useState(normalizedInitial);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setResolvedUrl(normalizeProductImageUrl(imageUrl));
    setImageError(false);
  }, [imageUrl]);

  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-full aspect-[4/3] max-h-56',
    lg: 'w-full aspect-[4/3] max-h-80',
    xl: 'w-full aspect-[4/3] max-h-96',
  }[size];

  const safeSrc = buildSafeImageSrc(resolvedUrl);
  const showRealImage = Boolean(safeSrc) && !imageError;

  const handleImageError = () => {
    if (resolvedUrl && /\.png$/i.test(resolvedUrl) && resolvedUrl.startsWith('/Images/')) {
      setResolvedUrl(resolvedUrl.replace(/\.png$/i, '.webp'));
      return;
    }
    setImageError(true);
  };

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-lg bg-gradient-to-b from-[#F2F9EC] to-[#E5F2DC] p-3 select-none ${sizeClasses} ${className}`}
      aria-label={`${productName} - ${category}`}
    >
      {/* Subtle botanical background aura */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
          <circle cx="200" cy="150" r="110" fill={accentColor} fillOpacity="0.15" />
          <path
            d="M 50,280 C 120,240 180,260 250,290"
            stroke="#293B27"
            strokeWidth="1.5"
            strokeDasharray="4,6"
            fill="none"
            opacity="0.2"
          />
          {/* Subtle leaf watermark */}
          <path
            d="M 330,40 C 370,80 360,140 320,160 C 290,130 300,70 330,40 Z"
            fill="#293B27"
            fillOpacity="0.04"
          />
        </svg>
      </div>

      {/* Render Real Image or Fallback SVG Illustration */}
      {showRealImage && safeSrc ? (
        <div className="relative z-10 flex items-center justify-center w-full h-full max-h-[90%] transition-transform duration-300 group-hover:scale-105">
          <img
            src={safeSrc}
            alt={productName}
            loading="lazy"
            decoding="async"
            onError={handleImageError}
            className="max-h-full max-w-full object-contain drop-shadow-md rounded-lg"
          />
        </div>
      ) : (
        <div className="relative z-10 flex flex-col items-center justify-center max-w-[85%] max-h-[85%] transition-transform duration-300 group-hover:scale-105">
        {(() => {
          const shortTitle = productName.length > 16 ? `${productName.slice(0, 15).trim()}…` : productName;
          const upperTitle = shortTitle.toUpperCase();
          const upperCat = category.toUpperCase();
          return (
            <>
        {type === 'tablet-bottle' && (
          <svg className="w-32 h-44 drop-shadow-md" viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Bottle Body */}
            <rect x="25" y="45" width="90" height="135" rx="16" fill="#1F2E1E" />
            <rect x="28" y="48" width="84" height="129" rx="13" fill="#293B27" />
            {/* Glass reflection */}
            <path d="M 34 56 Q 34 165 38 165" stroke="#87E64C" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
            
            {/* Bottle Neck & Cap */}
            <rect x="48" y="24" width="44" height="22" rx="4" fill="#1C281B" />
            <rect x="43" y="10" width="54" height="18" rx="5" fill="#87E64C" />
            <line x1="48" y1="15" x2="92" y2="15" stroke="#1F1F1F" strokeWidth="1.5" strokeOpacity="0.4" />
            <line x1="48" y1="21" x2="92" y2="21" stroke="#1F1F1F" strokeWidth="1.5" strokeOpacity="0.4" />

            {/* Ayurvedic Seal / Label */}
            <rect x="33" y="65" width="74" height="98" rx="6" fill="#F7FEF0" />
            <rect x="36" y="68" width="68" height="92" rx="4" stroke="#293B27" strokeWidth="1" strokeDasharray="2 2" fill="none" opacity="0.4" />
            
            {/* Brand Logo */}
            <circle cx="70" cy="85" r="10" fill="#293B27" />
            <path d="M70 78 L73 85 L70 92 L67 85 Z" fill="#87E64C" />
            <text x="70" y="106" fill="#293B27" fontSize="8" fontWeight="bold" fontFamily="serif" textAnchor="middle">
              KANTI VEDA
            </text>
            <text x="70" y="117" fill="#5C6E5A" fontSize="5.8" fontWeight="bold" textAnchor="middle">
              AYURVED
            </text>
            <line x1="42" y1="122" x2="98" y2="122" stroke="#87E64C" strokeWidth="1.5" />
            <text x="70" y="133" fill="#1F1F1F" fontSize="5.8" fontWeight="bold" textAnchor="middle">
              {upperTitle}
            </text>
            <text x="70" y="143" fill="#5C6E5A" fontSize="5.5" textAnchor="middle">
              {upperCat}
            </text>
            <rect x="52" y="148" width="36" height="5" rx="2.5" fill="#87E64C" />
          </svg>
        )}

        {type === 'oil-bottle' && (
          <svg className="w-32 h-44 drop-shadow-md" viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Amber Bottle Body */}
            <rect x="32" y="55" width="76" height="125" rx="14" fill="#4A2E12" />
            <rect x="35" y="58" width="70" height="119" rx="11" fill="#784A1C" />
            <path d="M 40 66 Q 40 165 44 165" stroke="#E29D52" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
            
            {/* Dropper Neck & Bulb */}
            <rect x="52" y="32" width="36" height="24" fill="#3D2611" />
            <rect x="48" y="24" width="44" height="10" rx="3" fill="#293B27" />
            <path d="M 54 24 C 54 10 86 10 86 24 Z" fill="#1F1F1F" />

            {/* Label */}
            <rect x="38" y="75" width="64" height="88" rx="5" fill="#FBF8EE" />
            <circle cx="70" cy="92" r="9" fill="#293B27" />
            <path d="M 70 86 C 73 89 74 92 70 96 C 66 92 67 89 70 86 Z" fill="#87E64C" />
            <text x="70" y="112" fill="#293B27" fontSize="7.5" fontWeight="bold" fontFamily="serif" textAnchor="middle">
              KANTI VEDA
            </text>
            <text x="70" y="122" fill="#784A1C" fontSize="5.5" fontWeight="semibold" textAnchor="middle">
              {upperTitle}
            </text>
            <line x1="45" y1="128" x2="95" y2="128" stroke="#87E64C" strokeWidth="1.2" />
            <text x="70" y="139" fill="#5C6E5A" fontSize="5.5" textAnchor="middle">
              {upperCat}
            </text>
            <text x="70" y="149" fill="#1F1F1F" fontSize="5" textAnchor="middle">
              AYURVEDIC
            </text>
          </svg>
        )}

        {type === 'decoction-flask' && (
          <svg className="w-32 h-44 drop-shadow-md" viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Liquid Flask */}
            <path
              d="M 50 48 L 50 68 L 26 145 C 22 158 32 172 46 172 L 94 172 C 108 172 118 158 114 145 L 90 68 L 90 48 Z"
              fill="#223321"
            />
            {/* Liquid level */}
            <path
              d="M 32 142 L 44 100 L 96 100 L 108 142 C 111 152 104 168 93 168 L 47 168 C 36 168 29 152 32 142 Z"
              fill="#374E34"
              opacity="0.9"
            />
            {/* Cap */}
            <rect x="46" y="28" width="48" height="22" rx="4" fill="#87E64C" />
            <line x1="46" y1="36" x2="94" y2="36" stroke="#1F1F1F" strokeWidth="1.2" />

            {/* Label */}
            <rect x="38" y="105" width="64" height="52" rx="4" fill="#F7FEF0" />
            <text x="70" y="120" fill="#293B27" fontSize="7" fontWeight="bold" fontFamily="serif" textAnchor="middle">
              KANTI VEDA
            </text>
            <text x="70" y="131" fill="#1F1F1F" fontSize="5.4" fontWeight="bold" textAnchor="middle">
              {upperTitle}
            </text>
            <text x="70" y="141" fill="#5C6E5A" fontSize="5.2" textAnchor="middle">
              {upperCat}
            </text>
            <circle cx="70" cy="149" r="3" fill="#87E64C" />
          </svg>
        )}

        {type === 'churna-jar' && (
          <svg className="w-34 h-44 drop-shadow-md" viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Wide apothecary canister */}
            <rect x="22" y="58" width="96" height="115" rx="14" fill="#2B3E28" />
            <rect x="25" y="61" width="90" height="109" rx="11" fill="#385235" />
            
            {/* Lid */}
            <rect x="18" y="38" width="104" height="22" rx="6" fill="#87E64C" />
            <rect x="20" y="40" width="100" height="4" fill="#FFFFFF" opacity="0.3" />

            {/* Label */}
            <rect x="30" y="78" width="80" height="78" rx="6" fill="#FDFCF6" />
            <text x="70" y="98" fill="#293B27" fontSize="8" fontWeight="bold" fontFamily="serif" textAnchor="middle">
              KANTI VEDA
            </text>
            <text x="70" y="111" fill="#1F1F1F" fontSize="5.8" fontWeight="bold" textAnchor="middle">
              {upperTitle}
            </text>
            <line x1="38" y1="118" x2="102" y2="118" stroke="#87E64C" strokeWidth="1.5" />
            <text x="70" y="130" fill="#5C6E5A" fontSize="5.8" textAnchor="middle">
              {upperCat}
            </text>
            <text x="70" y="141" fill="#293B27" fontSize="5.2" fontWeight="semibold" textAnchor="middle">
              AYURVEDIC
            </text>
          </svg>
        )}

        {type === 'capsule-bottle' && (
          <svg className="w-32 h-44 drop-shadow-md" viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Sleek Dark Green Container */}
            <rect x="26" y="50" width="88" height="126" rx="16" fill="#1C281B" />
            <rect x="29" y="53" width="82" height="120" rx="13" fill="#243323" />
            
            {/* Cap */}
            <rect x="42" y="24" width="56" height="28" rx="5" fill="#87E64C" />
            <line x1="42" y1="34" x2="98" y2="34" stroke="#1F1F1F" strokeWidth="1" strokeOpacity="0.3" />

            {/* Label */}
            <rect x="34" y="72" width="72" height="88" rx="6" fill="#F7FEF0" />
            <circle cx="70" cy="88" r="8" fill="#293B27" />
            <path d="M 70 82 L 72 88 L 70 94 L 68 88 Z" fill="#87E64C" />
            <text x="70" y="108" fill="#293B27" fontSize="7.5" fontWeight="bold" fontFamily="serif" textAnchor="middle">
              KANTI VEDA
            </text>
            <text x="70" y="119" fill="#1F1F1F" fontSize="5.6" fontWeight="bold" textAnchor="middle">
              {upperTitle}
            </text>
            <line x1="42" y1="125" x2="98" y2="125" stroke="#87E64C" strokeWidth="1.5" />
            <text x="70" y="136" fill="#5C6E5A" fontSize="5.5" textAnchor="middle">
              {upperCat}
            </text>
            <text x="70" y="146" fill="#293B27" fontSize="5.2" textAnchor="middle">
              AYURVEDIC
            </text>
          </svg>
        )}

        {type === 'herbal-paste' && (
          <svg className="w-34 h-44 drop-shadow-md" viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Round Jar */}
            <rect x="18" y="70" width="104" height="96" rx="16" fill="#293B27" />
            <rect x="22" y="73" width="96" height="90" rx="13" fill="#354D33" />
            {/* Lid */}
            <rect x="14" y="52" width="112" height="20" rx="6" fill="#87E64C" />
            
            {/* Label */}
            <rect x="28" y="86" width="84" height="66" rx="6" fill="#FAFBF7" />
            <text x="70" y="104" fill="#293B27" fontSize="8" fontWeight="bold" fontFamily="serif" textAnchor="middle">
              KANTI VEDA
            </text>
            <text x="70" y="116" fill="#1F1F1F" fontSize="5.8" fontWeight="bold" textAnchor="middle">
              {upperTitle}
            </text>
            <line x1="38" y1="122" x2="102" y2="122" stroke="#87E64C" strokeWidth="1.5" />
            <text x="70" y="133" fill="#5C6E5A" fontSize="5.5" textAnchor="middle">
              {upperCat}
            </text>
            <text x="70" y="143" fill="#293B27" fontSize="5.2" textAnchor="middle">
              AYURVEDIC
            </text>
          </svg>
        )}
            </>
          );
        })()}
        </div>
      )}

      {/* Form badge indicator */}
      <div className="absolute bottom-2.5 left-3 text-[11px] font-medium tracking-wider text-[#293B27]/80 uppercase">
        {category}
      </div>
    </div>
  );
};
