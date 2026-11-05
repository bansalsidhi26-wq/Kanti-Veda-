import type { Product, Category, BlogArticle, ProductFaq } from './types.ts';

export const BRAND_INFO = {
  name: 'Kanti Veda',
  officialName: 'Kantiveda Ayurved',
  tagline: 'Ayurved Ka Anmol Khazana',
  vision: 'Taking Ayurveda to Every Home',
  customerCare: '+91 98965656400',
  customerCareTel: '+9198965656400',
  whatsappNumber: '9198965656400',
  whatsappLink: 'https://wa.me/9198965656400',
  instagramHandle: '@kanti_veda_official',
  instagramUrl: 'https://www.instagram.com/kanti_veda_official/',
  email: 'kantiveda02@gmail.com',
  freeShippingThreshold: 1000,
  announcementText: 'NO CASH ON DELIVERY | FREE SHIPPING ON ORDERS ABOVE ₹1,000',
};

export const CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Granules',
    slug: 'granules',
    tagline: 'Herbal coarse powders & palatable granules',
    description: 'Classical Ayurvedic granule formulations and churnas prepared through time-tested botanical processing, blending fine herbs for digestive balance, gut ease, and systemic nourishment.',
    icon: 'Sparkles',
    productCount: 7,
  },
  {
    id: 'cat-2',
    name: 'Bhasma',
    slug: 'bhasma',
    tagline: 'Classical calcined herbo-mineral preparations',
    description: 'Traditional micro-fine calcined preparations prepared via rigorous classical Puta incineration cycles, renowned in Rasashastra for high bio-potency and cellular absorption.',
    icon: 'Flame',
    productCount: 2,
  },
  {
    id: 'cat-3',
    name: 'Guggulu',
    slug: 'guggulu',
    tagline: 'Purified Commiphora mukul formulations',
    description: 'Classical resin-based formulations incorporating Shuddha Guggulu processed in herbal decoctions to detoxify tissues, clear Ama, and support joint mobility and lipid balance.',
    icon: 'Shield',
    productCount: 2,
  },
  {
    id: 'cat-4',
    name: 'Loh',
    slug: 'loh',
    tagline: 'Classical iron-based Ayurvedic formulations',
    description: 'Purified and incinerated Lauha (iron) kalpanas crafted according to classical texts to nourish Rakta dhatu (blood), enhance vitality, and combat chronic exhaustion.',
    icon: 'Zap',
    productCount: 1,
  },
  {
    id: 'cat-5',
    name: 'Mandur',
    slug: 'mandur',
    tagline: 'Purified ferric oxide herbo-mineral kalpanas',
    description: 'Classical Mandura preparations processed in triphala and herbal decoctions, traditionally indicated for liver tonicity, red blood cell synthesis, and fluid balance.',
    icon: 'Droplets',
    productCount: 0,
  },
  {
    id: 'cat-6',
    name: 'Parpati',
    slug: 'parpati',
    tagline: 'Classical flake mineral formulations',
    description: 'Specialized Ayurvedic flake preparations developed in ancient Rasashastra, crafted for digestive fire rekindling, gut assimilation, and deep cellular rejuvenation.',
    icon: 'Layers',
    productCount: 1,
  },
  {
    id: 'cat-7',
    name: 'Pure Herbs',
    slug: 'pure-herbs',
    tagline: 'Single and synergistic whole botanical extracts',
    description: 'Unadulterated single-herb and polyherbal extracts such as Ashwagandha, Shilajit, Shatavari, and Vasaka to deliver the full therapeutic spectrum of nature.',
    icon: 'Leaf',
    productCount: 10,
  },
  {
    id: 'cat-8',
    name: 'Bati',
    slug: 'bati',
    tagline: 'Hand-rolled & compressed Ayurvedic tablets & pills',
    description: 'Traditional compressed herbal tablets (Vati / Gutika) formulated with concentrated herbal extracts and powders for precise dosage, long shelf life, and optimal therapeutic efficacy.',
    icon: 'CircleDot',
    productCount: 8,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'kv-prod-pylodev-ds-tablets',
    slug: 'pylodev-ds-tablets',
    name: 'Pylodev D.S. Tablets',
    sanskritName: 'पाइलोदेव डी.एस. वटी',
    category: 'Bati',
    categorySlug: 'bati',
    subtitle: 'Double Strength classical herbal formulation for anorectal comfort, swelling relief and vein tone',
    price: 360,
    mrp: 420,
    inStock: true,
    stockCount: 40,
    packSize: '60 Tablets',
    form: 'Tablet',
    imageUrl: '/Images/Pylodev D.S. Tablets.png',
    shortDesc: 'Potent double-strength classical herbal tablet crafted with Arshoghna herbs like Suran, Neem, Triphala, and Nagkesar to soothe hemorrhoidal discomfort, reduce vein congestion, and promote easy evacuation.',
    fullDesc: 'Pylodev D.S. (Double Strength) Tablets combine revered Ayurvedic botanicals specifically known for their anti-inflammatory, astringent (Kashaya), and mild laxative (Anulomana) properties. Formulated to calm burning sensations, ease bowel transit, relieve pile mass swelling, and strengthen local vascular tissue integrity.',
    keyBenefits: [
      'Helps relieve swelling, burning, and local congestion in the anorectal region',
      'Facilitates smooth, strain-free bowel movements with gentle laxative herbs',
      'Double-strength classical formulation with purified Suran, Nagkesar, and Triphala'
    ],
    ingredients: [
      { name: 'Suran Extract', botanicalName: 'Amorphophallus paeoniifolius', role: 'Premier classical herb for piles and intestinal tone' },
      { name: 'Nagkesar Stamen', botanicalName: 'Mesua ferrea', role: 'Natural haemostatic herb that cools Pitta and checks bleeding' },
      { name: 'Triphala & Neem Extract', botanicalName: 'Classical Herbo-botanical Complex', role: 'Promotes mild bowel clearance and clears microbial heat' }
    ],
    dosageGuideline: '1 to 2 tablets twice daily after meals with lukewarm water, or as directed by an Ayurvedic physician.',
    storage: 'Store sealed in a dry location away from direct sunlight.',
    precautions: [
      'Maintain a high-fiber diet with adequate daily hydration. Avoid excessively spicy and dry foods.'
    ],
    faqs: [
      {
        question: 'How does Pylodev D.S. support pile care?',
        answer: 'It combines astringent herbs like Nagkesar with digestive balancers like Suran to soothe swollen tissues and facilitate comfortable evacuation.'
      }
    ],
    featured: true,
    accentColor: '#293B27',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-chandraprabha-bati',
    slug: 'chandraprabha-bati-no-1',
    name: 'Chandraprabha Bati No.1',
    sanskritName: 'चन्द्रप्रभावटी नं. १',
    category: 'Bati',
    categorySlug: 'bati',
    subtitle: 'Classical Sarvadoshahara tablet formulation for urinary balance, metabolic ease and vitality',
    price: 349,
    mrp: 399,
    inStock: true,
    stockCount: 45,
    packSize: '60 Tablets (500mg each)',
    form: 'Tablet',
    imageUrl: '/Images/Chandraprabha Bati No.1.jpeg',
    shortDesc: 'Classical Ayurvedic tablet formulation with purified Shilajit, Guggulu, and botanical herbs to support urinary wellness (Mutravaha Srotas) and metabolic rhythm.',
    fullDesc: 'Chandraprabha Bati No.1 is an authentic classical Ayurvedic formulation referenced in Sharangdhara Samhita and Bhaishajya Ratnavali. The name translates to "bringing the radiance of the moon," reflecting its revitalizing action on urinary, metabolic, and general vital energies (Ojas).',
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
        question: 'What is Chandraprabha Bati No.1 traditionally used for?',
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
    category: 'Bati',
    categorySlug: 'bati',
    subtitle: 'Classical Ayurvedic tablet for kindling Jatharagni and relieving digestive heaviness',
    price: 299,
    mrp: 350,
    inStock: true,
    stockCount: 40,
    packSize: '60 Tablets (250mg each)',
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
    category: 'Granules',
    categorySlug: 'granules',
    subtitle: 'Classical pomegranate-infused herbal churna for smooth digestion and intestinal comfort',
    price: 280,
    mrp: 320,
    inStock: true,
    stockCount: 50,
    packSize: '100g Sealed Tin',
    form: 'Churna',
    imageUrl: '/Images/Dadimashtak Churna.png',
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
    category: 'Bati',
    categorySlug: 'bati',
    subtitle: 'Herbal joint comfort formulation with Shallaki, Nirgundi and Rasna for skeletal ease',
    price: 499,
    mrp: 599,
    inStock: true,
    stockCount: 42,
    packSize: '60 Tablets',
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
    accentColor: '#293B27',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-dhatupaushtik-churna',
    slug: 'dhatupaushtik-churna',
    name: 'Dhatupaushtik Churna',
    sanskritName: 'धातुपौष्टिक चूर्ण',
    category: 'Granules',
    categorySlug: 'granules',
    subtitle: 'Classical nourishing Rasayana churna for vitality, stamina, and 7-Dhatu strength',
    price: 420,
    mrp: 480,
    inStock: true,
    stockCount: 35,
    packSize: '100g Sealed Tin',
    form: 'Churna',
    imageUrl: '/Images/Dhatupaushtik Churna.png',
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
    category: 'Parpati',
    categorySlug: 'parpati',
    subtitle: 'Classical Rasashastra mineral preparation for digestive absorption and intestinal tone',
    price: 375,
    mrp: 425,
    inStock: true,
    stockCount: 30,
    packSize: '40 Tablets',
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
    category: 'Granules',
    categorySlug: 'granules',
    subtitle: 'Aromatic clove and botanical powder for clear throat passages and digestive warmth',
    price: 295,
    mrp: 340,
    inStock: true,
    stockCount: 42,
    packSize: '100g Sealed Tin',
    form: 'Churna',
    imageUrl: '/Images/Lavangadi Churna.png',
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
    category: 'Pure Herbs',
    categorySlug: 'pure-herbs',
    subtitle: 'Classical Medicated Cow Ghee with Triphala · Classical Ghrita Formulation (Category to Confirm)',
    price: 450,
    mrp: 520,
    inStock: true,
    stockCount: 25,
    packSize: '100 ml Sealed Jar',
    form: 'Oil',
    imageUrl: '/Images/Mahatriphala Ghrit.png',
    shortDesc: 'The revered classical medicated ghee prepared with Triphala decoction, Yashtimadhu, and pure cow ghee for ocular health and Pitta pacification.',
    fullDesc: 'Mahatriphala Ghrit is a premier classical Sneha formulation from Charaka and Sushruta Samhitas. Prepared through the traditional Ghrita Paka Vidhi where Triphala and cooling botanicals are simmered in pure A2 cow ghee to deliver deep tissue nourishment (Netra Prasadana). Note: Classical Ghrita formulations can also be categorized under custom medicated ghee disciplines in the Admin panel.',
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
    dosageGuideline: '5 to 10 ml warm with milk or warm water on an empty stomach, or as directed by an Ayurvedic doctor.',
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
    slug: 'manjishthadi-churna',
    name: 'Manjishthadi Churna',
    sanskritName: 'मञ्जिष्ठादि चूर्ण`',
    category: 'Granules',
    categorySlug: 'granules',
    subtitle: 'Classical blood-purifying botanical churna for skin clarity and natural radiance',
    price: 310,
    mrp: 360,
    inStock: true,
    stockCount: 48,
    packSize: '100g Sealed Tin',
    form: 'Churna',
    imageUrl: '/Images/Manjishthadi Churna.png',
    shortDesc: 'Classical formulation centered around Indian Madder (Manjistha) to clear deep-seated blood impurities and support an even, glowing complexion.',
    fullDesc: 'Manjishthadi Churna is a classical Varnya (complexion-enhancing) and Rakta-shodhaka (blood-purifying) herbal compound. It assists in draining toxic heat from the micro-circulatory channels of the skin.',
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
    slug: 'najlantak-rasayan',
    name: 'Najlantak Rasayan',
    sanskritName: 'नजलांतक रसायन',
    category: 'Bhasma',
    categorySlug: 'bhasma',
    subtitle: 'Classical herbo-mineral Rasayan for persistent seasonal rhinitis and respiratory immunity',
    price: 390,
    mrp: 450,
    inStock: true,
    stockCount: 32,
    packSize: '40 Tablets',
    form: 'Tablet',
    imageUrl: '/Images/Najlantak Rasayan.jpeg',
    shortDesc: 'Potent classical herbo-mineral formulation crafted to soothe chronic nasal drip (Najla/Pratishyaya) and strengthen respiratory defenses.',
    fullDesc: 'Najlantak Rasayan addresses deep-seated imbalances in the Pranavaha Srotas (respiratory pathways). Prepared through classical incineration and triturated with decongestant botanicals to soothe sensitive mucosal membranes.',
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
    dosageGuideline: '1 tablet twice daily with honey or lukewarm water, under guidance of an Ayurvedic physician.',
    storage: 'Store sealed in a dry location away from humidity.',
    precautions: [
      'Not recommended during pregnancy without clinical advice. Store safely out of reach of children.'
    ],
    faqs: [
      {
        question: 'Does Najlantak Rasayan cause drowsiness?',
        answer: 'No, it is a non-sedating classical Ayurvedic formulation without synthetic chemicals.'
      }
    ],
    featured: true,
    accentColor: '#87E64C',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-nimbadi-churna',
    slug: 'nimbadi-churna',
    name: 'Nimbadi Churna',
    sanskritName: 'निम्बादि चूर्ण',
    category: 'Granules',
    categorySlug: 'granules',
    subtitle: 'Classical Neem-based detoxifying churna for clear skin and metabolic purification',
    price: 275,
    mrp: 315,
    inStock: true,
    stockCount: 44,
    packSize: '100g Sealed Tin',
    form: 'Churna',
    imageUrl: '/Images/Nimbadi Churna.png',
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
    category: 'Pure Herbs',
    categorySlug: 'pure-herbs',
    subtitle: 'Pure botanical single-herb powder for stamina, endurance, and physical vitality',
    price: 550,
    mrp: 650,
    inStock: true,
    stockCount: 30,
    packSize: '100g Sealed Tin',
    form: 'Churna',
    imageUrl: '/Images/Safed Musli Powder.png',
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
    category: 'Bati',
    categorySlug: 'bati',
    subtitle: 'Classical conch-shell tablet for hyperacidity, gastric discomfort, and abdominal bloating',
    price: 260,
    mrp: 300,
    inStock: true,
    stockCount: 50,
    packSize: '60 Tablets (250mg each)',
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
    category: 'Granules',
    categorySlug: 'granules',
    subtitle: 'Classical Shatavari polyherbal powder for women’s hormonal equilibrium and vitality',
    price: 340,
    mrp: 390,
    inStock: true,
    stockCount: 36,
    packSize: '100g Sealed Tin',
    form: 'Churna',
    imageUrl: '/Images/Shatawaryadi Churna.png',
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
    category: 'Bati',
    categorySlug: 'bati',
    subtitle: 'Classical Ayurvedic tablet formulation for abdominal spasm, colic and gut ease',
    price: 310,
    mrp: 360,
    inStock: true,
    stockCount: 40,
    packSize: '60 Tablets',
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
    category: 'Pure Herbs',
    categorySlug: 'pure-herbs',
    subtitle: 'Purified Mucuna pruriens seed powder for neuromuscular vigor, stamina, and Ojas',
    price: 320,
    mrp: 375,
    inStock: true,
    stockCount: 38,
    packSize: '100g Sealed Tin',
    form: 'Churna',
    imageUrl: '/Images/Shuddh Kaunch Beej Powder.png',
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
    category: 'Bati',
    categorySlug: 'bati',
    subtitle: 'Classical Tridosha formulation with Trikatu and ginger for seasonal thermal balance',
    price: 330,
    mrp: 380,
    inStock: true,
    stockCount: 35,
    packSize: '60 Tablets',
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
    category: 'Loh',
    categorySlug: 'loh',
    subtitle: 'Classical iron-based Lauha formulation with Vidanga for blood vitality and gut purity',
    price: 360,
    mrp: 420,
    inStock: true,
    stockCount: 32,
    packSize: '60 Tablets (250mg each)',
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
    slug: 'prawal-panchmrit-moti-yukta',
    name: 'Prawal Panchmrit (Moti Yukta)',
    sanskritName: 'प्रवाल पंचामृत (मोती युक्त)',
    category: 'Bhasma',
    categorySlug: 'bhasma',
    subtitle: 'Premier Rasashastra formulation with real pearl (Mukta) and coral for deep cellular rejuvenation',
    price: 620,
    mrp: 720,
    inStock: true,
    stockCount: 25,
    packSize: '40 Tablets',
    form: 'Tablet',
    imageUrl: '/Images/Prawal Panchmrit(Moti Yukta).png',
    shortDesc: 'A prestigious classical herbo-mineral formulation enriched with authentic Mukta Bhasma (pearl) and Pravala (coral) for soothing severe Pitta, hyperacidity, and tissue debility.',
    fullDesc: 'Prawal Panchmrit (Moti Yukta) is an iconic classical medicine from Rasashastra. Prepared by triturating purified coral, natural pearl, conch shell, cowrie, and oyster shell in herbal juices to produce a deeply cooling, cellularly bio-absorbable elixir for Pitta balance.',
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
    slug: 'madhumeh-veda-tablet',
    name: 'Madhumeh Veda Tablet',
    sanskritName: 'मधुमेह वेद वटी',
    category: 'Bati',
    categorySlug: 'bati',
    subtitle: 'Traditional Ayurvedic botanical formulation for healthy metabolic and glycemic balance',
    price: 599,
    mrp: 699,
    inStock: true,
    stockCount: 48,
    packSize: '60 Tablets (500mg each)',
    form: 'Tablet',
    shortDesc: 'A thoughtfully formulated Ayurvedic blend of Gudmar, Karela, Jamun seed, and Methi to support normal carbohydrate digestion and general metabolic wellness.',
    fullDesc: 'Madhumeh Veda Tablet is formulated in accordance with Ayurvedic principles to help maintain healthy metabolic rhythm. Centered around time-honored Tikta (bitter) and Kashaya (astringent) botanicals, it aids in maintaining balanced Kapha and Pitta doshas. Developed under the guidance of experienced Ayurvedic practitioners to support individuals seeking authentic, responsible botanical wellness alongside a balanced diet and regular physical activity.',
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
    featured: false,
    bestseller: true,
    accentColor: '#87E64C',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-002',
    slug: 'sandhi-veda-taila',
    name: 'Sandhi Veda Joint Care Taila',
    sanskritName: 'सन्धि वेद तैल',
    category: 'Pure Herbs',
    categorySlug: 'pure-herbs',
    subtitle: 'Nourishing botanical massage oil for joint flexibility and soothing localized discomfort',
    price: 489,
    mrp: 550,
    inStock: true,
    stockCount: 35,
    packSize: '100 ml Glass Bottle',
    form: 'Oil',
    shortDesc: 'A rich medicated herbal oil prepared by simmering Shallaki, Nirgundi, and camphor in pure sesame base to comfort stiff joints and muscular fatigue.',
    fullDesc: 'Sandhi Veda Taila follows traditional Taila Paka Vidhi (classical oil decoction method) to infuse potent Vata-pacifying herbs into pure cold-pressed sesame oil. Ideal for daily self-massage (Abhyanga) around knees, shoulders, neck, and lower back to encourage effortless ease of movement.',
    keyBenefits: [
      'Enriched with Boswellia (Shallaki) to pacify aggravated localized Vata dosha',
      'Infused with Nirgundi leaves, revered in classical texts for easing morning stiffness',
      'Natural Camphor and Gandhapura provide gentle warmth and immediate soothing sensation',
      'Free from mineral oils, parabens, and synthetic fragrances'
    ],
    ingredients: [
      { name: 'Shallaki Resin', botanicalName: 'Boswellia serrata', role: 'Comforts joints and supports normal connective tissue mobility' },
      { name: 'Nirgundi Leaf Extract', botanicalName: 'Vitex negundo', role: 'Classical Ayurvedic herb for easing muscular tension and stiffness' },
      { name: 'Rasna Root', botanicalName: 'Pluchea lanceolata', role: 'Balances deep-seated Vata in the skeletal framework' },
      { name: 'Til Taila (Base)', botanicalName: 'Sesamum indicum', role: 'Deeply penetrating natural oil that carries herb properties into deeper tissues' }
    ],
    dosageGuideline: 'Apply 5 to 10 ml warm oil over the affected joint or muscular area. Massage gently in circular motions for 10-15 minutes until absorbed. For external application only.',
    storage: 'Store in a cool and dry place away from heat. Keep bottle cap securely tightened.',
    precautions: [
      'For external application only. Do not apply on open cuts, wounds, burns, or broken skin.',
      'Wash hands thoroughly after application. Avoid contact with eyes and mucous membranes.'
    ],
    faqs: [
      {
        question: 'Should I warm the oil before massaging?',
        answer: 'Yes, warming the oil slightly in a warm water bath before application enhances absorption and provides deeper therapeutic comfort according to Ayurvedic principles.'
      }
    ],
    featured: false,
    bestseller: true,
    accentColor: '#374E34',
    illustrationType: 'oil-bottle'
  },
  {
    id: 'kv-prod-003',
    slug: 'sandhi-veda-vati',
    name: 'Sandhi Veda Tablet',
    sanskritName: 'सन्धि वेद वटी',
    category: 'Guggulu',
    categorySlug: 'guggulu',
    subtitle: 'Internal Ayurvedic support with Shallaki and Guggulu for cartilage and bone health',
    price: 549,
    mrp: 620,
    inStock: true,
    stockCount: 28,
    packSize: '60 Tablets',
    form: 'Tablet',
    shortDesc: 'A classical synergistic formulation of purified Guggulu, Shallaki, and Hadjod to support bone density and long-term joint ease.',
    fullDesc: 'While Sandhi Veda Taila nurtures from the outside, Sandhi Veda Vati works from within. It helps balance Asthi (bone) and Majja (bone marrow) dhatus through carefully purified Ayurvedic resins and mineral-rich botanicals.',
    keyBenefits: [
      'Contains Shuddha Guggulu, traditionally processed in Triphala decoction',
      'Provides Hadjod (Cissus quadrangularis) for natural calcium and skeletal support',
      'Helps maintain comfortable joint range of motion'
    ],
    ingredients: [
      { name: 'Shuddha Guggulu', botanicalName: 'Commiphora mukul', role: 'Purified oleo-gum-resin for clearing metabolic waste from joint tissues' },
      { name: 'Hadjod Extract', botanicalName: 'Cissus quadrangularis', role: 'Known as the "bone setter" in classical texts' },
      { name: 'Ashwagandha', botanicalName: 'Withania somnifera', role: 'Rejuvenates surrounding tendons and muscular strength' }
    ],
    dosageGuideline: '1 tablet twice daily with lukewarm milk or water after meals, or as advised by your Ayurvedic doctor.',
    storage: 'Store in a dry location at room temperature. Protect from dampness.',
    precautions: ['Not suitable during pregnancy. Consult your physician if you have existing gastric hyperacidity.'],
    faqs: [
      {
        question: 'Can I use both Sandhi Veda Tablet and Sandhi Veda Oil together?',
        answer: 'Yes, combining gentle external oil massage with internal herbal tablets is the standard dual-modality approach in classical Ayurvedic care.'
      }
    ],
    featured: false,
    bestseller: false,
    accentColor: '#293B27',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-004',
    slug: 'shwas-veda-kashaya',
    name: 'Shwas Veda Herbal Kashaya',
    sanskritName: 'श्वास वेद कषाय',
    category: 'Pure Herbs',
    categorySlug: 'pure-herbs',
    subtitle: 'Traditional botanical decoction for clear airways and bronchial ease',
    price: 449,
    mrp: 499,
    inStock: true,
    stockCount: 40,
    packSize: '200 ml Bottle',
    form: 'Decoction / Kwath',
    shortDesc: 'An authentic Ayurvedic liquid preparation blending Vasaka, Kantakari, Tulsi, and Pippali to pacify Kapha in the lungs and soothe throat irritation.',
    fullDesc: 'Shwas Veda Kashaya draws from classical Ayurvedic formulations for the Pranavaha Srotas (respiratory channels). Carefully boiled to concentrate the water-soluble actives of wild-crafted Vasaka leaves and warming spices.',
    keyBenefits: [
      'Vasaka helps liquefy stubborn mucus and supports clear bronchial pathways',
      'Holy Tulsi and Pippali promote natural cellular immunity against seasonal triggers',
      'Gentle soothing effect on dry, irritable throat passages'
    ],
    ingredients: [
      { name: 'Vasaka Leaf', botanicalName: 'Adhatoda vasica', role: 'Premier Ayurvedic herb for respiratory comfort and expectoration' },
      { name: 'Kantakari Whole Plant', botanicalName: 'Solanum virginianum', role: 'Pacifies Vata-Kapha in the chest' },
      { name: 'Tulsi Leaves', botanicalName: 'Ocimum sanctum', role: 'Holy Basil providing adaptogenic respiratory protection' },
      { name: 'Pippali Fruit', botanicalName: 'Piper longum', role: 'Bio-enhancer that warms the lung channels' }
    ],
    dosageGuideline: '10 to 15 ml diluted with an equal amount of lukewarm water, twice daily after meals, or as directed by a B.A.M.S. physician.',
    storage: 'Store in a cool dry area. Keep bottle tightly closed. Shake well before use.',
    precautions: ['If respiratory distress or high fever persists, seek prompt clinical evaluation. Avoid cold foods while using.'],
    faqs: [
      {
        question: 'Does this cause drowsiness?',
        answer: 'No. Unlike chemical cough syrups, Shwas Veda Kashaya contains only botanical decoctions and contains no antihistamines or sedating agents.'
      }
    ],
    featured: false,
    bestseller: false,
    accentColor: '#5C6E5A',
    illustrationType: 'decoction-flask'
  },
  {
    id: 'kv-prod-005',
    slug: 'paachan-veda-churna',
    name: 'Paachan Veda Digestive Churna',
    sanskritName: 'पाचन वेद चूर्ण',
    category: 'Granules',
    categorySlug: 'granules',
    subtitle: 'Classic carminative herbal powder for smooth digestion and relief from heaviness',
    price: 329,
    mrp: 380,
    inStock: true,
    stockCount: 65,
    packSize: '100g Sealed Tin',
    form: 'Churna',
    shortDesc: 'A fragrant blend of classical Triphala, roasted Ajwain, Saunf, Jeera, and Hing to kindle Jatharagni and ease post-meal bloating.',
    fullDesc: 'Formulated to restore equilibrium in the Anna-vaha Srotas (gastrointestinal tract). Paachan Veda gently facilitates digestive secretions and prevents the accumulation of undigested toxic residue (Ama).',
    keyBenefits: [
      'Ignites healthy digestive fire without aggravating internal Pitta heat',
      'Relieves post-meal abdominal fullness, belching, and sluggishness',
      'Made from finely micro-pulverized whole herbs with zero synthetic flow agents'
    ],
    ingredients: [
      { name: 'Triphala (Amla, Haritaki, Bibhitaki)', botanicalName: 'Emblica officinalis, Terminalia chebula, Terminalia bellirica', role: 'Revered trio for bowel tone and gentle detox' },
      { name: 'Ajwain Seeds', botanicalName: 'Trachyspermum ammi', role: 'Dispels gas and relieves digestive spasms' },
      { name: 'Shuddha Hing', botanicalName: 'Ferula foetida', role: 'Purified asafoetida for gut comfort' },
      { name: 'Saindhava Lavana', botanicalName: 'Rock Salt', role: 'Enhances natural enzyme secretion' }
    ],
    dosageGuideline: '3 to 5 grams (approx. half to one teaspoon) with warm water after dinner, or as recommended by an Ayurvedic physician.',
    storage: 'Keep in an airtight container in a dry place. Protect from ambient humidity.',
    precautions: ['Persons with severe hypertension or sodium-restricted diets should consult their doctor before regular use due to mineral rock salt.'],
    faqs: [
      {
        question: 'Is it habit-forming?',
        answer: 'No, Paachan Veda is a botanical carminative that gently trains the natural digestive rhythm rather than forcing artificial bowel contractions.'
      }
    ],
    featured: false,
    bestseller: true,
    accentColor: '#87E64C',
    illustrationType: 'churna-jar'
  },
  {
    id: 'kv-prod-006',
    slug: 'urja-veda-rasayan',
    name: 'Urja Veda Vitality Rasayan',
    sanskritName: 'ऊर्जा वेद रसायन',
    category: 'Pure Herbs',
    categorySlug: 'pure-herbs',
    subtitle: 'Nourishing daily restorative with Shuddha Shilajit and organic Ashwagandha',
    price: 749,
    mrp: 850,
    inStock: true,
    stockCount: 30,
    packSize: '60 Veg Capsules',
    form: 'Capsule',
    shortDesc: 'A premier Ayurvedic adaptogenic blend designed to enhance stamina, mental resilience, and systemic Ojas against daily exhaustion.',
    fullDesc: 'Urja Veda brings together purified mineral pitch (Shilajit) and certified Ashwagandha root extract. It assists the body in adapting to emotional and environmental stressors while fostering deep cellular rejuvenation.',
    keyBenefits: [
      'Standardized Shuddha Shilajit rich in naturally occurring Fulvic acid and trace minerals',
      'Ashwagandha root supports healthy cortisol levels and restorative rest',
      'Amla and Gokshura provide tissue-level antioxidant defense'
    ],
    ingredients: [
      { name: 'Shuddha Shilajit', botanicalName: 'Purified Mineral Pitch', role: 'Traditional Rasayana for stamina and cellular bio-energy' },
      { name: 'Ashwagandha Root Extract', botanicalName: 'Withania somnifera', role: 'Calms the nervous system and bolsters physical endurance' },
      { name: 'Amalaki Fruit', botanicalName: 'Emblica officinalis', role: 'Natural botanical vitamin C source for immune resilience' }
    ],
    dosageGuideline: '1 capsule twice daily with warm milk or water, ideally in the morning and early evening.',
    storage: 'Store away from humidity and heat in a sealed bottle.',
    precautions: ['Consult a healthcare practitioner if you have chronic kidney disease or active gout.'],
    faqs: [
      {
        question: 'Is this suitable for both men and women?',
        answer: 'Yes, Urja Veda is a broad-spectrum Rasayan intended for adult vitality regardless of gender.'
      }
    ],
    featured: false,
    bestseller: true,
    accentColor: '#293B27',
    illustrationType: 'capsule-bottle'
  },
  {
    id: 'kv-prod-007',
    slug: 'kanti-snan-lepa',
    name: 'Kanti Snan & Ubtan Lepa',
    sanskritName: 'कान्ति स्नान एवं लेप',
    category: 'Pure Herbs',
    categorySlug: 'pure-herbs',
    subtitle: 'Classical herbal cleansing powder with pure sandalwood, saffron, and manjistha',
    price: 429,
    mrp: 499,
    inStock: true,
    stockCount: 42,
    packSize: '100g Powder Tin',
    form: 'Herbal Paste',
    shortDesc: 'Soap-free Ayurvedic cleansing ubtan that gently exfoliates, purifies clogged pores, and restores a naturally luminous complexion.',
    fullDesc: 'Inspired by ancient royal bathing rituals (Snana Vidhi), this luxurious powder combines cooling Chandan, blood-purifying Manjistha, and organic Kasturi Manjal to refine texture and soothe uneven pigmentation.',
    keyBenefits: [
      'Gently buffs away dead skin cells without stripping the skin’s natural lipid barrier',
      'Manjistha helps calm redness and supports an even, radiant skin tone',
      '100% pure botanical herbs; completely devoid of sulfates, artificial fragrance, or microplastics'
    ],
    ingredients: [
      { name: 'Rakta & Shweta Chandan', botanicalName: 'Santalum album & Pterocarpus santalinus', role: 'Soothes inflammation and cools Pitta skin heat' },
      { name: 'Manjistha Root', botanicalName: 'Rubia cordifolia', role: 'Classical Varnya herb for complexion refinement' },
      { name: 'Kasturi Haldi', botanicalName: 'Curcuma aromatica', role: 'Natural aromatic turmeric that brightens without staining' }
    ],
    dosageGuideline: 'Mix 1-2 spoons with rose water or raw milk to form a smooth paste. Apply over face and neck, leave for 10 minutes until half dry, then rinse with cool water. Use 2-3 times weekly.',
    storage: 'Keep in a cool, moisture-proof location. Use a dry spoon.',
    precautions: ['Perform a small patch test on inner forearm prior to first facial application. Avoid direct contact with eyes.'],
    faqs: [
      {
        question: 'Can this be used on acne-prone skin?',
        answer: 'Yes, the natural astringent and cooling herbs help soothe excess oiliness without clogging pores.'
      }
    ],
    featured: false,
    bestseller: false,
    accentColor: '#87E64C',
    illustrationType: 'herbal-paste'
  },
  {
    id: 'kv-prod-008',
    slug: 'medho-veda-guggulu',
    name: 'Medho Veda Guggulu',
    sanskritName: 'मेधो वेद गुग्गुलु',
    category: 'Guggulu',
    categorySlug: 'guggulu',
    subtitle: 'Herbal blend with Shuddha Guggulu and Vrikshamla for balanced lipid metabolism',
    price: 579,
    mrp: 650,
    inStock: true,
    stockCount: 33,
    packSize: '60 Tablets',
    form: 'Tablet',
    shortDesc: 'A traditional Ayurvedic composition focused on clearing sluggish Kapha and supporting healthy fat metabolism alongside active lifestyle habits.',
    fullDesc: 'Formulated with classical herbs known for their Lekhana (scraping) qualities in Ayurveda, Medho Veda helps normalize Medo-dhatu (adipose tissue) when combined with an appropriate dietary regimen and daily exercise.',
    keyBenefits: [
      'Shuddha Guggulu processed with Triphala to assist healthy cholesterol balance',
      'Vrikshamla (Garcinia) helps support satiety and normal lipid digestion',
      'Trikatu stimulates sluggish sluggish metabolic rate'
    ],
    ingredients: [
      { name: 'Shuddha Guggulu', botanicalName: 'Commiphora mukul', role: 'Supports cellular cleansing and metabolic fire' },
      { name: 'Vrikshamla', botanicalName: 'Garcinia cambogia', role: 'Assists natural satiety signaling' },
      { name: 'Vidanga Fruit', botanicalName: 'Embelia ribes', role: 'Aids in clearing intestinal impurities' }
    ],
    dosageGuideline: '1 to 2 tablets twice daily 30 minutes before meals with warm water, or as directed by a B.A.M.S. doctor.',
    storage: 'Store in a cool dry area away from direct sunlight.',
    precautions: ['Not intended for pregnant or lactating mothers. Best accompanied by 30 minutes of daily physical exercise.'],
    faqs: [
      {
        question: 'Will this cause rapid weight loss?',
        answer: 'No. Ayurveda supports gradual, sustainable balance through metabolic harmony, never artificial quick fixes.'
      }
    ],
    featured: false,
    bestseller: false,
    accentColor: '#374E34',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-009',
    slug: 'vrikka-veda-kwath',
    name: 'Vrikka Veda Herbal Kwath',
    sanskritName: 'वृक्क वेद क्वाथ',
    category: 'Pure Herbs',
    categorySlug: 'pure-herbs',
    subtitle: 'Nourishing herbal decoction for renal function and natural urinary balance',
    price: 529,
    mrp: 590,
    inStock: true,
    stockCount: 25,
    packSize: '200 ml Bottle',
    form: 'Decoction / Kwath',
    shortDesc: 'Infused with Punarnava, Gokshura, and Varun to support the kidneys’ natural filtration function and fluid balance.',
    fullDesc: 'In Ayurveda, the kidneys are connected to the Mutravaha Srotas (urinary channels). Vrikka Veda brings together authentic herbs with gentle diuretic and tonic properties to promote kidney vitality.',
    keyBenefits: [
      'Punarnava supports healthy fluid balance and normal swelling relief',
      'Gokshura comforts the urinary tract lining',
      'Varun bark helps maintain normal urinary flow'
    ],
    ingredients: [
      { name: 'Punarnava Herb', botanicalName: 'Boerhavia diffusa', role: 'Classical rejuvenator for renal tissue' },
      { name: 'Gokshura Fruit', botanicalName: 'Tribulus terrestris', role: 'Nourishes the urinary mucous membranes' },
      { name: 'Varun Bark', botanicalName: 'Crataeva nurvala', role: 'Aids smooth clearance through urinary pathways' }
    ],
    dosageGuideline: '10 to 15 ml with equal parts warm water twice daily before meals, or as advised by your physician.',
    storage: 'Store in a cool, dry place. Shake well before opening.',
    precautions: ['Individuals with serious kidney impairment or under dialysis must consult their nephrologist prior to using any botanical preparation.'],
    faqs: [
      {
        question: 'Should I drink extra water while taking this?',
        answer: 'Unless on medical fluid restrictions, staying comfortably hydrated with room-temperature water is recommended.'
      }
    ],
    featured: false,
    bestseller: false,
    accentColor: '#293B27',
    illustrationType: 'decoction-flask'
  },
  {
    id: 'kv-prod-010',
    slug: 'hrid-veda-vati',
    name: 'Hrid Veda Vati',
    sanskritName: 'हृद् वेद वटी',
    category: 'Bati',
    categorySlug: 'bati',
    subtitle: 'Gentle Ayurvedic botanical blend for cardiovascular harmony and balanced circulation',
    price: 599,
    mrp: 675,
    inStock: true,
    stockCount: 30,
    packSize: '60 Tablets',
    form: 'Tablet',
    shortDesc: 'A revered preparation featuring pure Arjuna bark, Sarpagandha, and Brahmi to nourish the heart muscle and ease emotional tension.',
    fullDesc: 'The heart (Hridaya) is regarded in Ayurveda as the seat of consciousness (Chetana) and Ojas. Hrid Veda combines time-tested herbs that tone cardiovascular tissues while soothing the mental stress that often accompanies blood pressure fluctuations.',
    keyBenefits: [
      'Rich in natural bioflavonoids from authentic Arjuna tree bark',
      'Assists healthy arterial elasticity and cardiac rhythm support',
      'Calms mental stress and promotes peaceful composure'
    ],
    ingredients: [
      { name: 'Arjuna Bark Extract', botanicalName: 'Terminalia arjuna', role: 'Premier Ayurvedic cardio-tonic for heart muscle strength' },
      { name: 'Brahmi Whole Plant', botanicalName: 'Bacopa monnieri', role: 'Relaxes vascular tension associated with stress' },
      { name: 'Pushkarmool Root', botanicalName: 'Inula racemosa', role: 'Supports comfortable chest breathing and arterial tone' }
    ],
    dosageGuideline: '1 tablet twice daily with water or warm milk after meals, or as prescribed by a B.A.M.S. physician.',
    storage: 'Keep container sealed and in a cool environment away from direct heat.',
    precautions: ['Never abruptly stop or alter prescribed blood pressure medication. Monitor blood pressure readings regularly under medical guidance.'],
    faqs: [
      {
        question: 'Can I take this alongside my existing heart medicine?',
        answer: 'You must consult your cardiologist or B.A.M.S. physician to ensure proper spacing between allopathic doses and herbal supplements.'
      }
    ],
    featured: false,
    bestseller: false,
    accentColor: '#5C6E5A',
    illustrationType: 'tablet-bottle'
  },
  {
    id: 'kv-prod-011',
    slug: 'stree-veda-rasayan',
    name: 'Stree Veda Tonic',
    sanskritName: 'स्त्री वेद रसायन',
    category: 'Pure Herbs',
    categorySlug: 'pure-herbs',
    subtitle: 'Nourishing herbal tonic with Shatavari and Ashoka for women’s hormonal equilibrium',
    price: 569,
    mrp: 630,
    inStock: true,
    stockCount: 36,
    packSize: '200 ml Bottle',
    form: 'Decoction / Kwath',
    shortDesc: 'Formulated to gently support cyclical balance, physical energy, and reproductive nourishment through classical herbs.',
    fullDesc: 'Stree Veda provides comprehensive botanical care through every cycle. Formulated around Shatavari—the "queen of herbs"—it helps maintain hormonal rhythm and provides vitality during demanding routines.',
    keyBenefits: [
      'Supports natural menstrual regularity and abdominal comfort',
      'Shatavari provides phyto-nutritive nourishment for emotional equilibrium',
      'Non-hormonal, 100% plant-based classical formulation'
    ],
    ingredients: [
      { name: 'Shatavari Root', botanicalName: 'Asparagus racemosus', role: 'Renowned female tonic for vitality and hormonal balance' },
      { name: 'Ashoka Bark', botanicalName: 'Saraca asoca', role: 'Classical herb for uterine comfort' },
      { name: 'Lodhra Bark', botanicalName: 'Symplocos racemosa', role: 'Balances Pitta-Kapha during cycles' }
    ],
    dosageGuideline: '10 to 15 ml with equal amount of water twice daily after meals.',
    storage: 'Store in a cool dry place. Shake gently before use.',
    precautions: ['Consult your gynecologist during pregnancy.'],
    faqs: [
      {
        question: 'Is this suitable for teenage girls?',
        answer: 'Yes, under the guidance of an Ayurvedic doctor or elder for cyclical support.'
      }
    ],
    featured: false,
    bestseller: false,
    accentColor: '#87E64C',
    illustrationType: 'decoction-flask'
  },
  {
    id: 'kv-prod-012',
    slug: 'vajra-veda-rasayan',
    name: 'Vajra Veda Rasayan',
    sanskritName: 'वज्र वेद रसायन',
    category: 'Pure Herbs',
    categorySlug: 'pure-herbs',
    subtitle: 'Classical Vajikarana blend with Kapikacchu and Gokshura for stamina and vigor',
    price: 799,
    mrp: 899,
    inStock: true,
    stockCount: 29,
    packSize: '60 Capsules',
    form: 'Capsule',
    shortDesc: 'A potent Ayurvedic formulation providing natural herbal adaptogens for physical strength, endurance, and male reproductive vitality.',
    fullDesc: 'Vajra Veda draws upon the ancient branch of Vajikarana in Charaka Samhita. It nourishes the Shukra Dhatu and strengthens resilience against physical and nervous fatigue.',
    keyBenefits: [
      'Kapikacchu supports natural dopamine and vitality pathways',
      'Gokshura supports male muscular tone and energy levels',
      'Clean vegetarian capsules without artificial additives'
    ],
    ingredients: [
      { name: 'Kapikacchu Seed Extract', botanicalName: 'Mucuna pruriens', role: 'Classical male reproductive tonifier' },
      { name: 'Safed Musli Root', botanicalName: 'Chlorophytum borivilianum', role: 'Enhances physical stamina and nourishment' },
      { name: 'Gokshura Fruit', botanicalName: 'Tribulus terrestris', role: 'Supports vitality and muscular endurance' }
    ],
    dosageGuideline: '1 capsule twice daily with warm milk or water, preferably an hour before sleep or after breakfast.',
    storage: 'Store in a cool, dry place. Keep out of reach of children.',
    precautions: ['For adult men only. Consult a doctor if you have uncontrolled hypertension.'],
    faqs: [
      {
        question: 'Does this contain steroids or synthetic stimulants?',
        answer: 'Absolutely not. All Kanti Veda formulations are 100% herbal extracts and minerals verified for pure Ayurvedic safety.'
      }
    ],
    featured: false,
    bestseller: false,
    accentColor: '#293B27',
    illustrationType: 'capsule-bottle'
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'understanding-ayurvedic-metabolic-balance-gudmar-jamun',
    title: 'Understanding Ayurvedic Metabolic Balance: The Roles of Gudmar and Jamun Seed',
    category: 'Herbal Ingredient Education',
    readTime: '6 min read',
    publishedDate: 'October 24, 2026',
    author: 'Kantiveda Editorial Board',
    authorRole: 'Reviewed by Ayurvedic B.A.M.S. Advisors',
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
        body: 'Gymnema sylvestre, historically called "Gudmar" or "Madhunashini", is one of the most studied plants in Ayurvedic pharmacopeia. Classical Vaidyas observed that chewing Gudmar leaves temporarily suppresses the ability of taste buds to perceive sweet sensations. In systemic physiology, it is traditionally utilized to support pancreatic vital force and moderate sugar assimilation.'
      },
      {
        heading: 'Synergy with Jamun Seed and Karela',
        body: 'Ayurveda rarely relies on isolated single compounds; rather, it harnesses the synergy of polyherbal compounding (Samyoga). The seed of the Jamun tree (Syzygium cumini) possesses an astringent quality that pacifies Pitta and Kapha, while bitter melon (Momordica charantia) provides rich plant peptides. When carefully combined under expert guidance, these botanicals support a holistic daily wellness routine.'
      }
    ],
    relatedProducts: ['madhumeh-veda-tablet', 'paachan-veda-churna']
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
    excerpt: 'Practical ways to introduce classical daily rhythms and seasonal adjustments to support sustained energy, clear digestion, and peaceful sleep.',
    keyTakeaways: [
      'Dinacharya (daily routine) synchronizes your biological clock with the natural elements.',
      'Morning hydration with warm water stimulates peristalsis and flushes nocturnal impurities.',
      'Abhyanga (self-massage) with warm sesame oil calms Vata dosha and nourishes connective tissues.'
    ],
    sections: [
      {
        heading: 'Why Routine Matters in Ayurveda',
        body: 'Ayurveda teaches that our bodies are an indivisible reflection of nature. Just as the sun rises, peaks at midday, and descends into twilight, our internal physiological energies oscillate in rhythmic four-hour cycles governed by Vata, Pitta, and Kapha doshas. Cultivating a regular waking, eating, and resting schedule allows the body to conserve precious Ojas (vital vigor).'
      },
      {
        heading: 'Key Steps for a Calming Morning Ritual',
        body: 'Begin your day by rising slightly before or with sunrise. Drink a glass of warm water, preferably stored in a clean copper vessel overnight, to awaken the gastrointestinal channels. Cleanse the tongue gently with a copper scraper to inspect and clear Ama, followed by a warm oil massage before bathing.'
      }
    ],
    relatedProducts: ['sandhi-veda-taila', 'kanti-snan-lepa', 'urja-veda-rasayan']
  },
  {
    id: 'blog-3',
    slug: 'the-triphala-principle-digestive-harmony-and-ojas',
    title: 'The Triphala Principle: How Three Ancient Fruits Sustain Gut Health',
    category: 'Ayurvedic Traditions',
    readTime: '4 min read',
    publishedDate: 'September 28, 2026',
    author: 'Kantiveda Editorial Board',
    authorRole: 'Reviewed by Ayurvedic B.A.M.S. Advisors',
    excerpt: 'An in-depth look at Amalaki, Haritaki, and Bibhitaki—the cornerstone triad of classical Ayurvedic gastrointestinal wellness.',
    keyTakeaways: [
      'Triphala is unique because it balances all three doshas (Tridoshic).',
      'Unlike harsh synthetic laxatives, Triphala tones the smooth muscle of the colon.',
      'Rich in natural botanical polyphenols and gentle bio-cleansing properties.'
    ],
    sections: [
      {
        heading: 'The Sacred Trio of Myrobalans',
        body: 'Among thousands of formulations cataloged across the Charaka and Sushruta Samhitas, few occupy as revered a status as Triphala. Literally translating to "three fruits", it combines Amalaki (Emblica officinalis), Haritaki (Terminalia chebula), and Bibhitaki (Terminalia bellirica) in precise harmonic proportions.'
      },
      {
        heading: 'Gentle Toning vs. Harsh Cleansing',
        body: 'Where modern colon cleansers often strip delicate mucosal flora and cause habituation, Triphala functions as a gentle Rasayana. It nurtures the colon tissues, assists regularity, and supports the absorption of micro-nutrients essential for manufacturing healthy Ojas.'
      }
    ],
    relatedProducts: ['paachan-veda-churna', 'urja-veda-rasayan']
  }
];

