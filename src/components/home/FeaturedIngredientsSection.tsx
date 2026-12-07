import React, { useMemo, useState } from 'react';
import { ArrowRight, Leaf, Sprout } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { useNavigation } from '../../context/NavigationContext';
import { useLanguage } from '../../context/LanguageContext';
import { ScrollReveal } from '../common/ScrollReveal';
import { buildSafeImageSrc } from '../../utils/productImage';

interface FeaturedIngredient {
  id: string;
  name: string;
  hindiName: string;
  botanicalName: string;
  traditionalClass: string;
  summary: string;
  hindiSummary: string;
  image: string;
  keywords: string[];
  shopQuery: string;
}

const FEATURED_INGREDIENTS: FeaturedIngredient[] = [
  {
    id: 'ashwagandha',
    name: 'Ashwagandha',
    hindiName: 'अश्वगंधा',
    botanicalName: 'Withania somnifera',
    traditionalClass: 'Classical Rasayana Root',
    summary:
      'Revered in traditional Ayurvedic literature as a grounding botanical traditionally used to support everyday strength, composure, and restorative rest.',
    hindiSummary:
      'शास्त्रीय आयुर्वेद में रसायन के रूप में वर्णित जड़ी-बूटी, जो दैनिक ऊर्जा, शांति और संतुलन में सहायक मानी जाती है।',
    image: '/Images/Ashwagandha Powder.webp',
    keywords: ['ashwagandha', 'withania', 'stress', 'dhatupaushtik'],
    shopQuery: 'Ashwagandha',
  },
  {
    id: 'amla',
    name: 'Amla (Amalaki)',
    hindiName: 'आंवला (आमलकी)',
    botanicalName: 'Emblica officinalis',
    traditionalClass: 'Tridoshic Fruit · Triphala Core',
    summary:
      'One of Ayurveda’s most celebrated fruits and a pillar of classical Triphala, traditionally valued for everyday nourishment and gentle digestive harmony.',
    hindiSummary:
      'त्रिफला का प्रमुख अंग और आयुर्वेद का प्रतिष्ठित फल, जो दैनिक पोषण व पाचन संतुलन में पारंपरिक रूप से उपयोगी है।',
    image: '/Images/Amla Powder.webp',
    keywords: ['amla', 'amalaki', 'triphala', 'mahatriphala'],
    shopQuery: 'Amla',
  },
  {
    id: 'brahmi',
    name: 'Brahmi',
    hindiName: 'ब्राह्मी',
    botanicalName: 'Bacopa monnieri',
    traditionalClass: 'Traditional Medhya Herb',
    summary:
      'Classically categorized among Medhya botanicals in Ayurvedic texts, traditionally appreciated for calm mental clarity and mindful everyday focus.',
    hindiSummary:
      'आयुर्वेद में मेध्य द्रव्य के रूप में वर्णित, जो शांत एकाग्रता और मानसिक संतुलन के लिए पारंपरिक रूप से जानी जाती है।',
    image: '/Images/Brahmi Powder.webp',
    keywords: ['brahmi', 'bacopa', 'neuro', 'stress'],
    shopQuery: 'Brahmi',
  },
  {
    id: 'shatavari',
    name: 'Shatavari',
    hindiName: 'शतावरी',
    botanicalName: 'Asparagus racemosus',
    traditionalClass: 'Cooling Nourishing Root',
    summary:
      'A gentle, cooling root honored in classical Samhitas for nurturing daily vitality, tissue nourishment, and balanced Pitta harmony.',
    hindiSummary:
      'शीतल व पौष्टिक गुणों वाली पारंपरिक जड़ी-बूटी, जो पित्त संतुलन और दैनिक स्फूर्ति के लिए जानी जाती है।',
    image: '/Images/Shatavari Powder.webp',
    keywords: ['shatavari', 'shatawaryadi', 'asparagus'],
    shopQuery: 'Shatavari',
  },
  {
    id: 'tulsi',
    name: 'Tulsi Patra',
    hindiName: 'तुलसी पत्र',
    botanicalName: 'Ocimum tenuiflorum',
    traditionalClass: 'Sacred Household Botanical',
    summary:
      'Cherished across Indian households for generations, aromatic Tulsi leaves are traditionally used in seasonal routines for respiratory and everyday comfort.',
    hindiSummary:
      'भारतीय घरों की पवित्र वनस्पति, जो मौसमी देखभाल और दैनिक ताज़गी के लिए पारंपरिक रूप से उपयोगी है।',
    image: '/Images/Tulsi Patra Powder.webp',
    keywords: ['tulsi', 'ocimum', 'kaf'],
    shopQuery: 'Tulsi',
  },
  {
    id: 'mulethi',
    name: 'Mulethi (Yashtimadhu)',
    hindiName: 'मुलेठी (यष्टिमधु)',
    botanicalName: 'Glycyrrhiza glabra',
    traditionalClass: 'Soothing Sweet Root',
    summary:
      'Known classically as Yashtimadhu, Mulethi is prized for its naturally soothing taste and longstanding role in throat, voice, and digestive traditions.',
    hindiSummary:
      'शास्त्रीय यष्टिमधु के नाम से प्रसिद्ध, जो गले की कोमलता और पाचन आराम की परंपरा में प्रयुक्त होती है।',
    image: '/Images/Mulethi Powder.webp',
    keywords: ['mulethi', 'yashtimadhu', 'glycyrrhiza', 'kaf'],
    shopQuery: 'Mulethi',
  },
  {
    id: 'gokharu',
    name: 'Gokharu (Gokshura)',
    hindiName: 'गोखरू (गोक्षुर)',
    botanicalName: 'Tribulus terrestris',
    traditionalClass: 'Classical Balancing Botanical',
    summary:
      'Traditionally included in classical polyherbal preparations such as Chandraprabha Bati and Dashamoola-inspired routines for urinary and vitality support.',
    hindiSummary:
      'चंद्रप्रभा वटी जैसे शास्त्रीय योगों में प्रयुक्त वनस्पति, जो पारंपरिक संतुलन व स्फूर्ति हेतु उपयोगी मानी जाती है।',
    image: '/Images/Gokharu Powder.webp',
    keywords: ['gokharu', 'gokshura', 'chandraprabha', 'uti', 'prost'],
    shopQuery: 'Gokharu',
  },
  {
    id: 'safed-musli',
    name: 'Safed Musli',
    hindiName: 'सफ़ेद मूसली',
    botanicalName: 'Chlorophytum borivilianum',
    traditionalClass: 'Traditional Rejuvenative Root',
    summary:
      'A prized white tuber in classical Rasayana traditions, traditionally taken with warm milk to nurture stamina and physical nourishment.',
    hindiSummary:
      'पारंपरिक रसायन परंपरा की प्रतिष्ठित जड़, जो दैनिक बल और पोषण के लिए जानी जाती है।',
    image: '/Images/Safed Musli Powder.webp',
    keywords: ['safed musli', 'musli', 'dhatupaushtik', 'kaunch'],
    shopQuery: 'Safed Musli',
  },
];

