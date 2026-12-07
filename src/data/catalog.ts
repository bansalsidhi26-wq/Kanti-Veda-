import type { Product, Category, BlogArticle, ProductFaq } from './types.ts';
import { calculateFinalPrice } from '../utils/pricing.ts';
import { SHEET2_CATEGORIES, SHEET2_PRODUCTS } from './sheet2Products.ts';

export const BRAND_INFO = {
  name: 'Kanti Veda',
  officialName: 'Kantiveda Ayurved',
  tagline: 'Ayurveda ka anmol khazana',
  taglineHi: 'Ayurveda ka anmol khazana',
  vision: 'Taking Ayurveda to Every Home',
  customerCare: '+91 9896565400',
  customerCareTel: '+919896565400',
  whatsappNumber: '919896565400',
  whatsappLink: 'https://wa.me/919896565400',
  instagramHandle: '@kanti_veda_official',
  instagramUrl: 'https://www.instagram.com/kanti_veda_official/',
  email: 'kantiveda02@gmail.com',
  freeShippingThreshold: 999,
  announcementText: 'NO CASH ON DELIVERY | FREE SHIPPING ON ORDERS OF ₹999 OR MORE',
};

export const CATEGORIES: Category[] = [
  {
    id: 'cat-patent',
    name: 'Patent',
    slug: 'patent',
    tagline: 'Proprietary Ayurvedic formulations crafted for targeted modern wellness',
    description: 'Research-backed proprietary Ayurvedic formulations by Kanti Veda combining classical botanical wisdom with standardized dosing for everyday health priorities.',
    icon: 'Award',
    imageUrl: '/Images/Detoxi Veda.webp',
    productCount: 25,
  },
  {
    id: 'cat-gold-preparations',
    name: 'Gold Preparations',
    slug: 'gold-preparations',
    tagline: 'Classical Suvarna & Moti Yukta rejuvenative kalpanas',
    description: 'Precious classical Ayurvedic formulations enriched with purified pearl, coral, and noble mineral bhasmas crafted according to Rasashastra traditions.',
    icon: 'Sparkles',
    imageUrl: '/Images/Prawal Panchamrit(Moti Yukta).webp',
    productCount: 1,
  },
  {
    id: 'cat-bhasma-pishti',
    name: 'Bhasma & Pishti',
    slug: 'bhasma-pishti',
    tagline: 'Micro-fine calcined Bhasma & rose-triturated Pishti preparations',
    description: 'Traditional Rasashastra calcined mineral bhasmas and cooling pishtis prepared through authentic Puta and Bhavana protocols for high bio-potency.',
    icon: 'Flame',
    productCount: 0,
  },
  {
    id: 'cat-qupipakva',
    name: 'Qupipakva',
    slug: 'qupipakva',
    tagline: 'Classical glass-flask sublimated Rasayana preparations',
    description: 'Specialized Kupipakwa Rasashastra formulations prepared via controlled Valuka Yantra heating cycles in classical Ayurvedic pharmacy.',
    icon: 'FlaskConical',
    productCount: 0,
  },
  {
    id: 'cat-ras-rasayan',
    name: 'Ras-Rasayan',
    slug: 'ras-rasayan',
    tagline: 'Authentic herbo-mineral Ras & revitalizing Rasayana yogas',
    description: 'Classical Ayurvedic Ras and Rasayana formulations referenced in Bhaishajya Ratnavali for systemic vitality, cellular nourishment, and balanced Agni.',
    icon: 'Shield',
    imageUrl: '/Images/Grahanikapat Ras.jpeg',
    productCount: 1,
  },
  {
    id: 'cat-bati-goli',
    name: 'Bati-Goli',
    slug: 'bati-goli',
    tagline: 'Classical Vati, Bati & compressed herbal Gutika tablets',
    description: 'Traditional Ayurvedic Bati and Goli preparations crafted from concentrated herbs and purified botanical compounds for precise, convenient dosage.',
    icon: 'CircleDot',
    imageUrl: '/Images/Chandraprabha Bati No.1.jpeg',
    productCount: 5,
  },
  {
    id: 'cat-loh-mandur',
    name: 'Loh-Mandur',
    slug: 'loh-mandur',
    tagline: 'Classical purified iron (Lauha) & ferric Mandura formulations',
    description: 'Time-honored Lauha and Mandura kalpanas processed with herbal decoctions to nourish Rakta dhatu, sustain natural energy, and support metabolic balance.',
    icon: 'Zap',
    imageUrl: '/Images/Vidangadi Loh.jpeg',
    productCount: 1,
  },
  {
    id: 'cat-parpati',
    name: 'Parpati',
    slug: 'parpati',
    tagline: 'Classical flake mineral formulations for gut assimilation',
    description: 'Authentic Rasashastra flake preparations traditionally indicated for kindling digestive fire, strengthening Grahani, and deep nutrient assimilation.',
    icon: 'Layers',
    productCount: 0,
  },
  {
    id: 'cat-churna',
    name: 'Churna',
    slug: 'churna',
    tagline: 'Classical compound herbal powders from authentic Samhitas',
    description: 'Finely milled classical polyherbal Churna blends prepared according to Sharangdhara Samhita and Bhaishajya Ratnavali for daily digestive and systemic harmony.',
    icon: 'Sprout',
    imageUrl: '/Images/Dadimashtak Churna.webp',
    productCount: 6,
  },
  {
    id: 'cat-single-herbs-powder',
    name: 'Single Herbs Powder',
    slug: 'single-herbs-powder',
    tagline: '100% pure unadulterated single-botanical herb powders',
    description: 'Pure single-herb powders including Ashwagandha, Amla, Brahmi, Shatavari, Safed Musli, and Tulsi delivering the complete natural spectrum of whole herbs.',
    icon: 'Leaf',
    imageUrl: '/Images/Ashwagandha Powder.webp',
    productCount: 26,
  },
  {
    id: 'cat-aveleh-pak',
    name: 'Aveleh Pak',
    slug: 'aveleh-pak',
    tagline: 'Classical nourishing herbal jams, Lehya & restorative Paks',
    description: 'Slow-cooked Ayurvedic Avaleha and Pak formulations prepared with concentrated herbal decoctions, aromatic spices, and natural nutritive bases.',
    icon: 'HeartHandshake',
    productCount: 0,
  },
  {
    id: 'cat-ark',
    name: 'Ark',
    slug: 'ark',
    tagline: 'Traditional steam-distilled herbal botanical distillates',
    description: 'Authentic Ayurvedic Arka distillates capturing volatile botanical essences from fresh and dried medicinal herbs through classical Arka Yantra distillation.',
    icon: 'Droplets',
    productCount: 0,
  },
  {
    id: 'cat-ashava-arishta',
    name: 'Ashava-Arishta',
    slug: 'ashava-arishta',
    tagline: 'Classical naturally fermented herbal tonics & decoctions',
    description: 'Time-honored self-generated fermented Asava and Arishta liquids prepared from herbal infusions and decoctions for rapid absorption and enduring potency.',
    icon: 'Compass',
    productCount: 0,
  },
  ...SHEET2_CATEGORIES,
];