export const GENERAL_FAQS: { category: string; items: ProductFaq[] }[] = [
  {
    category: 'About Kanti Veda',
    items: [
      {
        question: 'What is Kanti Veda?',
        answer: 'Kanti Veda (Kantiveda Ayurved) is an authentic Ayurvedic healthcare, herbal wellness, and natural personal care brand dedicated to bringing classical Ayurvedic remedies into modern households under our official tagline “Ayurved Ka Anmol Khazana”.'
      },
      {
        question: 'What is the vision of Kanti Veda?',
        answer: 'Our vision is “Taking Ayurveda to Every Home” by making authentic, doctor-guided, classical Ayurvedic remedies accessible, dependable, and understandable for families across India.'
      },
      {
        question: 'What makes Kanti Veda different?',
        answer: 'Kanti Veda bridges ancient Samhita wisdom and modern quality control. Our formulations are crafted under the guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors, using carefully verified botanicals without synthetic adulterants, and providing full educational transparency.'
      },
      {
        question: 'What is the philosophy behind Kanti Veda?',
        answer: 'We believe that Ayurveda is an invaluable treasure of lifestyle, balance, and healing intelligence. Rather than offering quick fixes, we honor the classical principles of Tridosha harmony (Vata, Pitta, Kapha) and polyherbal synergy (Samyoga) to nurture long-term vitality.'
      }
    ]
  },
  {
    category: 'Products and Ayurveda',
    items: [
      {
        question: 'What types of Ayurvedic products does Kanti Veda offer?',
        answer: 'We offer authentic classical dosage forms across 8 classical Samhita preparations: Granules (Kashaya & Kwath granules), Bhasma (purified calcinated preparations), Guggulu (detoxifying resins), Loh (purified iron formulations), Mandur (classical ferric preparations), Parpati (mercurial/mineral complexes), Pure Herbs (single-herb extracts like Ashwagandha and Giloy), and Bati (classical tablets).'
      },
      {
        question: 'How can I find a product suitable for my needs?',
        answer: 'You can explore our catalog by Category, Health Concern (Metabolic, Digestive, Vitality, Joint Care), or use our smart search bar. Each product features complete descriptions, key botanical benefits, and dosage guidelines. For specific ailments, we always recommend consulting a qualified Ayurvedic doctor (B.A.M.S.).'
      },
      {
        question: 'Where can I find product ingredients and usage information?',
        answer: 'Every product page provides full transparency: a complete ingredient list with classical and botanical Latin names, traditional roles, suggested dosage guidelines, storage requirements, and precautionary advice.'
      },
      {
        question: 'How should I store Ayurvedic products?',
        answer: 'Store all formulations in a cool, dry place away from direct sunlight, excessive heat, and moisture. Always keep the lid tightly secured after each use, and store out of reach of children.'
      },
      {
        question: 'Can I use Ayurvedic products along with other medicines?',
        answer: 'In many cases, herbal supplements can complement regular care; however, you must consult your primary physician or B.A.M.S. doctor before combining them. As a general safety rule, maintain an interval of 60 to 90 minutes between allopathic and Ayurvedic medications.'
      }
    ]
  },
  {
    category: 'Orders and Payments',
    items: [
      {
        question: 'How can I place an order?',
        answer: 'All orders are placed exclusively via WhatsApp. Browse our catalog, select your desired formulations, and click "Order on WhatsApp" (or "Order via WhatsApp" from your Shopping Bag). This opens WhatsApp (+91 98965656400) with a pre-filled order breakdown, where our team will confirm your order details and delivery address.'
      },
      {
        question: 'How can I check my order status?',
        answer: 'Our customer support team provides real-time updates directly on WhatsApp (+91 98965656400) once your order is confirmed and dispatched with a courier tracking AWB number.'
      },
      {
        question: 'What payment methods are available? Is Cash on Delivery (COD) supported?',
        answer: 'No Cash on Delivery (No COD) is accepted. Orders are placed directly via WhatsApp (+91 98965656400), where customers confirm verified payment arrangements directly with the Kanti Veda team prior to dispatch.'
      },
      {
        question: 'Can I modify or cancel my order after placing it?',
        answer: 'Yes. You can request order cancellation or modification before the order has been dispatched from our facility. Please reach out promptly to our customer care team via phone (+91 98965656400) or WhatsApp with your Order ID.'
      }
    ]
  },
  {
    category: 'Shipping and Delivery',
    items: [
      {
        question: 'Do you offer delivery across India?',
        answer: 'Yes, Kanti Veda delivers across India to all serviceable postal pincodes covered by standard courier and postal delivery networks.'
      },
      {
        question: 'How long does delivery take?',
        answer: 'Orders are typically packed and dispatched within 24 to 48 business hours. Delivery usually takes 3 to 7 business days depending on your destination city, state, and regional transit conditions.'
      },
      {
        question: 'How can I track my order?',
        answer: 'You can check your order tracking details directly in your "My Account" dashboard under "Recent Orders", or message our Customer Care on WhatsApp with your Order ID for real-time dispatch status.'
      },
      {
        question: 'What should I do if my order is delayed?',
        answer: 'If your shipment is delayed beyond the estimated delivery window, please contact our Customer Care team at +91 98965656400 or via WhatsApp. Our team will coordinate directly with the courier logistics partner to expedite delivery.'
      }
    ]
  },
  {
    category: 'Returns and Customer Support',
    items: [
      {
        question: 'What is your return and refund policy?',
        answer: 'Because our formulations are Ayurvedic healthcare and personal care products, we accept return requests within 7 days of verified delivery for items that arrive damaged, defective, or incorrect in their original, untampered, and sealed packaging.'
      },
      {
        question: 'What should I do if I receive a damaged product?',
        answer: 'If your package arrives damaged or tampered with, please take clear photographs or a short video of the package and item, and send them to kantiveda02@gmail.com or WhatsApp (+91 98965656400) along with your Order ID. We will promptly process a replacement or refund.'
      },
      {
        question: 'How can I contact the Kanti Veda team?',
        answer: 'You can reach our dedicated customer care team via Phone at +91 98965656400, WhatsApp at +91 98965656400, Email at kantiveda02@gmail.com, or through our website’s Contact Us form. We are available Monday to Saturday, 9:00 AM to 6:00 PM IST.'
      }
    ]
  }
];
