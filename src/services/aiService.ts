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
      text: `For metabolic and glycemic support, Kanti Veda offers **Madhumeh Veda Tablet** (₹599 for 60 tablets). It is formulated under Ayurvedic doctor guidance using traditional bitter (Tikta) botanicals including Gudmar (Gymnema sylvestre), Jamun seed, Karela, Methi, and Vijaysar.\n\n*Important Health Advisory:* Madhumeh Veda is a supportive Ayurvedic supplement and not a cure for diabetes. If you are taking allopathic anti-diabetic medication, please monitor blood glucose closely and consult your qualified B.A.M.S. doctor before altering any prescribed dosage.`,
      links: [
        { label: 'View Madhumeh Veda Tablet', path: '/products/madhumeh-veda-tablet' },
        { label: 'Metabolic Care Category', path: '/categories/diabetes-metabolic' },
      ],
    };
  }

  // 3. Joint Pain / Arthritis / Mobility
  if (query.includes('joint') || query.includes('pain') || query.includes('knee') || query.includes('arthritis') || query.includes('sandhi') || query.includes('stiffness')) {
    return {
      text: `For joint mobility and ease of movement, we recommend our dual Ayurvedic regimen:\n• **Sandhi Veda Joint Care Taila** (₹489 / 100ml) — Medicated oil infused with Shallaki, Nirgundi, and Rasna in pure sesame oil for soothing external massage.\n• **Sandhi Veda Tablet** (₹549 / 60 tablets) — Internal bone nourishment with Shuddha Guggulu and Hadjod.\n\nBoth are classical Vata-pacifying formulations crafted to support flexibility and comfort.`,
      links: [
        { label: 'View Sandhi Veda Oil', path: '/products/sandhi-veda-taila' },
        { label: 'View Sandhi Veda Tablet', path: '/products/sandhi-veda-vati' },
        { label: 'Joint & Mobility Care', path: '/categories/joint-mobility' },
      ],
    };
  }

  // 4. Digestion / Constipation / Acidity / Gas / Gut
  if (query.includes('digest') || query.includes('gas') || query.includes('constipat') || query.includes('bloat') || query.includes('paachan') || query.includes('triphala') || query.includes('acidity')) {
    return {
      text: `For digestive harmony, we offer **Paachan Veda Digestive Churna** (₹329 for 100g). It combines classical Triphala (Amalaki, Haritaki, Bibhitaki) with roasted Ajwain, Saunf, and Shuddha Hing to gently kindle digestive fire (Jatharagni) without causing habituation or harsh cramping.`,
      links: [
        { label: 'View Paachan Veda Churna', path: '/products/paachan-veda-churna' },
        { label: 'Digestive Wellness', path: '/categories/digestive' },
      ],
    };
  }

  // 5. Immunity / Energy / Stamina / Shilajit / Ashwagandha
  if (query.includes('vitality') || query.includes('energy') || query.includes('immunity') || query.includes('shilajit') || query.includes('ashwagandha') || query.includes('urja') || query.includes('stamina')) {
    return {
      text: `For daily energy and immune resilience, we offer **Urja Veda Vitality Rasayan** (₹749 for 60 veg capsules). It blends standardized Shuddha Shilajit with organic Ashwagandha and Amalaki to support cellular rejuvenation (Rasayana) and physical stamina. For male reproductive vitality, we also offer **Vajra Veda Rasayan** (₹799).`,
      links: [
        { label: 'View Urja Veda Rasayan', path: '/products/urja-veda-rasayan' },
        { label: 'View Vajra Veda Rasayan', path: '/products/vajra-veda-rasayan' },
      ],
    };
  }

  // 6. Cough / Cold / Breathing / Respiratory
  if (query.includes('cough') || query.includes('cold') || query.includes('breath') || query.includes('lung') || query.includes('shwas') || query.includes('respiratory') || query.includes('asthma')) {
    return {
      text: `For airway soothing and bronchial ease, we offer **Shwas Veda Herbal Kashaya** (₹449 for 200ml). It features wild-crafted Vasaka, Holy Tulsi, Kantakari, and Pippali. It is 100% botanical and completely non-drowsy. If you have chronic asthma or breathing distress, please also consult your healthcare physician.`,
      links: [
        { label: 'View Shwas Veda Kashaya', path: '/products/shwas-veda-kashaya' },
        { label: 'Respiratory Category', path: '/categories/respiratory' },
      ],
    };
  }

  // 7. Skin Care / Ubtan
  if (query.includes('skin') || query.includes('face') || query.includes('glow') || query.includes('ubtan') || query.includes('lepa') || query.includes('kanti snan')) {
    return {
      text: `For natural skin radiance and gentle pore cleansing, explore **Kanti Snan & Ubtan Lepa** (₹429 for 100g). It is an authentic soap-free powder blending cooling Chandan (sandalwood), blood-purifying Manjistha, and organic turmeric to buff away dead cells without synthetic sulfates or artificial fragrances.`,
      links: [
        { label: 'View Kanti Snan & Lepa', path: '/products/kanti-snan-lepa' },
      ],
    };
  }

  // 8. Shipping / Delivery / Payment / COD
  if (query.includes('ship') || query.includes('deliver') || query.includes('charge') || query.includes('cost') || query.includes('cod') || query.includes('pay') || query.includes('free delivery')) {
    return {
      text: `Here are Kanti Veda's verified shipping and order terms:\n• **WhatsApp-Only Ordering:** Orders are placed exclusively through WhatsApp at +91 98965656400.\n• **No Cash on Delivery (No COD):** Cash on delivery is not accepted; payment details are confirmed directly with our team on WhatsApp.\n• **Free Shipping:** Orders with an eligible product subtotal greater than ₹1,000 qualify for Free Shipping.\n• For orders of ₹1,000 or less, shipping charges will be confirmed by our team on WhatsApp.`,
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
      text: `I found **${matchingProduct.name}** (${matchingProduct.packSize} · ₹${matchingProduct.price}).\n\n${matchingProduct.shortDesc}\n\nKey Ingredients: ${matchingProduct.ingredients.slice(0, 3).map((i) => i.name).join(', ')}.`,
      links: [
        { label: `View ${matchingProduct.name}`, path: `/products/${matchingProduct.slug}` },
        { label: 'Explore All Products', path: '/shop' },
      ],
    };
  }

  // Default helpful response
  return {
    text: `Namaste! Kanti Veda offers authentic Ayurvedic formulations guided by experienced Ayurveda Acharyas and B.A.M.S. doctors. You can ask me about:\n• Formulations for metabolic balance, joint care, digestion, or immunity.\n• Ordering exclusively via WhatsApp (+91 98965656400) and Free Shipping on orders above ₹1,000 (No COD).\n• Ingredients and traditional preparation methods.\n\nHow may I assist your Ayurvedic journey today?`,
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
        if (data.reply.includes('Madhumeh') || data.reply.includes('madhumeh')) {
          links.push({ label: 'Madhumeh Veda Tablet', path: '/products/madhumeh-veda-tablet' });
        }
        if (data.reply.includes('Sandhi') || data.reply.includes('sandhi')) {
          links.push({ label: 'Sandhi Veda Joint Oil', path: '/products/sandhi-veda-taila' });
        }
        if (data.reply.includes('Paachan') || data.reply.includes('paachan')) {
          links.push({ label: 'Paachan Veda Churna', path: '/products/paachan-veda-churna' });
        }
        if (data.reply.includes('Urja') || data.reply.includes('urja')) {
          links.push({ label: 'Urja Veda Rasayan', path: '/products/urja-veda-rasayan' });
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