export const PRODUCTS: Product[] = [
  {
    id: 'kv-prod-chandraprabha-bati',
    slug: 'chandraprabha-bati-no-1',
    name: 'Chandraprabha Bati No. 1',
    sanskritName: 'चन्द्रप्रभावटी नं. १',
    category: 'Bati-Goli',
    categorySlug: 'bati-goli',
    subtitle: 'Classical Sarvadoshahara tablet formulation for urinary balance, metabolic ease and vitality',
    mrp: 185,
    discountPercentage: 15,
    price: calculateFinalPrice(185, 15), // ₹157
    inStock: true,
    stockCount: 45,
    packSize: '80 Tab.',
    form: 'Tablet',
    imageUrl: '/Images/Chandraprabha Bati No.1.jpeg',
    shortDesc: 'Classical Ayurvedic tablet formulation with purified Shilajit, Guggulu, and botanical herbs to support urinary wellness (Mutravaha Srotas) and metabolic rhythm.',
    fullDesc: 'Chandraprabha Bati No. 1 is an authentic classical Ayurvedic formulation referenced in Sharangdhara Samhita and Bhaishajya Ratnavali. The name translates to "bringing the radiance of the moon," reflecting its revitalizing action on urinary, metabolic, and general vital energies (Ojas).',
    keyBenefits: [
      'Supports normal urinary tract comfort and healthy fluid clearance',
      'Features Shuddha Shilajit and Guggulu to tone metabolic channels',
      'Classical formulation prepared according to authentic Ayurvedic Samhita standards',
      'Helps ease fatigue and physical exhaustion'
    ],
    ingredients: [
      { name: 'Shuddha Shilajit', botanicalName: 'Purified Asphaltum', role: 'Classical rejuvenator for urinary pathways and vitality' },
      { name: 'Shuddha Guggulu', botanicalName: 'Commiphora mukul', role: 'Clears accumulated Ama and balances Vata-Kapha' },
      { name: 'Chandraprabha Botanical Compound', botanicalName: 'Classical Herbo-mineral Kalpana', role: 'Systemic Tridosha tonification' }
    ],
    dosageGuideline: '1 to 2 tablets twice daily with lukewarm water or milk after meals, or as directed by an Ayurvedic doctor (B.A.M.S.).',
    storage: 'Store in a cool, dry place away from direct sunlight. Keep container sealed.',
    precautions: [
      'Not recommended during pregnancy without clinical medical advice.',
      'Consult a physician if you are currently taking prescribed diabetic medications.'
    ],
    faqs: [
      {
        question: 'What is Chandraprabha Bati No. 1 traditionally used for?',
        answer: 'In classical Ayurveda, it is indicated for urinary comfort, healthy glucose balance, and general physical vitality.'
      }
    ],
    featured: true,
    bestseller: true,
    accentColor: '#293B27',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-agnitundi-bati',
    slug: 'agnitundi-bati',
    name: 'Agnitundi Bati',
    sanskritName: 'अग्नितुंडी वटी',
    category: 'Bati-Goli',
    categorySlug: 'bati-goli',
    subtitle: 'Classical Ayurvedic tablet for kindling Jatharagni and relieving digestive heaviness',
    mrp: 147,
    discountPercentage: 15,
    price: calculateFinalPrice(147, 15), // ₹125
    inStock: true,
    stockCount: 40,
    packSize: '80 Tab.',
    form: 'Tablet',
    imageUrl: '/Images/Agnitundi Bati.jpeg',
    shortDesc: 'Classical digestive fire stimulant combining purified Shuddha Kuchla, Trikatu, and natural salts to dispel gas and kindle digestive fire.',
    fullDesc: 'Agnitundi Bati is a time-tested classical formulation cataloged in Bhaishajya Ratnavali. Formulated specifically for Deepana (kindling digestive fire) and Pachana (metabolizing Ama toxins), it comforts the stomach after heavy or irregular meals.',
    keyBenefits: [
      'Rekindles sluggish biological digestive fire (Jatharagni)',
      'Helps clear bloating, intestinal cramping, and post-meal fullness',
      'Formulated strictly according to classical Ayurvedic ratios'
    ],
    ingredients: [
      { name: 'Shuddha Kuchla', botanicalName: 'Strychnos nux-vomica (Purified)', role: 'Stimulates digestive neuromuscular tone' },
      { name: 'Trikatu (Sunthi, Maricha, Pippali)', botanicalName: 'Zingiber officinale, Piper nigrum, Piper longum', role: 'Ignites metabolic fire' },
      { name: 'Saindhava & Sauvarchala Lavana', botanicalName: 'Natural Ayurvedic Mineral Salts', role: 'Promotes healthy digestive enzyme secretion' }
    ],
    dosageGuideline: '1 tablet once or twice daily after meals with lukewarm water, or as directed by your Ayurvedic physician.',
    storage: 'Keep in an airtight container in a dry place. Keep out of reach of children.',
    precautions: [
      'Take only under the guidance of a qualified Ayurvedic doctor.',
      'Not for use during pregnancy, lactation, or by children.'
    ],
    faqs: [
      {
        question: 'When is Agnitundi Bati typically taken?',
        answer: 'It is traditionally taken after meals with warm water to support sluggish digestion and reduce abdominal bloating.'
      }
    ],
    featured: true,
    accentColor: '#87E64C',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-dadimashtak-churna',
    slug: 'dadimashtak-churna',
    name: 'Dadimashtak Churna',
    sanskritName: 'दाडिमाष्टक चूर्ण',
    category: 'Churna',
    categorySlug: 'churna',
    subtitle: 'Classical pomegranate-infused herbal churna for smooth digestion and intestinal comfort',
    mrp: 130,
    discountPercentage: 15,
    price: calculateFinalPrice(130, 15), // ₹111
    inStock: true,
    stockCount: 50,
    packSize: '50 gm',
    form: 'Churna',
    imageUrl: '/Images/Dadimashtak Churna.webp',
    shortDesc: 'A classical fragrant churna centered around wild pomegranate (Dadima), aromatic spices, and natural carminatives to soothe the gut lining.',
    fullDesc: 'Dadimashtak Churna is an authentic Sharangdhara Samhita formulation. Featuring sweet-sour pomegranate rind, cinnamon, and cardamoms, it comforts sensitive bowels and supports gentle nutrient assimilation without irritating the stomach.',
    keyBenefits: [
      'Authentic formulation with pure pomegranate rind extract',
      'Gentle astringent and carminative action for gut harmony',
      'Palatable natural taste without synthetic sweeteners'
    ],
    ingredients: [
      { name: 'Dadima Twak (Pomegranate)', botanicalName: 'Punica granatum', role: 'Grahi and Deepana for bowel tone and soothing irritation' },
      { name: 'Ela (Cardamom)', botanicalName: 'Elettaria cardamomum', role: 'Soothes stomach heat' },
      { name: 'Twak (Cinnamon)', botanicalName: 'Cinnamomum zeylanicum', role: 'Aromatic digestive comfort' },
      { name: 'Sunthi (Dry Ginger)', botanicalName: 'Zingiber officinale', role: 'Ignites digestive enzyme flow' }
    ],
    dosageGuideline: '3 to 5 grams with lukewarm water or fresh buttermilk after meals twice daily.',
    storage: 'Store in an airtight container away from ambient moisture.',
    precautions: [
      'Safe for regular use under physician guidance. Store in a cool, dry place.'
    ],
    faqs: [
      {
        question: 'Can Dadimashtak Churna be taken with buttermilk?',
        answer: 'Yes, fresh takra (buttermilk) is a classical Anupana (vehicle) that complements this churna.'
      }
    ],
    featured: true,
    bestseller: true,
    accentColor: '#374E34',
    illustrationType: 'churna-jar'
  },
  {
    id: 'kv-prod-dev-ortho-tablet',
    slug: 'dev-ortho-tablet',
    name: 'Dev Ortho Tablet',
    sanskritName: 'देव ऑर्थो टैबलेट',
    category: 'Patent',
    categorySlug: 'patent',
    subtitle: 'Herbal joint comfort formulation with Shallaki, Nirgundi and Rasna for skeletal ease',
    mrp: 399,
    discountPercentage: 15,
    price: calculateFinalPrice(399, 15), // ₹339
    inStock: true,
    stockCount: 42,
    packSize: '60 Tab.',
    form: 'Tablet',
    imageUrl: '/Images/Dev Ortho Tablet.jpeg',
    shortDesc: 'Potent botanical tablet combining Boswellia Shallaki, Rasna, and Hadjod to balance localized Vata dosha and nurture cartilage resilience.',
    fullDesc: 'Dev Ortho Tablet brings together premier classical botanicals traditionally praised for pacifying aggravated Vata in joints and musculoskeletal tissues. Promotes flexibility, ease of movement, and long-term joint nourishment.',
    keyBenefits: [
      'Infused with Boswellia serrata (Shallaki) to ease morning joint stiffness',
      'Rasna and Nirgundi help soothe muscular strain and localized discomfort',
      '100% vegetarian compressed botanical tablets'
    ],
    ingredients: [
      { name: 'Shallaki Gum Resin', botanicalName: 'Boswellia serrata', role: 'Eases joint stiffness and inflammation' },
      { name: 'Rasna Extract', botanicalName: 'Pluchea lanceolata', role: 'Classical Vata-pacifying skeletal herb' },
      { name: 'Hadjod Stem', botanicalName: 'Cissus quadrangularis', role: 'Supports bone strength and connective tissue' },
      { name: 'Nirgundi Leaf', botanicalName: 'Vitex negundo', role: 'Soothes localized tension' }
    ],
    dosageGuideline: '1 to 2 tablets twice daily with warm water or milk after meals.',
    storage: 'Store in a dry location at room temperature.',
    precautions: [
      'Consult your doctor if taking prescription blood thinners or during pregnancy.'
    ],
    faqs: [
      {
        question: 'How quickly does Dev Ortho Tablet provide joint comfort?',
        answer: 'Most users experience noticeable ease within 2 to 4 weeks of consistent daily usage alongside gentle physical exercise.'
      }
    ],
    featured: true,
    bestseller: true,
    accentColor: '#293B27',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-dhatupaushtik-churna',
    slug: 'dhatupaushtik-churna',
    name: 'Dhatupaushtik Churna',
    sanskritName: 'धातुपौष्टिक चूर्ण',
    category: 'Churna',
    categorySlug: 'churna',
    subtitle: 'Classical nourishing Rasayana churna for vitality, stamina, and 7-Dhatu strength',
    mrp: 186,
    discountPercentage: 15,
    price: calculateFinalPrice(186, 15), // ₹158
    inStock: true,
    stockCount: 35,
    packSize: '50 gm',
    form: 'Churna',
    imageUrl: '/Images/Dhatupaushtik Churna.webp',
    shortDesc: 'Classical restorative compound combining Ashwagandha, Shatavari, Safed Musli, and Kaunch Beej to systematically replenish all bodily tissues.',
    fullDesc: 'Dhatupaushtik Churna is a celebrated classical Ayurvedic formulation engineered to nourish the Sapta Dhatus (Rasa, Rakta, Mamsa, Meda, Asthi, Majja, Shukra) and build enduring Ojas against physical and mental fatigue.',
    keyBenefits: [
      'Nourishes all seven biological tissues (Sapta Dhatus)',
      'Features Ashwagandha, Kaunch Beej, and Safed Musli for vigor',
      'Micro-pulverized whole herb formulation without additives'
    ],
    ingredients: [
      { name: 'Ashwagandha', botanicalName: 'Withania somnifera', role: 'Builds stamina and nervous resilience' },
      { name: 'Safed Musli', botanicalName: 'Chlorophytum borivilianum', role: 'Tissue tonic and vitality promoter' },
      { name: 'Kaunch Beej', botanicalName: 'Mucuna pruriens', role: 'Classical vigor and nerve support' },
      { name: 'Shatavari', botanicalName: 'Asparagus racemosus', role: 'Nutritive restorative' }
    ],
    dosageGuideline: '3 to 5 grams twice daily with warm milk or honey, or as directed by an Ayurvedic physician.',
    storage: 'Keep in an airtight container away from moisture.',
    precautions: [
      'Not intended for children. Best taken with warm whole milk for optimal assimilation.'
    ],
    faqs: [
      {
        question: 'What is the best time to consume Dhatupaushtik Churna?',
        answer: 'In the morning after breakfast and at night with warm milk.'
      }
    ],
    featured: true,
    accentColor: '#87E64C',
    illustrationType: 'churna-jar'
  },
  {
    id: 'kv-prod-grahanikapat-ras',
    slug: 'grahanikapat-ras',
    name: 'Grahanikapat Ras',
    sanskritName: 'ग्रहणीकपाट रस',
    category: 'Ras-Rasayan',
    categorySlug: 'ras-rasayan',
    subtitle: 'Classical Rasashastra mineral preparation for digestive absorption and intestinal tone',
    mrp: 290,
    discountPercentage: 15,
    price: calculateFinalPrice(290, 15), // ₹247
    inStock: true,
    stockCount: 30,
    packSize: '40 Tab.',
    form: 'Tablet',
    imageUrl: '/Images/Grahanikapat Ras.jpeg',
    shortDesc: 'Time-tested herbo-mineral rasayan specifically indicated for Grahani roga (malabsorption) and restoring mucosal tone in the digestive canal.',
    fullDesc: 'Grahanikapat Ras is an authentic Rasashastra formulation described in classical treatises like Bhaishajya Ratnavali. Specifically compounded to strengthen the absorptive capacity of the intestinal villi (Grahani) and regulate loose or irregular bowel frequency.',
    keyBenefits: [
      'Classical formulation for balancing Grahani and digestive absorption',
      'Helps firm loose bowel habits and restore digestive rhythm',
      'Prepared with meticulously purified classical ingredients'
    ],
    ingredients: [
      { name: 'Shuddha Parada & Gandhaka (Kajjali)', botanicalName: 'Classical Mercurial Complex', role: 'Cellular absorption catalyst' },
      { name: 'Shankha Bhasma', botanicalName: 'Calcined Conch Shell', role: 'Cools internal heat and balances Pitta-Kapha' },
      { name: 'Musta Rhizome Extract', botanicalName: 'Cyperus rotundus', role: 'Deepana-Pachana gut balancer' }
    ],
    dosageGuideline: '1 tablet twice daily with fresh buttermilk or warm water after meals, strictly under B.A.M.S. doctor supervision.',
    storage: 'Store in a cool dry area away from heat and light.',
    precautions: [
      'Must be consumed under qualified Ayurvedic medical supervision. Do not exceed prescribed dosage.'
    ],
    faqs: [
      {
        question: 'Why is Grahanikapat Ras taken with buttermilk?',
        answer: 'Ayurveda considers Takra (buttermilk) the best dietary adjunct for Grahani as it kindles Agni without aggravating Pitta.'
      }
    ],
    featured: true,
    accentColor: '#293B27',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-lavangadi-churna',
    slug: 'lavangadi-churna',
    name: 'Lavangadi Churna',
    sanskritName: 'लवंगादि चूर्ण',
    category: 'Churna',
    categorySlug: 'churna',
    subtitle: 'Aromatic clove and botanical powder for clear throat passages and digestive warmth',
    mrp: 190,
    discountPercentage: 15,
    price: calculateFinalPrice(190, 15), // ₹162
    inStock: true,
    stockCount: 42,
    packSize: '50 gm',
    form: 'Churna',
    imageUrl: '/Images/Lavangadi Churna.webp',
    shortDesc: 'Classical Ayurvedic clove preparation that clears upper airway congestion, refreshes the palate, and stimulates healthy appetite.',
    fullDesc: 'Lavangadi Churna is a traditional compound of wild cloves (Lavanga), warming spices, and soothing botanicals. Widely celebrated for relieving seasonal throat irritation while simultaneously stoking digestive Agni.',
    keyBenefits: [
      'Rich in natural eugenol from authentic clove flower buds',
      'Soothes tickly throat, hoarseness, and upper respiratory Kapha',
      'Stimulates sluggish digestive secretions'
    ],
    ingredients: [
      { name: 'Lavanga (Clove)', botanicalName: 'Syzygium aromaticum', role: 'Carminative and throat soothing agent' },
      { name: 'Pippali Fruit', botanicalName: 'Piper longum', role: 'Bio-enhancer for respiratory channels' },
      { name: 'Ela & Dalchini', botanicalName: 'Cardamom & Cinnamon', role: 'Aromatic palate refreshers' }
    ],
    dosageGuideline: '1 to 3 grams with honey or lukewarm water 2 to 3 times daily.',
    storage: 'Keep tin tightly closed to preserve aromatic botanical oils.',
    precautions: [
      'Individuals with active stomach ulcers should use with caution due to warming spices.'
    ],
    faqs: [
      {
        question: 'Can I take Lavangadi Churna with honey?',
        answer: 'Yes, licking this churna slowly with raw honey is the classical recommendation for throat ease.'
      }
    ],
    featured: true,
    accentColor: '#5C6E5A',
    illustrationType: 'churna-jar'
  },
  {
    id: 'kv-prod-mahatriphala-ghrit',
    slug: 'mahatriphala-ghrit',
    name: 'Mahatriphala Ghrit',
    sanskritName: 'महात्रिफला घृत',
    category: 'Patent',
    categorySlug: 'patent',
    subtitle: 'Classical Medicated Cow Ghee with Triphala for ocular health and Pitta balance',
    mrp: 450,
    discountPercentage: 15,
    price: calculateFinalPrice(450, 15), // ₹383
    inStock: true,
    stockCount: 25,
    packSize: '100 gm',
    form: 'Oil',
    imageUrl: '/Images/Mahatriphala Ghrit.webp',
    shortDesc: 'The revered classical medicated ghee prepared with Triphala decoction, Yashtimadhu, and pure cow ghee for ocular health and Pitta pacification.',
    fullDesc: 'Mahatriphala Ghrit is a premier classical Sneha formulation from Charaka and Sushruta Samhitas. Prepared through the traditional Ghrita Paka Vidhi where Triphala and cooling botanicals are simmered in pure A2 cow ghee to deliver deep tissue nourishment (Netra Prasadana).',
    keyBenefits: [
      'Celebrated classical preparation for eye strain, dry eyes, and visual fatigue',
      'Pacifies sharp Pitta heat and lubricates Vata dryness',
      'Processed in authentic cow ghee according to classical Sneha Kalpana'
    ],
    ingredients: [
      { name: 'Triphala Kwath', botanicalName: 'Emblica officinalis, Terminalia chebula, Terminalia bellirica', role: 'Classical ocular and digestive rejuvenator' },
      { name: 'Yashtimadhu (Licorice)', botanicalName: 'Glycyrrhiza glabra', role: 'Deeply cooling and demulcent' },
      { name: 'Go Ghrita (Cow Ghee)', botanicalName: 'Clarified Butter', role: 'Supreme natural lipid carrier (Yogavahi)' }
    ],
    dosageGuideline: '5 to 10 gm warm with milk or warm water on an empty stomach, or as directed by an Ayurvedic doctor.',
    storage: 'Store in a dry place at room temperature. Do not refrigerate.',
    precautions: [
      'People with high cholesterol or acute fever should consult their physician before using medicated ghee.'
    ],
    faqs: [
      {
        question: 'Is Mahatriphala Ghrit taken internally?',
        answer: 'Yes, it is traditionally taken orally with warm milk in the morning.'
      }
    ],
    featured: true,
    accentColor: '#374E34',
    illustrationType: 'oil-bottle'
  },
  {
    id: 'kv-prod-manjishthadi-churna',
    slug: 'manjishthdai-churna',
    name: 'Manjishthdai Churna',
    sanskritName: 'मञ्जिष्ठादि चूर्ण',
    category: 'Churna',
    categorySlug: 'churna',
    subtitle: 'Classical blood-purifying botanical churna for skin clarity and natural radiance',
    mrp: 130,
    discountPercentage: 15,
    price: calculateFinalPrice(130, 15), // ₹111
    inStock: true,
    stockCount: 48,
    packSize: '50 gm',
    form: 'Churna',
    imageUrl: '/Images/Manjishthdai Churna.webp',
    shortDesc: 'Classical formulation centered around Indian Madder (Manjistha) to clear deep-seated blood impurities and support an even, glowing complexion.',
    fullDesc: 'Manjishthdai Churna is a classical Varnya (complexion-enhancing) and Rakta-shodhaka (blood-purifying) herbal compound. It assists in draining toxic heat from the micro-circulatory channels of the skin.',
    keyBenefits: [
      'Clears metabolic impurities from Rakta Dhatu (blood tissue)',
      'Soothes redness, blemishes, and uneven pigmentation',
      'Pure unadulterated botanical root powders'
    ],
    ingredients: [
      { name: 'Manjistha Root', botanicalName: 'Rubia cordifolia', role: 'Premier Ayurvedic blood purifier and lymphatic toner' },
      { name: 'Sariva (Anantamool)', botanicalName: 'Hemidesmus indicus', role: 'Deep cooling Pitta detoxifier' },
      { name: 'Haridra (Turmeric)', botanicalName: 'Curcuma longa', role: 'Natural antioxidant and skin protector' }
    ],
    dosageGuideline: '3 grams twice daily with warm water after meals, or applied externally as a gentle face pack.',
    storage: 'Store in an airtight container in a moisture-free pantry.',
    precautions: [
      'For adults and adolescents. Avoid excessive exposure to direct harsh sunlight while on detox routines.'
    ],
    faqs: [
      {
        question: 'Can this be used as a face mask as well?',
        answer: 'Yes, mixing a small portion with rose water makes a soothing topical ubtan.'
      }
    ],
    featured: true,
    accentColor: '#293B27',
    illustrationType: 'churna-jar'
  },
  {
    id: 'kv-prod-najlantak-rasayan',
    slug: 'najlantak-rasayana',
    name: 'Najlantak Rasayana',
    sanskritName: 'नजलांतक रसायन',
    category: 'Patent',
    categorySlug: 'patent',
    subtitle: 'Classical herbo-mineral Rasayana for persistent seasonal rhinitis and respiratory immunity',
    mrp: 499,
    discountPercentage: 15,
    price: calculateFinalPrice(499, 15), // ₹424
    inStock: true,
    stockCount: 32,
    packSize: '100 gm',
    form: 'Bhasma',
    imageUrl: '/Images/Najlantak Rasayan.jpeg',
    shortDesc: 'Potent classical herbo-mineral formulation crafted to soothe chronic nasal drip (Najla/Pratishyaya) and strengthen respiratory defenses.',
    fullDesc: 'Najlantak Rasayana addresses deep-seated imbalances in the Pranavaha Srotas (respiratory pathways). Prepared through classical incineration and triturated with decongestant botanicals to soothe sensitive mucosal membranes.',
    keyBenefits: [
      'Soothes recurrent morning sneezing and runny nose',
      'Fortifies bronchial and nasal mucous membrane resilience',
      'Prepared using purified classical Bhasmas for micro-potency'
    ],
    ingredients: [
      { name: 'Abhraka Bhasma', botanicalName: 'Calcined Mica', role: 'Premier Rasayana for chest and lung tissue' },
      { name: 'Shringa Bhasma', botanicalName: 'Classical Calcined Mineral', role: 'Pacifies respiratory Kapha' },
      { name: 'Tulsi and Maricha Extract', botanicalName: 'Ocimum sanctum & Piper nigrum', role: 'Warms airways and dispels congestion' }
    ],
    dosageGuideline: 'As directed by an Ayurvedic physician with honey or lukewarm water after meals.',
    storage: 'Store sealed in a dry location away from humidity.',
    precautions: [
      'Not recommended during pregnancy without clinical advice. Store safely out of reach of children.'
    ],
    faqs: [
      {
        question: 'Does Najlantak Rasayana cause drowsiness?',
        answer: 'No, it is a non-sedating classical Ayurvedic formulation without synthetic chemicals.'
      }
    ],
    featured: true,
    bestseller: true,
    accentColor: '#87E64C',
    illustrationType: 'churna-jar'
  },
  {
    id: 'kv-prod-nimbadi-churna',
    slug: 'nimbadi-churna',
    name: 'Nimbadi Churna',
    sanskritName: 'निम्बादि चूर्ण',
    category: 'Churna',
    categorySlug: 'churna',
    subtitle: 'Classical Neem-based detoxifying churna for clear skin and metabolic purification',
    mrp: 130,
    discountPercentage: 15,
    price: calculateFinalPrice(130, 15), // ₹111
    inStock: true,
    stockCount: 44,
    packSize: '50 gm',
    form: 'Churna',
    imageUrl: '/Images/Nimbadi Churna.webp',
    shortDesc: 'A classical cooling formulation featuring wild Neem bark, Triphala, and Guduchi to eliminate Ama toxins and cool excess Pitta heat.',
    fullDesc: 'Nimbadi Churna is a classical Samhita recipe utilized for generations to detoxify the blood and support healthy dermal functions. Centered around the bitter Neem tree, it pacifies Pitta-Kapha imbalances.',
    keyBenefits: [
      'Contains pure Azadirachta indica (Neem) bark and leaves',
      'Supports natural internal detoxification and clear skin texture',
      'Synergized with Guduchi and Triphala for digestive wellness'
    ],
    ingredients: [
      { name: 'Nimba Twak (Neem Bark)', botanicalName: 'Azadirachta indica', role: 'Bitter blood purifier and antimicrobial herb' },
      { name: 'Guduchi Stem', botanicalName: 'Tinospora cordifolia', role: 'Immunomodulating Rasayana' },
      { name: 'Triphala', botanicalName: 'Classical Three Myrobalans', role: 'Gentle colon toner and detoxifier' }
    ],
    dosageGuideline: '3 to 5 grams with warm water twice daily after meals.',
    storage: 'Store in an airtight container away from moisture.',
    precautions: [
      'Due to its bitter quality, consume with sufficient water. Avoid during acute diarrhea.'
    ],
    faqs: [
      {
        question: 'Is Nimbadi Churna bitter in taste?',
        answer: 'Yes, it features classical Tikta (bitter) herbs essential for balancing Pitta and Kapha.'
      }
    ],
    featured: true,
    accentColor: '#374E34',
    illustrationType: 'churna-jar'
  },
  {
    id: 'kv-prod-safed-musli-powder',
    slug: 'safed-musli-powder',
    name: 'Safed Musli Powder',
    sanskritName: 'श्वेत मूसली चूर्ण',
    category: 'Single Herbs Powder',
    categorySlug: 'single-herbs-powder',
    subtitle: 'Pure botanical single-herb powder for stamina, endurance, and physical vitality',
    mrp: 620,
    discountPercentage: 15,
    price: calculateFinalPrice(620, 15), // ₹527
    inStock: true,
    stockCount: 30,
    packSize: '80 gm',
    form: 'Churna',
    imageUrl: '/Images/Safed Musli Powder.webp',
    shortDesc: '100% pure wild-crafted Chlorophytum borivilianum root powder, traditionally honored as a supreme Vajikarana Rasayana for muscle vitality.',
    fullDesc: 'Safed Musli Powder is an unadulterated single-herb extract prepared from high-grade dried tuberous roots. In classical Ayurveda, it is revered for its Guru (heavy) and Snigdha (unctuous) properties that deeply nurture Dhatus.',
    keyBenefits: [
      '100% pure Chlorophytum borivilianum; zero fillers or additives',
      'Enhances physical endurance, athletic stamina, and muscle tone',
      'Nourishes the reproductive and nervous systems'
    ],
    ingredients: [
      { name: 'Safed Musli Root', botanicalName: 'Chlorophytum borivilianum', role: 'Premier adaptogen and cellular nourisher' }
    ],
    dosageGuideline: '3 to 5 grams daily with warm milk and a pinch of mishri (rock sugar) before bedtime.',
    storage: 'Store in a cool dry place. Keep container tightly sealed.',
    precautions: [
      'Best taken with warm milk for optimal absorption.'
    ],
    faqs: [
      {
        question: 'Can Safed Musli be taken by athletes?',
        answer: 'Yes, it is highly regarded by active individuals for physical stamina and muscle recovery.'
      }
    ],
    featured: true,
    bestseller: true,
    accentColor: '#293B27',
    illustrationType: 'churna-jar'
  },
  {
    id: 'kv-prod-shankh-bati',
    slug: 'shankh-bati',
    name: 'Shankh Bati',
    sanskritName: 'शंख वटी',
    category: 'Bati-Goli',
    categorySlug: 'bati-goli',
    subtitle: 'Classical conch-shell tablet for hyperacidity, gastric discomfort, and abdominal bloating',
    mrp: 248,
    discountPercentage: 15,
    price: calculateFinalPrice(248, 15), // ₹211
    inStock: true,
    stockCount: 50,
    packSize: '80 Tab.',
    form: 'Tablet',
    imageUrl: '/Images/Shankh Bati.jpeg',
    shortDesc: 'Classical calcium-rich formulation with purified Shankha Bhasma, Hing, and lemon juice to quickly neutralize stomach acid.',
    fullDesc: 'Shankh Bati is a time-honored classical tablet from Bhaishajya Ratnavali. Formulated specifically to pacify aggravated Pitta and Vata in the gastrointestinal tract, relieving sour belching and fullness.',
    keyBenefits: [
      'Natural calcium source derived from purified Shankha (conch shell)',
      'Rapid comfort from stomach burning, gas, and acid reflux',
      'Classical processing with pure Nimbu Swarasa (lemon juice)'
    ],
    ingredients: [
      { name: 'Shankha Bhasma', botanicalName: 'Purified Calcined Conch Shell', role: 'Neutralizes excess gastric acid' },
      { name: 'Shuddha Hing', botanicalName: 'Ferula foetida', role: 'Dispels gas and relieves digestive colic' },
      { name: 'Trikatu', botanicalName: 'Sunthi, Maricha, Pippali', role: 'Kindles natural digestive secretions' }
    ],
    dosageGuideline: '1 to 2 tablets twice daily with lukewarm water after meals.',
    storage: 'Store in a cool, dry place away from direct heat.',
    precautions: [
      'Individuals on strictly sodium-restricted diets should check with their doctor.'
    ],
    faqs: [
      {
        question: 'How quickly does Shankh Bati work for acidity?',
        answer: 'It traditionally provides soothing digestive comfort within 15 to 30 minutes of consumption.'
      }
    ],
    featured: true,
    accentColor: '#87E64C',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-shatawaryadi-churna',
    slug: 'shatawaryadi-churna',
    name: 'Shatawaryadi Churna',
    sanskritName: 'शतावर्यादि चूर्ण',
    category: 'Churna',
    categorySlug: 'churna',
    subtitle: 'Classical Shatavari polyherbal powder for women’s hormonal equilibrium and vitality',
    mrp: 186,
    discountPercentage: 15,
    price: calculateFinalPrice(186, 15), // ₹158
    inStock: true,
    stockCount: 36,
    packSize: '50 gm',
    form: 'Churna',
    imageUrl: '/Images/Shatawaryadi Churna.webp',
    shortDesc: 'Nourishing herbal blend featuring Shatavari, Gokhru, and Ashwagandha to support feminine cyclical rhythm and maternal strength.',
    fullDesc: 'Shatawaryadi Churna is a classical polyherbal formula formulated to nurture the female physiology. Centered around Shatavari—the "woman with a hundred husbands"—it provides natural phyto-botanical support for energy, mood, and hormone balance.',
    keyBenefits: [
      'Supports natural menstrual regularity and emotional composure',
      'Rejuvenates female reproductive tissues (Artava Dhatu)',
      'Rich in natural botanical adaptogens'
    ],
    ingredients: [
      { name: 'Shatavari Root', botanicalName: 'Asparagus racemosus', role: 'Female reproductive tonifier and adaptogen' },
      { name: 'Gokshura', botanicalName: 'Tribulus terrestris', role: 'Supports fluid balance and vitality' },
      { name: 'Ashwagandha', botanicalName: 'Withania somnifera', role: 'Calms stress and builds physical resilience' }
    ],
    dosageGuideline: '3 to 5 grams with warm milk or honey twice daily after meals.',
    storage: 'Store in a dry location in an airtight tin.',
    precautions: [
      'Consult a gynecologist during pregnancy.'
    ],
    faqs: [
      {
        question: 'Is Shatawaryadi Churna suitable for lactating mothers?',
        answer: 'Yes, Shatavari is classically praised in Ayurveda as a natural Stanyajanana (galactagogue).'
      }
    ],
    featured: true,
    accentColor: '#374E34',
    illustrationType: 'churna-jar'
  },
  {
    id: 'kv-prod-shoolwarjini-bati',
    slug: 'shoolwarjini-bati',
    name: 'Shoolwarjini Bati',
    sanskritName: 'शूलवर्जिनी वटी',
    category: 'Bati-Goli',
    categorySlug: 'bati-goli',
    subtitle: 'Classical Ayurvedic tablet formulation for abdominal spasm, colic and gut ease',
    mrp: 150,
    discountPercentage: 15,
    price: calculateFinalPrice(150, 15), // ₹128
    inStock: true,
    stockCount: 40,
    packSize: '40 Tab.',
    form: 'Tablet',
    imageUrl: '/Images/Shoolwarjini Bati.jpeg',
    shortDesc: 'Classical formulation from Rasashastra designed to soothe sharp abdominal colic (Shoola), intestinal cramps, and trapped gas.',
    fullDesc: 'Shoolwarjini Bati is a classical remedy described in Bhaishajya Ratnavali. Formulated specifically to dispel aggravated Vata and Kapha responsible for acute abdominal spasms, bloating, and irregular peristalsis.',
    keyBenefits: [
      'Rapid relief from spasmodic abdominal discomfort and colic',
      'Helps release trapped intestinal gas and ease tension',
      'Prepared with classical herbal extracts and purified minerals'
    ],
    ingredients: [
      { name: 'Shuddha Hing', botanicalName: 'Ferula foetida', role: 'Dispels gas and eases gut spasms' },
      { name: 'Trikatu & Trifala', botanicalName: 'Classical Herbal Compounds', role: 'Digestive fire stimulation' },
      { name: 'Lauha & Tamra Bhasma', botanicalName: 'Purified Calcined Formulations', role: 'Tone smooth muscle walls' }
    ],
    dosageGuideline: '1 to 2 tablets with warm water or buttermilk when needed, or as advised by an Ayurvedic physician.',
    storage: 'Keep bottle sealed and away from heat.',
    precautions: [
      'Consult your physician for chronic or undiagnosed abdominal pain.'
    ],
    faqs: [
      {
        question: 'What does "Shoolwarjini" mean?',
        answer: 'In Sanskrit, "Shoola" refers to colicky pain, and "Varjini" means that which eradicates it.'
      }
    ],
    featured: true,
    accentColor: '#293B27',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-shuddh-kaunch-beej-powder',
    slug: 'shuddh-kaunch-beej-powder',
    name: 'Shuddh Kaunch Beej Powder',
    sanskritName: 'शुद्ध कौंच बीज चूर्ण',
    category: 'Single Herbs Powder',
    categorySlug: 'single-herbs-powder',
    subtitle: 'Purified Mucuna pruriens seed powder for neuromuscular vigor, stamina, and Ojas',
    mrp: 168,
    discountPercentage: 15,
    price: calculateFinalPrice(168, 15), // ₹143
    inStock: true,
    stockCount: 38,
    packSize: '80 gm',
    form: 'Churna',
    imageUrl: '/Images/Shuddh Kaunch Beej Powder.webp',
    shortDesc: 'Authentically purified (Shodhita) velvet bean powder rich in natural botanical L-Dopa to support motor coordination, stamina, and male reproductive vitality.',
    fullDesc: 'Shuddh Kaunch Beej Powder is prepared by traditional Ayurvedic Shodhana (purification in milk) to enhance bioavailability and safety. Revered in Charaka Samhita as a supreme Balya and Vrishya botanical.',
    keyBenefits: [
      'Purified according to classical Ayurvedic Kshira Shodhana protocols',
      'Naturally rich in botanical L-Dopa to support nervous vitality',
      'Promotes muscular strength, endurance, and deep sleep'
    ],
    ingredients: [
      { name: 'Shuddha Kaunch Beej', botanicalName: 'Mucuna pruriens (Purified)', role: 'Classical rejuvenator for nerves and reproductive tissue' }
    ],
    dosageGuideline: '3 to 5 grams with warm milk and mishri once or twice daily after meals.',
    storage: 'Store in an airtight container in a cool, dry place.',
    precautions: [
      'Take only under the guidance of an Ayurvedic doctor if on prescription neurological medications.'
    ],
    faqs: [
      {
        question: 'Why is Kaunch Beej purified in milk?',
        answer: 'Classical Shodhana in boiling milk neutralizes seed irritants and maximizes bio-potency.'
      }
    ],
    featured: true,
    bestseller: true,
    accentColor: '#87E64C',
    illustrationType: 'churna-jar'
  },
  {
    id: 'kv-prod-tribhuvan-mishran',
    slug: 'tribhuvan-mishran',
    name: 'Tribhuvan Mishran',
    sanskritName: 'त्रिभुवन मिश्रण',
    category: 'Bati-Goli',
    categorySlug: 'bati-goli',
    subtitle: 'Classical Tridosha formulation with Trikatu and ginger for seasonal thermal balance',
    mrp: 280,
    discountPercentage: 15,
    price: calculateFinalPrice(280, 15), // ₹238
    inStock: true,
    stockCount: 35,
    packSize: '40 Tab.',
    form: 'Tablet',
    imageUrl: '/Images/Tribhuvan Mishran.jpeg',
    shortDesc: 'Classical formulation based on Tribhuvan Kirti, blending warming spices with classical detoxifiers to support comfortable body temperature and clear head.',
    fullDesc: 'Tribhuvan Mishran is a time-honored classical Ayurvedic compound indicated for Vata-Kapha seasonal chills, heavy head, and respiratory congestion. It warms the body channels and promotes healthy perspiration.',
    keyBenefits: [
      'Classical formulation for supporting normal body temperature during seasonal shifts',
      'Eases heaviness in head and clears blocked nasal sinuses',
      'Features ginger, black pepper, and long pepper bio-enhancers'
    ],
    ingredients: [
      { name: 'Shuddha Hingula', botanicalName: 'Purified Cinnabar Complex', role: 'Classical bio-potentiator' },
      { name: 'Trikatu', botanicalName: 'Sunthi, Maricha, Pippali', role: 'Warms cold channels' },
      { name: 'Dhattura & Tankana Bhasma', botanicalName: 'Classical Herbo-mineral Extracts', role: 'Pacifies acute Vata-Kapha distress' }
    ],
    dosageGuideline: '1 tablet twice daily with honey or warm ginger tea after meals, under medical supervision.',
    storage: 'Store in a dry location away from direct sunlight.',
    precautions: [
      'Use strictly under physician supervision. Not for pregnant women or young children.'
    ],
    faqs: [
      {
        question: 'What is the best vehicle (Anupana) for Tribhuvan Mishran?',
        answer: 'Warm fresh ginger juice with a spoonful of raw honey is classical.'
      }
    ],
    featured: true,
    accentColor: '#5C6E5A',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-vidangadi-loh',
    slug: 'vidangadi-loh',
    name: 'Vidangadi Loh',
    sanskritName: 'विडङ्गादि लौह',
    category: 'Loh-Mandur',
    categorySlug: 'loh-mandur',
    subtitle: 'Classical iron-based Lauha formulation with Vidanga for blood vitality and gut purity',
    mrp: 150,
    discountPercentage: 15,
    price: calculateFinalPrice(150, 15), // ₹128
    inStock: true,
    stockCount: 32,
    packSize: '40 Tab.',
    form: 'Tablet',
    imageUrl: '/Images/Vidangadi Loh.jpeg',
    shortDesc: 'Classical Lauha preparation combining purified incinerated iron with Vidanga, Triphala, and Trikatu to support healthy hemoglobin and deter parasites.',
    fullDesc: 'Vidangadi Loh is an authentic classical iron formulation from Rasashastra. Prepared by compounding Shuddha Lauha Bhasma with anti-parasitic Vidanga and digestive myrobalans to combat Pandu (anemia), sluggish liver, and chronic fatigue.',
    keyBenefits: [
      'Natural bio-available iron (Lauha Bhasma) processed according to ancient Samhitas',
      'Vidanga assists in deterring intestinal parasites and digestive stagnation',
      'Non-constipating classical iron formulation paired with Triphala'
    ],
    ingredients: [
      { name: 'Lauha Bhasma', botanicalName: 'Purified Calcined Iron', role: 'Restores red blood cell vitality and Rakta Dhatu' },
      { name: 'Vidanga Fruit', botanicalName: 'Embelia ribes', role: 'Classical Krimihara (anti-parasitic) botanical' },
      { name: 'Triphala & Trikatu', botanicalName: 'Botanical synergists', role: 'Enhances iron bioavailability without digestive heaviness' }
    ],
    dosageGuideline: '1 tablet twice daily with warm water or honey after meals, or as directed by a B.A.M.S. doctor.',
    storage: 'Store in an airtight container away from moisture.',
    precautions: [
      'Consult your physician for clinical iron monitoring. Keep out of reach of children.'
    ],
    faqs: [
      {
        question: 'Does Vidangadi Loh cause stomach constipation?',
        answer: 'No, classical Ayurvedic Lauha formulations are combined with Triphala to promote smooth digestion and prevent constipation.'
      }
    ],
    featured: true,
    accentColor: '#293B27',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-prawal-panchmrit-moti-yukta',
    slug: 'prawal-panchamrit-moti-yukta',
    name: 'Prawal Panchamrit Moti Yukta',
    sanskritName: 'प्रवाल पंचामृत (मोती युक्त)',
    category: 'Gold Preparations',
    categorySlug: 'gold-preparations',
    subtitle: 'Premier Rasashastra formulation with real pearl (Mukta) and coral for deep cellular rejuvenation',
    mrp: 525,
    discountPercentage: 15,
    price: calculateFinalPrice(525, 15), // ₹446
    inStock: true,
    stockCount: 25,
    packSize: '25 Tab.',
    form: 'Tablet',
    imageUrl: '/Images/Prawal Panchamrit(Moti Yukta).webp',
    shortDesc: 'A prestigious classical herbo-mineral formulation enriched with authentic Mukta Bhasma (pearl) and Pravala (coral) for soothing severe Pitta, hyperacidity, and tissue debility.',
    fullDesc: 'Prawal Panchamrit Moti Yukta is an iconic classical medicine from Rasashastra. Prepared by triturating purified coral, natural pearl, conch shell, cowrie, and oyster shell in herbal juices to produce a deeply cooling, cellularly bio-absorbable elixir for Pitta balance.',
    keyBenefits: [
      'Infused with pure Mukta Bhasma (natural pearl) for cooling nervous and gastric heat',
      'Supreme bio-available natural calcium and trace mineral complex',
      'Pacifies chronic hyperacidity, heart burning, and Pitta headaches'
    ],
    ingredients: [
      { name: 'Pravala Bhasma', botanicalName: 'Purified Calcined Coral', role: 'Cooling bone and Pitta harmonizer' },
      { name: 'Mukta Bhasma (Pearl)', botanicalName: 'Purified Calcined Natural Pearl', role: 'Precious Rasayana for mind, heart, and cellular tissues' },
      { name: 'Shankha & Shukti Bhasma', botanicalName: 'Marine Mineral Complexes', role: 'Deep acid neutralization and tissue nourishment' }
    ],
    dosageGuideline: '1 tablet twice daily with honey, ghee, or milk on an empty stomach or after meals, as directed by an Ayurvedic physician.',
    storage: 'Store in a cool dry place away from direct sunlight.',
    precautions: [
      'To be taken strictly under the guidance of a qualified Ayurvedic practitioner.'
    ],
    faqs: [
      {
        question: 'What does "Moti Yukta" mean?',
        answer: '"Moti Yukta" signifies that this premium classical batch is enriched with authentic Mukta (purified pearl) Bhasma.'
      }
    ],
    featured: true,
    bestseller: true,
    accentColor: '#374E34',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-001',
    slug: 'madhumeh-veda',
    name: 'Madhumeh Veda',
    sanskritName: 'मधुमेह वेद वटी',
    category: 'Patent',
    categorySlug: 'patent',
    subtitle: 'Traditional Ayurvedic botanical formulation for healthy metabolic and glycemic balance',
    mrp: 499,
    discountPercentage: 15,
    price: calculateFinalPrice(499, 15), // ₹424
    inStock: true,
    stockCount: 48,
    packSize: '60 Tab.',
    form: 'Tablet',
    shortDesc: 'A thoughtfully formulated Ayurvedic blend of Gudmar, Karela, Jamun seed, and Methi to support normal carbohydrate digestion and general metabolic wellness.',
    fullDesc: 'Madhumeh Veda is formulated in accordance with Ayurvedic principles to help maintain healthy metabolic rhythm. Centered around time-honored Tikta (bitter) and Kashaya (astringent) botanicals, it aids in maintaining balanced Kapha and Pitta doshas. Developed under the guidance of experienced Ayurvedic practitioners to support individuals seeking authentic, responsible botanical wellness alongside a balanced diet and regular physical activity.',
    keyBenefits: [
      'Features classical Gudmar (Gymnema sylvestre), traditionally renowned for its affinity toward sugar digestion',
      'Infused with Jamun seed and bitter Karela extracts to support healthy pancreatic functions',
      'Contains Methi (fenugreek) seeds rich in soluble botanical fiber to assist smooth nutrient absorption',
      'Prepared with quality-tested botanicals following classical hygienic decoction and tablet compression methods',
      'Free from artificial colors, synthetic binders, or hidden pharmaceutical adulterants'
    ],
    ingredients: [
      { name: 'Gudmar Extract', botanicalName: 'Gymnema sylvestre', role: 'Classical bitter herb known as "sugar destroyer" to help moderate carbohydrate cravings' },
      { name: 'Jamun Seed Powder', botanicalName: 'Syzygium cumini', role: 'Provides traditional astringent balance for glucose metabolism' },
      { name: 'Karela Fruit Extract', botanicalName: 'Momordica charantia', role: 'Nutrient-rich bitter gourd supporting natural metabolic balance' },
      { name: 'Methi Seed Extract', botanicalName: 'Trigonella foenum-graecum', role: 'Nourishes the digestive tract and supports steady energy release' },
      { name: 'Vijaysar Wood Extract', botanicalName: 'Pterocarpus marsupium', role: 'Ancient Ayurvedic heartwood used for cellular vitality and metabolic harmony' },
      { name: 'Neem Leaf Powder', botanicalName: 'Azadirachta indica', role: 'Supports natural blood purification and systemic balance' }
    ],
    dosageGuideline: 'Suggested usage: 1 to 2 tablets twice daily, 30 minutes before meals with warm water, or as strictly directed by your qualified Ayurvedic physician (B.A.M.S.).',
    storage: 'Store in a cool, dry place away from direct sunlight and moisture. Keep container tightly closed after each use. Keep out of reach of children.',
    precautions: [
      'Individuals currently on prescribed allopathic anti-diabetic medication must monitor blood glucose levels closely and consult their physician prior to use to prevent unintended hypoglycemia.',
      'Not recommended for pregnant or lactating women without explicit medical supervision.',
      'This product is an Ayurvedic healthcare formulation and is not intended to diagnose, treat, cure, or replace prescribed clinical treatment for diabetes.'
    ],
    faqs: [
      {
        question: 'Can I stop my regular diabetes medication when starting Madhumeh Veda?',
        answer: 'No. Madhumeh Veda is an Ayurvedic wellness formulation designed to complement a healthy lifestyle. Never modify, decrease, or discontinue your prescribed medication without your doctor’s direct evaluation.'
      },
      {
        question: 'How long before I experience supportive effects?',
        answer: 'Ayurvedic formulations work gradually by nourishing bodily tissues (dhatus). Consistent use for 8 to 12 weeks alongside a mindful dietary regimen is generally advised.'
      },
      {
        question: 'Are there any dietary restrictions while taking this tablet?',
        answer: 'Ayurveda recommends avoiding excess refined sugar, processed flours, and heavy, oily foods while favoring bitter greens, barley, whole grains, and seasonal vegetables.'
      }
    ],
    featured: true,
    bestseller: true,
    accentColor: '#87E64C',
    illustrationType: 'tablet-bottle',
    imageUrl: '/Images/Madhu-Meh Veda.webp'
  },
  ...SHEET2_PRODUCTS,
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'understanding-ayurvedic-metabolic-balance-gudmar-jamun',
    title: 'Understanding Ayurvedic Metabolic Balance: The Roles of Gudmar and Jamun Seed',
    category: 'Traditional Ingredients',
    readTime: '6 min read',
    publishedDate: 'October 24, 2026',
    author: 'Kantiveda Editorial Board',
    authorRole: 'Reviewed by Ayurvedic B.A.M.S. Advisors',
    coverImage: '/Images/Madhu-Meh Veda.webp',
    excerpt: 'Explore how traditional Ayurvedic texts describe Tikta (bitter) and Kashaya (astringent) botanicals in supporting carbohydrate digestion and metabolic harmony.',
    keyTakeaways: [
      'Ayurveda views healthy metabolism as an expression of balanced Jatharagni and Dhatvagni.',
      'Bitter herbs like Gudmar (Gymnema sylvestre) are traditionally praised for balancing Kapha dosha.',
      'Herbal approaches work best when paired with mindful dietary choices and daily movement, never as overnight replacements for clinical care.'
    ],
    sections: [
      {
        heading: 'The Ayurvedic Perspective on Metabolic Harmony',
        body: 'In classical Ayurveda, metabolism is governed by Agni—the biological digestive fire operating at cellular and systemic levels. When dietary habits overload the system with heavy, unctuous (Snigdha), and excessively sweet foods, the Kapha dosha can become aggravated, leading to sluggish transformation of nutrients. Traditional texts emphasize using counterbalancing tastes, particularly Tikta (bitter) and Kashaya (astringent), to restore functional lightness.'
      },
      {
        heading: 'Gudmar: The Classical Sugar Destroyer',
        body: 'Gymnema sylvestre, historically called "Gudmar" or "Madhunashini", is one of the most studied plants in Ayurvedic pharmacopeia. Classical Vaidyas observed that chewing Gudmar leaves temporarily suppresses the ability of taste buds to perceive sweet sensations. In systemic physiology, it is traditionally utilized alongside balanced diet and routine to support everyday metabolic wellness.'
      },
      {
        heading: 'Synergy with Jamun Seed and Karela',
        body: 'Ayurveda rarely relies on isolated single compounds; rather, it harnesses the synergy of polyherbal compounding (Samyoga). The seed of the Jamun tree (Syzygium cumini) possesses an astringent quality that pacifies Pitta and Kapha, while bitter melon (Momordica charantia) provides rich botanical diversity. When carefully combined under expert guidance, these botanicals support a holistic daily wellness routine.'
      }
    ],
    relatedProducts: ['madhumeh-veda', 'dadimashtak-churna']
  },
  {
    id: 'blog-2',
    slug: 'dinacharya-ritucharya-daily-rituals-for-every-home',
    title: 'Dinacharya & Ritucharya: Bringing Timeless Ayurvedic Routines into Everyday Life',
    category: 'Everyday Wellness',
    readTime: '5 min read',
    publishedDate: 'October 12, 2026',
    author: 'Kantiveda Editorial Board',
    authorRole: 'Reviewed by Ayurvedic B.A.M.S. Advisors',
    coverImage: '/Images/Ashwagandha Powder.webp',
    excerpt: 'Practical ways to introduce classical daily rhythms and seasonal adjustments to support sustained energy, clear digestion, and peaceful sleep.',
    keyTakeaways: [
      'Dinacharya (daily routine) synchronizes your biological clock with the natural elements.',
      'Morning hydration with warm water stimulates peristalsis and flushes nocturnal impurities.',
      'Seasonal dietary shifts (Ritucharya) help the body stay steady across changing climates.'
    ],
    sections: [
      {
        heading: 'Why Routine Matters in Ayurveda',
        body: 'Ayurveda teaches that our bodies are an indivisible reflection of nature. Just as the sun rises, peaks at midday, and descends into twilight, our internal physiological energies oscillate in rhythmic four-hour cycles governed by Vata, Pitta, and Kapha doshas. Cultivating a regular waking, eating, and resting schedule allows the body to conserve precious Ojas (vital vigor).'
      },
      {
        heading: 'Key Steps for a Calming Morning Ritual',
        body: 'Begin your day by rising slightly before or with sunrise. Drink a glass of warm water to awaken the gastrointestinal channels, cleanse the tongue gently, and choose warm, freshly cooked meals suited to the season. Consistency in small habits forms the foundation of traditional household wellness.'
      }
    ],
    relatedProducts: ['ashwagandha-powder', 'dhatupaushtik-churna', 'safed-musli-powder']
  },
  {
    id: 'blog-3',
    slug: 'the-triphala-principle-digestive-harmony-and-ojas',
    title: 'The Triphala Principle: How Three Ancient Fruits Sustain Gut Health',
    category: 'Ayurvedic Herbs',
    readTime: '4 min read',
    publishedDate: 'September 28, 2026',
    author: 'Kantiveda Editorial Board',
    authorRole: 'Reviewed by Ayurvedic B.A.M.S. Advisors',
    coverImage: '/Images/Mahatriphala Ghrit.webp',
    excerpt: 'An in-depth look at Amalaki, Haritaki, and Bibhitaki—the cornerstone triad of classical Ayurvedic gastrointestinal wellness.',
    keyTakeaways: [
      'Triphala is unique because it is traditionally regarded as balancing all three doshas (Tridoshic).',
      'Combines Amla (Amalaki), Badi Harad (Haritaki), and Baheda (Bibhitaki) in classical harmony.',
      'Historically valued as a gentle Rasayana supporting everyday digestive rhythm and vitality.'
    ],
    sections: [
      {
        heading: 'The Sacred Trio of Myrobalans',
        body: 'Among thousands of formulations cataloged across the Charaka and Sushruta Samhitas, few occupy as revered a status as Triphala. Literally translating to "three fruits", it combines Amalaki (Emblica officinalis), Haritaki (Terminalia chebula), and Bibhitaki (Terminalia bellirica) in precise harmonic proportions.'
      },
      {
        heading: 'Gentle Toning vs. Harsh Cleansing',
        body: 'In traditional practice, Triphala is valued as a gentle Rasayana rather than an aggressive cleanser. It is classically used to support comfortable digestive tone and everyday regularity when paired with warm water and mindful evening meals.'
      }
    ],
    relatedProducts: ['mahatriphala-ghrit', 'amla-powder', 'badi-harad-powder', 'baheda-powder']
  },
  {
    id: 'blog-4',
    slug: 'understanding-ayurvedic-dosage-forms-churna-bati-granules',
    title: 'Understanding Ayurvedic Dosage Forms: Churna, Bati, Granules & Ghrit',
    category: 'Ayurveda Basics',
    readTime: '5 min read',
    publishedDate: 'September 15, 2026',
    author: 'Kantiveda Editorial Board',
    authorRole: 'Reviewed by Ayurvedic B.A.M.S. Advisors',
    coverImage: '/Images/Amla Powder.webp',
    excerpt: 'Learn why classical Ayurveda prepares herbs in distinct forms—from single-herb powders and tablets to medicated ghee and herbal granules—and how each is traditionally taken.',
    keyTakeaways: [
      'Churna (fine herbal powders) preserve whole-plant botanical aroma and versatility with warm water, honey, or milk.',
      'Bati (classical tablets) offer convenient, measured portions for busy daily schedules.',
      'Anupana—the carrier liquid such as warm water or milk—plays a central role in traditional Ayurvedic practice.'
    ],
    sections: [
      {
        heading: 'Why Preparation Form Matters',
        body: 'Classical Ayurvedic texts such as the Sharangadhara Samhita describe multiple preparation forms (Kalpanas) tailored to the nature of each botanical and the individual’s digestive strength (Agni). Choosing the right form helps make traditional herbs practical and pleasant for daily family routines.'
      },
      {
        heading: 'Single Herbs vs. Classical Compounds',
        body: 'Pure single-herb powders like Amla, Ashwagandha, Brahmi, and Shatavari allow direct appreciation of one botanical, whereas classical compounds like Chandraprabha Bati, Agnitundi Bati, and Dadimashtak Churna combine complementary herbs in time-tested ratios.'
      },
      {
        heading: 'The Role of Anupana (Traditional Vehicle)',
        body: 'In Ayurveda, how a preparation is taken is nearly as important as the herbs themselves. Always follow the directions printed on your sealed Kanti Veda pack or the personalized advice of a qualified B.A.M.S. practitioner.'
      }
    ],
    relatedProducts: ['amla-powder', 'chandraprabha-bati-no-1', 'dadimashtak-churna']
  },
  {
    id: 'blog-5',
    slug: 'rasayana-botanicals-ashwagandha-brahmi-shatavari',
    title: 'Classical Rasayana Botanicals: Ashwagandha, Brahmi & Shatavari in Daily Wellness',
    category: 'Ayurvedic Herbs',
    readTime: '6 min read',
    publishedDate: 'September 04, 2026',
    author: 'Kantiveda Editorial Board',
    authorRole: 'Reviewed by Ayurvedic B.A.M.S. Advisors',
    coverImage: '/Images/Brahmi Powder.webp',
    excerpt: 'Discover how classical Rasayana herbs are described in Ayurvedic literature for nurturing everyday resilience, calm focus, and restorative vitality.',
    keyTakeaways: [
      'Rasayana refers to traditional rejuvenative botanicals and lifestyle habits that nourish bodily tissues over time.',
      'Ashwagandha (Withania somnifera) is traditionally revered as a grounding root for strength and composure.',
      'Brahmi (Bacopa monnieri) and Shatavari (Asparagus racemosus) hold esteemed roles in classical wellness traditions.'
    ],
    sections: [
      {
        heading: 'What Is Rasayana in Traditional Ayurveda?',
        body: 'Rasayana is one of the eight classical branches of Ayurveda focused on sustaining vitality, nourishment, and graceful aging. Rather than promising instant outcomes, Rasayana emphasizes steady nourishment through whole botanicals, wholesome food, and restful sleep.'
      },
      {
        heading: 'Honoring Each Herb’s Classical Nature',
        body: 'Ashwagandha root is traditionally prepared in warm milk or water for grounding everyday vigor. Brahmi is classically recognized among Medhya herbs associated with calm mental clarity, while Shatavari is prized for its cooling, nourishing qualities.'
      }
    ],
    relatedProducts: ['ashwagandha-powder', 'brahmi-powder', 'shatavari-powder']
  },
  {
    id: 'blog-6',
    slug: 'quality-sourcing-and-storing-ayurvedic-herbs-at-home',
    title: 'Quality, Botanical Sourcing & How to Store Ayurvedic Preparations Properly',
    category: 'Quality & Care',
    readTime: '4 min read',
    publishedDate: 'August 22, 2026',
    author: 'Kantiveda Editorial Board',
    authorRole: 'Reviewed by Ayurvedic B.A.M.S. Advisors',
    coverImage: '/Images/Tulsi Patra Powder.webp',
    excerpt: 'Simple, practical habits to protect the natural aroma, freshness, and consistency of herbal powders, tablets, and classical preparations in your home.',
    keyTakeaways: [
      'Moisture, direct sunlight, and unsealed lids are the fastest ways for herbal powders to lose natural potency.',
      'Always use a clean, dry spoon when measuring Churna or Granules.',
      'Inspect batch details, manufacturing date, and storage instructions printed on every sealed pack.'
    ],
    sections: [
      {
        heading: 'Preserving Botanical Freshness After Opening',
        body: 'Whole-plant powders such as Tulsi Patra, Mulethi, and Gokharu naturally contain delicate aromatic compounds. Keeping containers tightly closed in a cool, dry cabinet away from kitchen steam and direct sunlight helps preserve freshness from the first scoop to the last.'
      },
      {
        heading: 'Reading Your Packaging Labels Mindfully',
        body: 'Every sealed Kanti Veda pack lists clear pack size, dosage guidance, storage advice, and batch information. Reviewing these details—and consulting an Ayurvedic physician when combining herbs with ongoing prescriptions—supports safe, informed household use.'
      }
    ],
    relatedProducts: ['tulsi-patra-powder', 'mulethi-powder', 'gokharu-powder']
  }
];

