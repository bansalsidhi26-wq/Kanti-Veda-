import { PRODUCTS, CATEGORIES, GENERAL_FAQS, BRAND_INFO } from '../data/catalog';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestedLinks?: { label: string; path: string }[];
}

/**
 * Knowledge-grounded fallback response engine when server or external AI key is offline.
 * Adheres strictly to healthcare safety guidelines and verified Kanti Veda website facts.
 */
function generateLocalGroundedResponse(userQuery: string): { text: string; links?: { label: string; path: string }[] } {
  const query = userQuery.toLowerCase().trim();

  // 1. Greetings
  if (query.match(/^(hi|hello|hey|namaste|pranam|good morning|good evening)/i) && query.length < 25) {
    return {
      text: `Namaste! Welcome to Kanti Veda (“Ayurved Ka Anmol Khazana”). I am here to help you explore our classical Ayurvedic formulations, understand botanical ingredients, or assist with orders and delivery policies. What wellness domain can I assist you with today?`,
      links: [
        { label: 'Shop All Products', path: '/shop' },
        { label: 'Quality Standards', path: '/quality-control' },
      ],
    };
  }

  // 2. Diabetes / Metabolic Wellness / Sugar
  if (query.includes('diabetes') || query.includes('sugar') || query.includes('madhumeh') || query.includes('glucose') || query.includes('metabolic')) {
    return {
      text: `For metabolic and glycemic support, Kanti Veda offers **Madhumeh Veda** (₹424 for 60 Tab., 15% OFF MRP ₹499). It is formulated under Ayurvedic doctor guidance using traditional bitter (Tikta) botanicals including Gudmar (Gymnema sylvestre), Jamun seed, Karela, Methi, and Vijaysar.\n\n*Important Health Advisory:* Madhumeh Veda is a supportive Ayurvedic supplement and not a cure for diabetes. If you are taking allopathic anti-diabetic medication, please monitor blood glucose closely and consult your qualified B.A.M.S. doctor before altering any prescribed dosage.`,
      links: [
        { label: 'View Madhumeh Veda', path: '/products/madhumeh-veda' },
        { label: 'View Chandraprabha Bati No. 1', path: '/products/chandraprabha-bati-no-1' },
      ],
    };
  }

  // 3. Joint Pain / Arthritis / Mobility
  if (query.includes('joint') || query.includes('pain') || query.includes('knee') || query.includes('arthritis') || query.includes('ortho') || query.includes('stiffness')) {
    return {
      text: `For joint mobility and ease of movement, we offer **Dev Ortho Tablet** (₹339 for 60 Tab., 15% OFF MRP ₹399) — a classical Vata-pacifying formulation infused with Shallaki, Rasna, Hadjod, and Nirgundi to support flexibility and joint comfort.`,
      links: [
        { label: 'View Dev Ortho Tablet', path: '/products/dev-ortho-tablet' },
        { label: 'Browse Bati Formulations', path: '/categories/bati' },
      ],
    };
  }

  // 4. Digestion / Constipation / Acidity / Gas / Gut
  if (query.includes('digest') || query.includes('gas') || query.includes('constipat') || query.includes('bloat') || query.includes('dadim') || query.includes('triphala') || query.includes('acidity') || query.includes('shankh')) {
    return {
      text: `For digestive harmony and gastric comfort, we offer:\n• **Dadimashtak Churna** (₹111 / 50 gm) — Classical pomegranate-infused herbal powder for smooth digestion.\n• **Agnitundi Bati** (₹125 / 80 Tab.) — Rekindles sluggish digestive fire (Jatharagni).\n• **Shankh Bati** (₹211 / 80 Tab.) — Neutralizes excess stomach acidity and bloating.`,
      links: [
        { label: 'View Dadimashtak Churna', path: '/products/dadimashtak-churna' },
        { label: 'View Agnitundi Bati', path: '/products/agnitundi-bati' },
        { label: 'View Shankh Bati', path: '/products/shankh-bati' },
      ],
    };
  }

  // 5. Immunity / Energy / Stamina / Shilajit / Ashwagandha
  if (query.includes('vitality') || query.includes('energy') || query.includes('immunity') || query.includes('musli') || query.includes('kaunch') || query.includes('dhatu') || query.includes('stamina')) {
    return {
      text: `For daily vitality, stamina, and tissue nourishment, we offer:\n• **Dhatupaushtik Churna** (₹158 / 50 gm) — Classical 7-Dhatu restorative with Ashwagandha, Shatavari, and Safed Musli.\n• **Safed Musli Powder** (₹527 / 80 gm) — 100% pure root powder for endurance and physical vitality.\n• **Shuddh Kaunch Beej Powder** (₹143 / 80 gm) — Purified velvet bean powder for neuromuscular vigor.`,
      links: [
        { label: 'View Dhatupaushtik Churna', path: '/products/dhatupaushtik-churna' },
        { label: 'View Safed Musli Powder', path: '/products/safed-musli-powder' },
        { label: 'View Shuddh Kaunch Beej Powder', path: '/products/shuddh-kaunch-beej-powder' },
      ],
    };
  }

  // 6. Cough / Cold / Breathing / Respiratory
  if (query.includes('cough') || query.includes('cold') || query.includes('breath') || query.includes('lung') || query.includes('najla') || query.includes('respiratory') || query.includes('throat')) {
    return {
      text: `For respiratory comfort and seasonal defense, we offer:\n• **Najlantak Rasayana** (₹424 / 100 gm) — Classical herbo-mineral Rasayana for persistent seasonal rhinitis and respiratory immunity.\n• **Lavangadi Churna** (₹162 / 50 gm) — Aromatic clove and botanical powder for clear throat passages.\n• **Tribhuvan Mishran** (₹238 / 40 Tab.) — Classical warming formulation for seasonal balance.`,
      links: [
        { label: 'View Najlantak Rasayana', path: '/products/najlantak-rasayana' },
        { label: 'View Lavangadi Churna', path: '/products/lavangadi-churna' },
      ],
    };
  }

  // 7. Skin Care / Blood Purification
  if (query.includes('skin') || query.includes('face') || query.includes('glow') || query.includes('manjisth') || query.includes('neem') || query.includes('blood')) {
    return {
      text: `For blood purification and natural skin clarity, explore:\n• **Manjishthdai Churna** (₹111 / 50 gm) — Classical Manjistha and Sariva compound for clear, radiant skin.\n• **Nimbadi Churna** (₹111 / 50 gm) — Neem, Guduchi, and Triphala detoxifying churna.`,
      links: [
        { label: 'View Manjishthdai Churna', path: '/products/manjishthdai-churna' },
        { label: 'View Nimbadi Churna', path: '/products/nimbadi-churna' },
      ],
    };
  }

  // 8. Shipping / Delivery / Payment / COD
  if (query.includes('ship') || query.includes('deliver') || query.includes('charge') || query.includes('cost') || query.includes('cod') || query.includes('pay') || query.includes('free delivery')) {
    return {
      text: `Here are Kanti Veda's verified shipping and order terms:\n• **WhatsApp-Only Ordering:** Orders are placed exclusively through WhatsApp at +91 98965656400.\n• **No Cash on Delivery (No COD):** Cash on delivery is not accepted; payment details are confirmed directly with our team on WhatsApp.\n• **Free Shipping:** Orders of ₹999 or more qualify for Free Shipping.\n• For orders below ₹999, standard delivery charge is ₹60.`,
      links: [
        { label: 'Shipping Policy', path: '/shipping-policy' },
        { label: 'View Cart', path: '/cart' },
      ],
    };
  }

  // 9. Returns & Refunds
  if (query.includes('return') || query.includes('refund') || query.includes('replace') || query.includes('cancel')) {
    return {
      text: `Under Kanti Veda's policy, returns and replacements are accepted within **7 days of verified delivery** for products that arrive damaged, defective, or incorrect in their original untampered sealed packaging. Reach out to our care team with photos and your Order ID to initiate a prompt resolution.`,
      links: [
        { label: 'Return & Refund Policy', path: '/return-refund-policy' },
        { label: 'Contact Support', path: '/contact' },
      ],
    };
  }

  // 10. Contact / Phone / WhatsApp / Email
  if (query.includes('contact') || query.includes('phone') || query.includes('call') || query.includes('whatsapp') || query.includes('email') || query.includes('support') || query.includes('number')) {
    return {
      text: `You can reach the official Kanti Veda customer care team directly:\n• **Phone:** +91 98965656400 (tel:+9198965656400)\n• **WhatsApp:** +91 98965656400 (https://wa.me/9198965656400)\n• **Email:** kantiveda02@gmail.com\n• **Instagram:** @kanti_veda_official`,
      links: [
        { label: 'Contact Us Page', path: '/contact' },
        { label: 'FAQ', path: '/faq' },
      ],
    };
  }

  // 11. Quality / Lab / Doctors / Safety
  if (query.includes('quality') || query.includes('doctor') || query.includes('bams') || query.includes('pure') || query.includes('safe') || query.includes('steroid') || query.includes('side effect')) {
    return {
      text: `At Kanti Veda (“Kantiveda Ayurved”), our uncompromising quality promise ensures:\n• Formulations developed under the direct guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors.\n• 100% botanical and classical herbal extracts; absolutely no hidden steroids or pharmaceutical adulterants.\n• Rigid evaluation for botanical identity, moisture, and microbial safety.`,
      links: [
        { label: 'Our Quality Standards', path: '/quality-control' },
        { label: 'About Kanti Veda', path: '/about-us' },
      ],
    };
  }

  // 12. Generic product search fallback
  const matchingProduct = PRODUCTS.find((p) =>
    query.split(' ').some((word) => word.length > 3 && p.name.toLowerCase().includes(word))
  );

  if (matchingProduct) {
    return {
      text: `I found **${matchingProduct.name}** (${matchingProduct.packSize} · ₹${Math.round(matchingProduct.price)}).\n\n${matchingProduct.shortDesc}\n\nKey Ingredients: ${matchingProduct.ingredients.slice(0, 3).map((i) => i.name).join(', ')}.`,
      links: [
        { label: `View ${matchingProduct.name}`, path: `/products/${matchingProduct.slug}` },
        { label: 'Explore All Products', path: '/shop' },
      ],
    };
  }

  // Default helpful response
  return {
    text: `Namaste! Kanti Veda offers authentic Ayurvedic formulations guided by experienced Ayurveda Acharyas and B.A.M.S. doctors. You can ask me about:\n• Formulations for metabolic balance, joint care, digestion, or immunity.\n• Ordering exclusively via WhatsApp (+91 98965656400) and Free Shipping on orders of ₹999 or more (No COD).\n• Ingredients and traditional preparation methods.\n\nHow may I assist your Ayurvedic journey today?`,
    links: [
      { label: 'Browse Product Catalog', path: '/shop' },
      { label: 'Frequently Asked Questions', path: '/faq' },
      { label: 'Contact Customer Care', path: '/contact' },
    ],
  };
}

