import React, { useMemo, useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useCatalog } from '../../context/CatalogContext';
import { useLanguage } from '../../context/LanguageContext';
import { ScrollReveal } from '../common/ScrollReveal';
import { ArrowRight, Leaf } from 'lucide-react';
import digestiveImg from '../../assets/images/concern_digestive_wellness_1796483482617.jpg';
import dailyImg from '../../assets/images/concern_daily_wellness_1796483483929.jpg';
import skinImg from '../../assets/images/concern_skin_care_1796483485249.jpg';
import herbalImg from '../../assets/images/concern_herbal_care_1796483484689.jpg';

export const ShopByConcernSection: React.FC = () => {
  const { navigate } = useNavigation();
  const { products } = useCatalog();
  const { isHindi } = useLanguage();
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const concernCards = useMemo(() => {
    const digestiveCount = products.filter((p) => {
      const text = `${p.name} ${p.category} ${p.shortDesc}`.toLowerCase();
      return (
        p.categorySlug === 'granules' ||
        p.categorySlug === 'parpati' ||
        /hing|lavang|harad|triphala|chitrak|digest|agni|avipattikar|shankh|abhay|pachan|detox/.test(text)
      );
    }).length;

    const dailyCount = products.filter((p) =>
      ['tablets', 'bati', 'granules', 'rasayan', 'pure-herbs'].includes(p.categorySlug)
    ).length;

    const skinCount = products.filter((p) => {
      const text = `${p.name} ${p.category} ${p.shortDesc}`.toLowerCase();
      return (
        /neem|nimbadi|manjistha|khadir|arogyavardhini|gandhak|skin|twacha|kaishor|mahamanjisth|detox|haldi|turmeric|aloe|sandal/.test(
          text
        ) || p.categorySlug === 'guggulu'
      );
    }).length;

    const herbalCount = products.filter(
      (p) => p.categorySlug === 'pure-herbs' || p.categorySlug === 'bhasma'
    ).length;

    return [
      {
        id: 'digestive',
        title: isHindi ? 'पाचन कल्याण' : 'Digestive Wellness',
        subtitle: isHindi
          ? 'पारंपरिक जठराग्नि संतुलन और हल्के दैनिक पाचन सहयोग हेतु शास्त्रीय चूर्ण व योग।'
          : 'Classical churnas, granules, and botanical blends thoughtfully prepared to support balanced daily digestion.',
        image: digestiveImg,
        alt: 'Traditional Indian digestive herbs including fresh ginger root, fennel seeds, dried haritaki, and mint in a brass bowl',
        route: '/shop?concern=digestive',
        count: Math.max(digestiveCount, 1),
      },
      {
        id: 'daily',
        title: isHindi ? 'दैनिक आरोग्य' : 'Daily Wellness',
        subtitle: isHindi
          ? 'नियमित दिनचर्या, ऊर्जा और संतुलित जीवनशैली को सहयोग देने वाले पारंपरिक रसायन।'
          : 'Time-honored Rasayanas and everyday herbal preparations crafted for steady vitality and holistic daily routines.',
        image: dailyImg,
        alt: 'Fresh green Indian amla gooseberries, ashwagandha roots, sacred tulsi leaves, and stone mortar on travertine',
        route: '/wellness',
        count: Math.max(dailyCount, 1),
      },
      {
        id: 'skin',
        title: isHindi ? 'त्वचा देखभाल' : 'Skin Care',
        subtitle: isHindi
          ? 'नीम, हल्दी और कोमल वनौषधियों से प्रेरित स्वच्छ व प्राकृतिक त्वचा देखभाल सहयोग।'
          : 'Botanical formulations inspired by Neem, Manjistha, and classical herbal wisdom for mindful everyday skin care.',
        image: skinImg,
        alt: 'Fresh neem leaves, raw turmeric rhizomes, sandalwood pieces, and rose petals in a hammered brass bowl',
        route: '/shop?concern=skin-care',
        count: Math.max(skinCount, 1),
      },
      {
        id: 'herbal',
        title: isHindi ? 'शुद्ध जड़ी-बूटी देखभाल' : 'Herbal Care',
        subtitle: isHindi
          ? 'अश्वगंधा, अतिबला, बड़ी हरड़ सहित शुद्ध एकल-वनौषधि चूर्ण और पारंपरिक औषधियाँ।'
          : 'Pure single-herb powders and traditional botanical preparations sourced with attention to natural integrity.',
        image: herbalImg,
        alt: 'Assorted whole raw Indian medicinal herbs, roots, barks, cardamom pods, and fresh leaves in wooden apothecary bowls',
        route: '/categories/pure-herbs',
        count: Math.max(herbalCount, 1),
      },
    ];
  }, [products, isHindi]);

  return (
    <section id="home-shop-by-concern" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
      <ScrollReveal
        variant="fade-up"
        className="flex flex-col md:flex-row md:items-end justify-between mb-4 gap-3"
      >
        <div>
          <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
            <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
            <span>{isHindi ? 'समग्र स्वास्थ्य सहयोग' : 'Holistic Wellness Support'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white mt-2">
            {isHindi ? 'आवश्यकता अनुसार चुनें' : 'Shop by Concern'}
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] mt-1.5 max-w-2xl leading-relaxed">
            {isHindi
              ? 'अपने दैनिक जीवन और प्राकृतिक कल्याण प्राथमिकताओं के अनुसार प्रामाणिक आयुर्वेदिक योगों का चयन करें।'
              : 'Explore authentic Ayurvedic formulations grouped thoughtfully around everyday wellness priorities and traditional herbal care.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:underline inline-flex items-center gap-1.5 group cursor-pointer self-start md:self-auto"
        >
          <span>{isHindi ? 'सभी उत्पाद देखें' : 'Browse Complete Catalog'}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </ScrollReveal>

      <ScrollReveal
        variant="line-reveal"
        delay={80}
        className="h-px w-full bg-[#E2FAD3] dark:bg-[#2E382F] mb-8"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {concernCards.map((card, idx) => (
          <ScrollReveal
            key={card.id}
            variant="fade-up"
            delay={idx * 80}
            className="h-full"
          >
            <article
              onClick={() => navigate(card.route)}
              className="group h-full rounded-2xl overflow-hidden bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] hover:border-[#293B27]/45 dark:hover:border-[#87E64C]/70 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-22px_rgba(41,59,39,0.28)] transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Botanical Editorial Image with Subtle Hover Zoom */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7FEF0] dark:bg-[#192018]">
                  {!imgErrors[card.id] ? (
                    <img
                      src={card.image}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [card.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F7FEF0] to-[#E2FAD3] dark:from-[#1B241C] dark:to-[#131A14]">
                      <Leaf className="w-9 h-9 text-[#293B27] dark:text-[#87E64C]" />
                    </div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#162615]/55 via-[#162615]/15 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Card Copy */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#556857] dark:text-[#9AA89C]">
                    <span className="font-semibold uppercase tracking-wider text-[#293B27] dark:text-[#87E64C]">
                      {isHindi ? 'आयुर्वेदिक सहयोग' : 'Ayurvedic Support'}
                    </span>
                    <span className="tabular-nums font-medium">
                      {card.count} {isHindi ? 'योग' : card.count === 1 ? 'Product' : 'Products'}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-[#293B27] dark:text-white group-hover:text-[#1F1F1F] dark:group-hover:text-[#87E64C] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed line-clamp-3">
                    {card.subtitle}
                  </p>
                </div>
              </div>

              {/* Explore Button */}
              <div className="px-5 pb-5 pt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(card.route);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#F7FEF0] dark:bg-[#1A2119] border border-[#E2FAD3] dark:border-[#344332] group-hover:bg-[#293B27] dark:group-hover:bg-[#87E64C] group-hover:border-[#293B27] dark:group-hover:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] group-hover:text-white dark:group-hover:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
                >
                  <span>{isHindi ? 'अन्वेषण करें' : 'Explore'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