export const GENERAL_FAQS: { category: string; items: ProductFaq[] }[] = [
  {
    category: 'Products',
    items: [
      {
        question: 'What types of Ayurvedic products does Kanti Veda offer?',
        answer: 'Kanti Veda offers a curated catalog of classical Ayurvedic formulations and pure single-herb powders across Tablets (Bati), Granules & Churnas, Pure Herbs, Bhasma, Loh, Parpati, Rasayan, and Syrups—crafted in alignment with traditional Ayurvedic knowledge.'
      },
      {
        question: 'Where can I find product ingredients, pack size, and usage information?',
        answer: 'Each product detail page lists pack size, category, product description, available ingredient details, usage guidance, storage instructions, and precautions. Complete batch details and full ingredient declarations are also printed directly on the sealed product packaging.'
      },
      {
        question: 'How should I store Kanti Veda Ayurvedic products?',
        answer: 'Store all tablets, powders, granules, and syrups in a cool, dry place away from direct sunlight, kitchen steam, and moisture. Always keep the cap or lid tightly closed after each use, use a dry spoon for powders, and keep out of reach of children.'
      },
      {
        question: 'Can I use Ayurvedic products alongside other ongoing medicines?',
        answer: 'If you are taking prescription medications, managing a medical condition, pregnant, or nursing, please consult your primary physician or a qualified Ayurvedic practitioner (B.A.M.S.) before introducing any herbal preparation into your routine.'
      }
    ]
  },
  {
    category: 'Orders',
    items: [
      {
        question: 'How can I place an order on Kanti Veda?',
        answer: 'All orders are placed conveniently via WhatsApp. Add your chosen formulations to your Shopping Bag (or click "Order on WhatsApp" directly on any product), and you will be connected to our official WhatsApp desk (+91 9896565400) with a pre-filled itemized order summary for direct confirmation.'
      },
      {
        question: 'How can I check my order status after ordering?',
        answer: 'Once your order is confirmed on WhatsApp (+91 9896565400), our support team shares confirmation and courier tracking updates directly on WhatsApp. Registered customers can also view recorded order summaries inside their My Account dashboard.'
      },
      {
        question: 'Can I modify or cancel my order after placing it?',
        answer: 'Yes. You may request an order modification or cancellation before your parcel is dispatched from our facility by messaging us promptly on WhatsApp (+91 9896565400) or calling our support desk with your order details.'
      }
    ]
  },
  {
    category: 'Shipping',
    items: [
      {
        question: 'Do you deliver Kanti Veda products across India?',
        answer: 'Yes, Kanti Veda ships across India to serviceable postal pincodes through trusted courier and postal delivery networks.'
      },
      {
        question: 'How much are the shipping charges? Is free shipping available?',
        answer: 'Orders totaling ₹999 or above qualify for Free Standard Shipping across India. For orders below ₹999, standard shipping charges (typically ₹69) are confirmed clearly during your WhatsApp order verification.'
      },
      {
        question: 'How long does dispatch and delivery usually take?',
        answer: 'Confirmed orders are typically packed and dispatched within 24 to 48 business hours. Standard delivery takes 3 to 7 business days depending on your city, state, and regional courier transit timelines.'
      },
      {
        question: 'What should I do if my shipment is delayed?',
        answer: 'If your parcel takes longer than the estimated delivery window, message us on WhatsApp or call +91 9896565400 with your order reference. Our team will coordinate directly with the courier partner to assist you.'
      }
    ]
  },
  {
    category: 'Payment',
    items: [
      {
        question: 'What payment methods are accepted?',
        answer: 'Because orders are confirmed directly via our official WhatsApp desk (+91 9896565400), our team shares verified prepaid payment details (such as UPI or bank transfer) once your itemized cart and delivery address are confirmed.'
      },
      {
        question: 'Is Cash on Delivery (COD) available?',
        answer: 'No. Kanti Veda currently operates on a prepaid-only basis (No COD). All orders are confirmed and settled directly through our official WhatsApp support channel (+91 9896565400) prior to dispatch.'
      },
      {
        question: 'Are product prices inclusive of applicable discounts?',
        answer: 'Yes. Every product card and product page transparently displays both the discounted offer price and the original MRP, along with your total savings before you send your order via WhatsApp.'
      }
    ]
  },
  {
    category: 'Returns and Refunds',
    items: [
      {
        question: 'What is Kanti Veda’s return and refund policy?',
        answer: 'Because our products are Ayurvedic wellness and personal care formulations, we accept return or replacement requests within 7 days of delivery for items that arrive damaged, defective, leaked, or incorrect in their original, untampered, sealed packaging.'
      },
      {
        question: 'What should I do if I receive a damaged or wrong product?',
        answer: 'Please take clear photographs or a short unboxing video showing the outer package and product condition, and share them within 7 days via WhatsApp (+91 9896565400) or email (kantiveda02@gmail.com) along with your order details so we can arrange a prompt replacement or refund.'
      },
      {
        question: 'Are opened or partially used Ayurvedic packs eligible for return?',
        answer: 'For safety, hygiene, and product integrity reasons, opened, unsealed, or partially consumed packs cannot be returned unless they arrived damaged or defective upon delivery.'
      }
    ]
  },
  {
    category: 'Account and Website',
    items: [
      {
        question: 'Do I need an account to browse or order products?',
        answer: 'No. You can freely browse the entire catalog, save favorites to your Wishlist, build your Shopping Bag, and place orders via WhatsApp without creating an account. Signing in allows you to keep your profile and saved wishlist preferences synced in your browser.'
      },
      {
        question: 'How do I save products for later using the Wishlist?',
        answer: 'Click the heart icon on any product card or product detail page to save it to your Wishlist. You can view your saved items anytime from the header heart icon and move individual items or your entire wishlist straight into your Shopping Bag.'
      },
      {
        question: 'Can I browse the website in Hindi or switch themes?',
        answer: 'Yes. Use the language switcher (EN / हिंदी) and light/dark theme toggle in the top header to personalize your reading experience on both desktop and mobile.'
      }
    ]
  },
  {
    category: 'Customer Support',
    items: [
      {
        question: 'How can I contact the Kanti Veda customer support team?',
        answer: 'You can reach our official customer support desk via WhatsApp or Phone at +91 9896565400, by Email at kantiveda02@gmail.com, on Instagram (@kanti_veda_official), or through our website’s Contact Us page.'
      },
      {
        question: 'What are your customer support hours?',
        answer: 'Our support team is available Monday to Saturday, from 9:00 AM to 6:00 PM IST. Messages received outside working hours are answered promptly on the next business day.'
      },
      {
        question: 'Can I ask for guidance before selecting a product?',
        answer: 'Yes. You can message our team on WhatsApp (+91 9896565400) for help navigating our product catalog, pack sizes, or dosage forms. For clinical diagnosis or personalized medical treatment, we always advise consulting a qualified B.A.M.S. doctor.'
      }
    ]
  }
];