/**
 * Sends chat message to server /api/ai/chat proxy.
 * If server fails, falls back gracefully to grounded local engine.
 */
export async function sendChatMessage(
  message: string,
  history: ChatMessage[] = []
): Promise<{ reply: string; links?: { label: string; path: string }[] }> {
  try {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, conversationHistory: history }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.reply) {
        // Extract any product links mentioned in reply
        const links: { label: string; path: string }[] = [];
        if (data.reply.toLowerCase().includes('madhumeh')) {
          links.push({ label: 'Madhumeh Veda', path: '/products/madhumeh-veda' });
        }
        if (data.reply.toLowerCase().includes('dev ortho')) {
          links.push({ label: 'Dev Ortho Tablet', path: '/products/dev-ortho-tablet' });
        }
        if (data.reply.toLowerCase().includes('dadimashtak')) {
          links.push({ label: 'Dadimashtak Churna', path: '/products/dadimashtak-churna' });
        }
        if (data.reply.toLowerCase().includes('chandraprabha')) {
          links.push({ label: 'Chandraprabha Bati No. 1', path: '/products/chandraprabha-bati-no-1' });
        }
        return { reply: data.reply, links: links.length > 0 ? links : undefined };
      }
    }
  } catch (err) {
    // Network or server unreachable; proceed to grounded local engine
  }

  // Graceful, verified local Ayurvedic knowledge fallback
  const fallback = generateLocalGroundedResponse(message);
  return {
    reply: fallback.text,
    links: fallback.links,
  };
}