export const FeaturedIngredientsSection: React.FC = () => {
  const { products } = useCatalog();
  const { navigate } = useNavigation();
  const { isHindi } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(FEATURED_INGREDIENTS[0].id);

  const activeIngredient = useMemo(
    () => FEATURED_INGREDIENTS.find((item) => item.id === selectedId) || FEATURED_INGREDIENTS[0],
    [selectedId]
  );

  const matchedProducts = useMemo(() => {
    const keys = activeIngredient.keywords.map((k) => k.toLowerCase());
    return products
      .filter((p) => {
        const hay = [
          p.name,
          p.slug,
          p.shortDesc,
          ...p.ingredients.map((ing) => `${ing.name} ${ing.botanicalName || ''}`),
        ]
          .join(' ')
          .toLowerCase();
        return keys.some((k) => hay.includes(k));
      })
      .slice(0, 4);
  }, [activeIngredient, products]);

  return (
    <section
      aria-label="Featured Ayurvedic Ingredients"
      className="py-16 sm:py-24 bg-[#F7FEF0] dark:bg-[#192018] border-y border-[#E2FAD3] dark:border-[#2C3A2A] transition-colors"
    >
      <div className="container mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCEACC] dark:border-[#2C3A2A] pb-6"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#293B27] dark:text-[#87E64C] flex items-center gap-2">
              <Sprout className="w-3.5 h-3.5 text-[#87E64C]" />
              <span>{isHindi ? 'शास्त्रीय वनस्पति परिचय' : 'Botanical Apothecary'}</span>
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white tracking-tight">
              {isHindi ? 'प्रमुख आयुर्वेदिक जड़ी-बूटियाँ' : 'Featured Ayurvedic Ingredients'}
            </h2>
            <p className="text-sm text-[#4A5E48] dark:text-[#B6C7B3] leading-relaxed">
              {isHindi
                ? 'किसी भी वनस्पति को चुनें और उससे जुड़े प्रामाणिक कांतिवेदा उत्पाद देखें।'
                : 'Select a classical herb below to explore its traditional Ayurvedic context and discover matching Kanti Veda formulations.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop?category=single-herbs-powder')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#293B27] dark:text-[#87E64C] hover:underline self-start md:self-auto cursor-pointer"
          >
            <span>{isHindi ? 'सभी एकल जड़ी-बूटी चूर्ण देखें' : 'Browse Single Herbs Powder'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </ScrollReveal>

        {/* Interactive 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 8 Herb Selector Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {FEATURED_INGREDIENTS.map((item) => {
              const isSelected = item.id === activeIngredient.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={`group text-left rounded-2xl p-3.5 border transition-all duration-200 flex flex-col gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[#293B27] text-white border-[#293B27] shadow-md -translate-y-0.5'
                      : 'bg-white dark:bg-[#222B21] text-[#1F1F1F] dark:text-[#F2F6F1] border-[#E2FAD3] dark:border-[#324230] hover:border-[#87E64C] hover:shadow-xs'
                  }`}
                >
                  <div
                    className={`w-full aspect-square rounded-xl overflow-hidden flex items-center justify-center p-2 ${
                      isSelected ? 'bg-[#1D2B1B]' : 'bg-[#F7FEF0] dark:bg-[#192018]'
                    }`}
                  >
                    <img
                      src={buildSafeImageSrc(item.image)}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-serif font-bold text-sm leading-tight">
                      {isHindi ? item.hindiName : item.name}
                    </div>
                    <div
                      className={`text-[11px] italic truncate ${
                        isSelected ? 'text-[#87E64C]' : 'text-[#5C6E5A] dark:text-[#9BB098]'
                      }`}
                    >
                      {item.botanicalName}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Herb Detail + Real Linked Kanti Veda Products */}
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#222B21] border border-[#E2FAD3] dark:border-[#324230] p-6 sm:p-7 shadow-xs space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 rounded-2xl bg-[#F7FEF0] dark:bg-[#192018] border border-[#E2FAD3] dark:border-[#324230] p-2 shrink-0 flex items-center justify-center">
                <img
                  src={buildSafeImageSrc(activeIngredient.image)}
                  alt={activeIngredient.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1 min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4E6E47] dark:text-[#87E64C]">
                  {activeIngredient.traditionalClass}
                </p>
                <h3 className="text-2xl font-serif font-bold text-[#293B27] dark:text-white leading-tight">
                  {isHindi ? activeIngredient.hindiName : activeIngredient.name}
                </h3>
                <p className="text-xs italic text-[#5C6E5A] dark:text-[#9BB098]">
                  {activeIngredient.botanicalName}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#3A4D38] dark:text-[#D4E4CF] leading-relaxed">
              {isHindi ? activeIngredient.hindiSummary : activeIngredient.summary}
            </p>

            {/* Matched Real Products */}
            <div className="space-y-3 pt-2 border-t border-[#E2FAD3] dark:border-[#324230]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#293B27] dark:text-[#87E64C] flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-[#87E64C]" />
                  <span>
                    {isHindi ? 'संबंधित कांतिवेदा उत्पाद' : 'Related Kanti Veda Products'}
                  </span>
                </span>
                <span className="text-[11px] text-[#5C6E5A] dark:text-[#9BB098]">
                  {matchedProducts.length} {isHindi ? 'उपलब्ध' : 'available'}
                </span>
              </div>

              {matchedProducts.length > 0 ? (
                <div className="space-y-2">
                  {matchedProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => navigate(`/products/${product.slug}`)}
                      className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-[#F7FEF0] dark:bg-[#192018] hover:bg-[#E2FAD3]/70 dark:hover:bg-[#2A3828] border border-transparent hover:border-[#87E64C]/50 transition-all text-left group cursor-pointer"
                    >
                      <div className="w-11 h-11 rounded-lg bg-white dark:bg-[#222B21] p-1 shrink-0 flex items-center justify-center border border-[#E2FAD3] dark:border-[#324230]">
                        <img
                          src={buildSafeImageSrc(product.imageUrl)}
                          alt={product.name}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-serif font-bold text-[#293B27] dark:text-white truncate group-hover:text-[#1F1F1F] dark:group-hover:text-[#87E64C]">
                          {product.name}
                        </div>
                        <div className="text-[11px] text-[#5C6E5A] dark:text-[#9BB098]">
                          {product.category} · {product.packSize}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-bold text-[#293B27] dark:text-[#87E64C]">
                          ₹{product.price}
                        </div>
                        {product.mrp > product.price && (
                          <div className="text-[10px] text-[#7A8C78] line-through">
                            ₹{product.mrp}
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#5C6E5A] dark:text-[#9BB098]">
                  {isHindi
                    ? 'इस जड़ी-बूटी से संबंधित उत्पाद देखने के लिए हमारी पूरी दुकान देखें।'
                    : 'Explore our full Ayurvedic catalog to discover formulations featuring this botanical.'}
                </p>
              )}

              <button
                type="button"
                onClick={() => navigate(`/shop?q=${encodeURIComponent(activeIngredient.shopQuery)}`)}
                className="w-full mt-2 py-3 px-4 rounded-xl bg-[#293B27] hover:bg-[#374E34] dark:bg-[#87E64C] dark:hover:bg-[#77d63d] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>
                  {isHindi
                    ? `${activeIngredient.hindiName} उत्पाद देखें`
                    : `View Related Products`}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
