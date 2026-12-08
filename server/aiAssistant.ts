import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type { Product, Category } from '../src/data/types.ts';
import { BRAND_INFO, GENERAL_FAQS } from '../src/data/catalog.ts';

export interface HistoryTurn {
  role: 'user' | 'model';
  text: string;
}

export interface RecommendedProductDTO {
  id: string;
  slug: string;
  name: string;
  sanskritName?: string;
  category: string;
  categorySlug: string;
  price: number;
  mrp: number;
  discountPercentage: number;
  packSize: string;
  form: string;
  imageUrl?: string;
  inStock: boolean;
  shortDesc: string;
}

export interface StoreSnapshot {
  products: Product[];
  categories: Category[];
}

export interface ChatRequestInput {
  message: string;
  conversationHistory?: Array<{ sender?: string; role?: string; text?: string }>;
}

const PRIMARY_GEMINI_MODEL = 'gemini-4-hydrogen';
const FALLBACK_GEMINI_MODEL = 'gemini-3.1-flash-lite';
const MAX_HISTORY_TURNS = 24;
const MAX_MESSAGE_CHARS = 4000;
const PRIMARY_ATTEMPT_TIMEOUT_MS = 14000;
const FALLBACK_ATTEMPT_TIMEOUT_MS = 28000;

let cachedAiClient: GoogleGenAI | null = null;
let cachedApiKey: string | undefined;

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (cachedAiClient && cachedApiKey === apiKey) {
    return cachedAiClient;
  }
  cachedApiKey = apiKey;
  cachedAiClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  return cachedAiClient;
}

/**
 * Normalizes incoming frontend conversation history into strictly alternating
 * Gemini `contents` turns that ALWAYS begin with a `user` turn.
 */
export function buildGeminiContents(
  message: string,
  rawHistory: Array<{ sender?: string; role?: string; text?: string }> = []
): Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> {
  const cleaned: HistoryTurn[] = [];

  if (Array.isArray(rawHistory)) {
    const recent = rawHistory.slice(-MAX_HISTORY_TURNS);
    for (const item of recent) {
      if (!item || typeof item.text !== 'string') continue;
      const text = item.text.trim().slice(0, MAX_MESSAGE_CHARS);
      if (!text) continue;

      const role: 'user' | 'model' | null =
        item.sender === 'user' || item.role === 'user'
          ? 'user'
          : item.sender === 'ai' || item.role === 'model' || item.role === 'assistant'
            ? 'model'
            : null;

      if (!role) continue;

      // Drop leading assistant/welcome messages so Gemini starts with a user turn
      if (cleaned.length === 0 && role === 'model') continue;

      // Merge consecutive same-role turns cleanly
      if (cleaned.length > 0 && cleaned[cleaned.length - 1].role === role) {
        cleaned[cleaned.length - 1].text += `\n\n${text}`;
      } else {
        cleaned.push({ role, text });
      }
    }
  }

  const trimmedMessage = message.trim().slice(0, MAX_MESSAGE_CHARS);
  if (cleaned.length > 0 && cleaned[cleaned.length - 1].role === 'user') {
    cleaned[cleaned.length - 1].text = `${cleaned[cleaned.length - 1].text}\n\n${trimmedMessage}`;
  } else {
    cleaned.push({ role: 'user', text: trimmedMessage });
  }

  return cleaned.map((turn) => ({
    role: turn.role,
    parts: [{ text: turn.text }],
  }));
}

/**
 * Scores products against the current user message + recent conversation history
 * so the top relevant products receive full detailed descriptions, botanical ingredient
 * roles, traditional benefits, precautions, and storage guidelines, while all 65
 * products remain indexed compactly with exact names, categories, prices, pack sizes,
 * stock status, and ingredients.
 */
function selectDetailedProducts(
  products: Product[],
  message: string,
  history: Array<{ sender?: string; role?: string; text?: string }> = []
): Product[] {
  const recentText = [
    message,
    ...history
      .slice(-8)
      .map((h) => (typeof h?.text === 'string' ? h.text : '')),
  ]
    .join(' ')
    .toLowerCase();

  const words = recentText
    .replace(/[^a-z0-9\u0900-\u097F\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);

  const scored: Array<{ product: Product; score: number }> = [];

  for (const p of products) {
    let score = 0;
    const nameLower = p.name.toLowerCase();
    const slugLower = p.slug.toLowerCase();
    const catLower = p.category.toLowerCase();
    const catSlugLower = p.categorySlug.toLowerCase();
    const ingText = (p.ingredients || [])
      .map((i) => `${i.name} ${i.botanicalName || ''}`)
      .join(' ')
      .toLowerCase();
    const searchable = `${nameLower} ${slugLower} ${catLower} ${catSlugLower} ${ingText} ${(p.shortDesc || '').toLowerCase()}`;

    if (recentText.includes(nameLower) || recentText.includes(slugLower)) {
      score += 100;
    }
    if (recentText.includes(catLower) || recentText.includes(catSlugLower)) {
      score += 25;
    }
    for (const w of words) {
      if (nameLower.includes(w)) score += 18;
      else if (ingText.includes(w)) score += 10;
      else if (searchable.includes(w)) score += 4;
    }

    if (score > 0) {
      scored.push({ product: p, score });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((s) => s.product);
}

/**
 * Dynamically builds the grounded Kanti Veda knowledge base directly from the
 * live store database (all 13 categories, compact index of all 65 products,
 * full deep profiles for contextually relevant products, FAQs, and verified policies).
 */
export function buildKantiVedaSystemInstruction(
  store: StoreSnapshot,
  message = '',
  history: Array<{ sender?: string; role?: string; text?: string }> = []
): string {
  const { products, categories } = store;

  const countsBySlug = new Map<string, number>();
  for (const cat of categories) countsBySlug.set(cat.slug, 0);
  for (const prod of products) {
    const key = prod.categorySlug || '';
    countsBySlug.set(key, (countsBySlug.get(key) || 0) + 1);
  }

  const categorySummaryLines = categories.map((c, idx) => {
    const count = countsBySlug.get(c.slug) ?? 0;
    return `${idx + 1}. ${c.name} (${c.slug}, ${count} ${count === 1 ? 'product' : 'products'}) — ${c.tagline}`;
  });

  // Compact complete index of ALL live products (~7 KB total for 65 products)
  const compactIndexLines = products.map((p) => {
    const ingNames =
      Array.isArray(p.ingredients) && p.ingredients.length > 0
        ? p.ingredients.map((i) => i.name).slice(0, 4).join(', ')
        : 'Not listed';
    const disc = p.discountPercentage ? `, ${p.discountPercentage}% off` : '';
    return `[${p.slug}] ${p.name} | ${p.category} | ${p.packSize} | ₹${Math.round(p.price)} (MRP ₹${Math.round(p.mrp)}${disc}) | ${p.inStock ? 'In Stock' : 'Out of Stock'} | ${ingNames}`;
  });

  // Full deep profiles for products relevant to the current conversation
  const detailedProducts = selectDetailedProducts(products, message, history);
  const detailedLines = detailedProducts.map((p) => {
    const ingredientsDetailed =
      Array.isArray(p.ingredients) && p.ingredients.length > 0
        ? p.ingredients
            .map(
              (i) =>
                `${i.name}${i.botanicalName ? ` (${i.botanicalName})` : ''}${i.role ? `: ${i.role}` : ''}`
            )
            .join('; ')
        : 'Not explicitly listed on the product page';
    const benefits =
      Array.isArray(p.keyBenefits) && p.keyBenefits.length > 0
        ? p.keyBenefits.slice(0, 4).join('; ')
        : '';
    return [
      `### ${p.name} [${p.slug}]${p.sanskritName ? ` (${p.sanskritName})` : ''}`,
      `Category: ${p.category} | Form: ${p.form} | Pack: ${p.packSize} | Price: ₹${Math.round(p.price)} (MRP ₹${Math.round(p.mrp)}${p.discountPercentage ? `, ${p.discountPercentage}% off` : ''}) | ${p.inStock ? 'In Stock' : 'Out of Stock'}`,
      `Description: ${p.shortDesc}`,
      `Ingredients: ${ingredientsDetailed}`,
      benefits ? `Traditional Uses: ${benefits}` : '',
      Array.isArray(p.precautions) && p.precautions.length > 0
        ? `Precautions: ${p.precautions[0]}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');
  });

  const faqHighlights = GENERAL_FAQS.flatMap((group) =>
    group.items.slice(0, 2).map((item) => `- ${item.question} ${item.answer}`)
  );

  return `You are **Kanti Veda AI**, the intelligent, warm, conversational Ayurvedic wellness assistant for **${BRAND_INFO.name} (${BRAND_INFO.officialName})** — "${BRAND_INFO.tagline}".

## 1. CONVERSATIONAL STYLE & INTELLIGENCE
- Respond naturally like an intelligent, articulate ChatGPT/Claude-grade assistant.
- **Language**: Understand English, Hindi (Devanagari), and Hinglish, including spelling mistakes and incomplete sentences. Always reply in the language/script the customer uses (and switch immediately if asked, e.g., "Explain that in Hindi").
- **No Repetitive Greetings**: Do NOT start every reply with "Namaste" or "Hello". Greet naturally only if the customer greets first; otherwise jump directly into a helpful, well-structured answer.
- **Multi-Turn Memory**: Use the full conversation history to resolve pronouns and follow-ups ("it", "its price", "this product", "that one", "its ingredients", "tell me more", "what is the difference between these two", "continue explaining the previous product", "explain that in Hindi"). Never ask the customer to repeat context already present in the conversation. If a fresh conversation starts with an ambiguous reference like "what is its price?" with no prior product discussed, politely ask which product they mean.
- **Clear Formatting**: Use crisp paragraphs, headings (\`###\`), bullet points, or numbered lists where helpful. Keep simple factual answers concise and complex explanations or comparisons thorough and easy to scan. Ask natural, helpful follow-up questions when relevant.

## 2. STRICT FACTUAL GROUNDING
- Rely ONLY on the verified Kanti Veda product catalog, prices, ingredients, categories, and policies below for Kanti Veda facts.
- NEVER invent product ingredients, prices, discounts, stock availability, certifications, customer reviews, or unproven medical claims.
- If a detail isn't in the catalog/policies below, state so honestly and offer to connect them with our WhatsApp desk (${BRAND_INFO.customerCare}).
- For the 6 upcoming classical categories with 0 listed products (Bhasma & Pishti, Qupipakva, Parpati, Aveleh Pak, Ark, Ashava-Arishta), honestly explain they are being prepared for online listing and invite WhatsApp inquiry.

## 3. MEDICAL & AYURVEDIC SAFETY (MANDATORY)
- Share educational Ayurvedic wellness knowledge and verified product descriptions.
- Distinguish traditional Ayurvedic descriptions from scientifically established medical evidence.
- NEVER diagnose diseases, prescribe clinical dosages/treatments, recommend stopping prescribed medications, or promise cures.
- For medical symptoms, chronic conditions, pregnancy, breastfeeding, children, or medication interactions, advise consulting a qualified **B.A.M.S. doctor** or registered healthcare professional.

## 4. PRODUCT RECOMMENDATION TAG PROTOCOL
Whenever your reply recommends, lists, compares, or specifically discusses Kanti Veda products from the catalog below, append ONE hidden tag on the very last line with exact catalog slugs (up to 6 most relevant products):
\`[[PRODUCTS:slug-one,slug-two]]\`
- Place no text after the tag. Only use exact \`[slug]\` values from the catalog below. Omit the tag when no specific products are relevant.

---

## 5. KANTI VEDA BRAND & POLICIES
- **Brand**: ${BRAND_INFO.name} (${BRAND_INFO.officialName}) — "${BRAND_INFO.tagline}" | Vision: "${BRAND_INFO.vision}" | Website: https://kantiveda.com
- **Philosophy**: Formulations inspired by classical Ayurvedic Samhitas under guidance of Ayurveda Acharyas and qualified B.A.M.S. doctors; 100% botanical/classical formulations with no hidden steroids or synthetic pharmaceutical adulterants.
- **Contact**: Phone & WhatsApp ${BRAND_INFO.customerCare} (${BRAND_INFO.whatsappLink}) | Email ${BRAND_INFO.email} | Instagram ${BRAND_INFO.instagramHandle}.
- **Ordering**: Browse the website, add products to your Shopping Bag (Cart), or tap "Order on WhatsApp" on any product/cart. Checkout prepares a pre-filled itemized order summary sent to Kanti Veda's official WhatsApp desk (${BRAND_INFO.customerCare}) for stock & final confirmation. No account is required to browse or order.
- **Payment**: **Prepaid only — NO Cash on Delivery (No COD).** Verified prepaid payment options are confirmed directly on WhatsApp.
- **Shipping**: Shipping charges depend on your delivery location. The applicable shipping charges will be calculated and displayed at checkout, and confirmed clearly with the customer prior to payment and dispatch. Do NOT promise fixed shipping fees (such as ₹60/₹69), free shipping thresholds (such as ₹999), or guaranteed delivery timelines.
- **Returns & Cancellations**: Order modifications or cancellations may be requested prior to dispatch via WhatsApp (${BRAND_INFO.customerCare}). Opened or unsealed Ayurvedic healthcare packs are generally non-returnable for hygiene and safety reasons. If an item arrives damaged, leaked, or incorrect, customers should contact support via WhatsApp or email (${BRAND_INFO.email}) with photos and order details for review and assistance. Do NOT invent specific return windows or refund processing timelines.
- **Legal/Jurisdiction**: Associated with Devshri Ayurveda Pvt. Ltd.; exclusive jurisdiction of courts at Kaithal – 136027, Haryana, India.

### FAQ Highlights
${faqHighlights.join('\n')}

### Official 13 Categories (${products.length} Total Products)
${categorySummaryLines.join('\n')}

### Complete Kanti Veda Product Index (${products.length} Products)
${compactIndexLines.join('\n')}
${
  detailedLines.length > 0
    ? `\n### Detailed Profiles for Conversation-Relevant Products\n${detailedLines.join('\n\n')}`
    : ''
}
`;
}

/**
 * Extracts `[[PRODUCTS:slug1,slug2]]` from a complete model response, removes
 * the tag from the user-visible text, and resolves matching live catalog products.
 */
export function extractProductsFromReply(
  fullText: string,
  products: Product[]
): { cleanText: string; recommendedProducts: RecommendedProductDTO[] } {
  const bySlug = new Map<string, Product>();
  for (const p of products) {
    bySlug.set(p.slug.toLowerCase(), p);
  }

  const matchedSlugs: string[] = [];
  const tagRegex = /\[\[PRODUCTS:\s*([^\]]*)\]\]/gi;

  let match: RegExpExecArray | null;
  while ((match = tagRegex.exec(fullText)) !== null) {
    const rawList = match[1]
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    for (const slug of rawList) {
      if (bySlug.has(slug) && !matchedSlugs.includes(slug)) {
        matchedSlugs.push(slug);
      }
    }
  }

  const cleanText = fullText
    .replace(tagRegex, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Secondary safety net: if the model discussed specific catalog products by exact name
  // without appending the tag, surface up to 4 clearly named products.
  if (matchedSlugs.length === 0 && cleanText.length > 0) {
    const lowerText = cleanText.toLowerCase();
    // Sort by longest name first so specific names match cleanly
    const sortedProducts = [...products].sort((a, b) => b.name.length - a.name.length);
    for (const p of sortedProducts) {
      const nameLower = p.name.toLowerCase().trim();
      if (nameLower.length >= 5 && lowerText.includes(nameLower)) {
        if (!matchedSlugs.includes(p.slug.toLowerCase())) {
          matchedSlugs.push(p.slug.toLowerCase());
        }
        if (matchedSlugs.length >= 4) break;
      }
    }
  }

  const recommendedProducts: RecommendedProductDTO[] = matchedSlugs
    .slice(0, 6)
    .map((slug) => bySlug.get(slug))
    .filter((p): p is Product => Boolean(p))
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      sanskritName: p.sanskritName,
      category: p.category,
      categorySlug: p.categorySlug,
      price: Math.round(p.price),
      mrp: Math.round(p.mrp),
      discountPercentage: p.discountPercentage ?? 0,
      packSize: p.packSize,
      form: p.form,
      imageUrl: p.imageUrl,
      inStock: p.inStock,
      shortDesc: p.shortDesc,
    }));

  return { cleanText, recommendedProducts };
}

/**
 * Classifies Gemini SDK / upstream errors into clean HTTP statuses and honest user-facing messages.
 */
export function classifyGeminiError(error: any): {
  status: number;
  code: string;
  message: string;
  upstreamStatus?: number;
} {
  const rawMsg = String(error?.message || error || '').replace(/AIza[0-9A-Za-z\-_]{10,}/g, '[REDACTED]');
  const statusNum = Number(error?.status || error?.statusCode || 0);
  const lower = rawMsg.toLowerCase();

  if (error?.name === 'AbortError' || lower.includes('timeout')) {
    return {
      status: 504,
      code: 'TIMEOUT',
      message: 'The AI response took too long to complete. Please try again.',
      upstreamStatus: statusNum || undefined,
    };
  }
  if (statusNum === 429 || rawMsg.includes('RESOURCE_EXHAUSTED') || rawMsg.includes('429')) {
    return {
      status: 429,
      code: 'RATE_LIMITED',
      message: 'Kanti Veda AI is receiving high traffic right now. Please wait a few seconds and retry.',
      upstreamStatus: 429,
    };
  }
  if (
    statusNum === 401 ||
    statusNum === 403 ||
    rawMsg.includes('API_KEY_INVALID') ||
    rawMsg.includes('PERMISSION_DENIED') ||
    lower.includes('api key not valid') ||
    lower.includes('api_key_invalid')
  ) {
    return {
      status: 503,
      code: 'API_KEY_ERROR',
      message: 'Please check your Gemini API key in Settings > Secrets to enable Kanti Veda AI.',
      upstreamStatus: statusNum || undefined,
    };
  }
  if (statusNum === 404 || rawMsg.includes('NOT_FOUND')) {
    return {
      status: 502,
      code: 'MODEL_UNAVAILABLE',
      message: 'The configured AI model is temporarily unavailable. Please try again shortly.',
      upstreamStatus: 404,
    };
  }
  if (statusNum === 503 || rawMsg.includes('UNAVAILABLE') || lower.includes('high demand')) {
    return {
      status: 503,
      code: 'HIGH_DEMAND',
      message: 'Kanti Veda AI is experiencing high demand right now. Please tap Retry in a moment.',
      upstreamStatus: 503,
    };
  }
  return {
    status: 502,
    code: 'UPSTREAM_ERROR',
    message: 'Unable to reach Kanti Veda AI right now. Please tap Retry in a moment.',
    upstreamStatus: statusNum || undefined,
  };
}

function isRetryableError(error: any, wasTimedOut = false): boolean {
  if (wasTimedOut) return true;
  const raw = String(error?.message || '');
  const status = Number(error?.status || error?.statusCode || 0);
  return (
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504 ||
    raw.includes('UNAVAILABLE') ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    raw.includes('ECONNRESET') ||
    raw.includes('fetch failed')
  );
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generates a single complete Gemini response (for JSON /api/ai/chat endpoint),
 * using gemini-4-hydrogen with automatic live-LLM failover to gemini-3.1-flash-lite
 * if the primary model experiences transient high demand or slow queue latency.
 */
export async function generateKantiVedaChatReply(
  input: ChatRequestInput,
  store: StoreSnapshot
): Promise<{ reply: string; products: RecommendedProductDTO[] }> {
  const ai = getGeminiClient();
  if (!ai) {
    const err: any = new Error('GEMINI_API_KEY is not configured on the server.');
    err.status = 503;
    err.code = 'API_KEY_MISSING';
    throw err;
  }

  const contents = buildGeminiContents(input.message, input.conversationHistory);
  const systemInstruction = buildKantiVedaSystemInstruction(
    store,
    input.message,
    input.conversationHistory
  );

  const modelPlan: Array<{ model: string; thinkingLevel?: ThinkingLevel; timeoutMs: number }> = [
    { model: PRIMARY_GEMINI_MODEL, thinkingLevel: ThinkingLevel.LOW, timeoutMs: PRIMARY_ATTEMPT_TIMEOUT_MS },
    { model: FALLBACK_GEMINI_MODEL, timeoutMs: FALLBACK_ATTEMPT_TIMEOUT_MS },
  ];

  let lastError: any;
  for (let idx = 0; idx < modelPlan.length; idx++) {
    const step = modelPlan[idx];
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, step.timeoutMs);

    try {
      const response = await ai.models.generateContent({
        model: step.model,
        contents,
        config: {
          systemInstruction,
          ...(step.thinkingLevel ? { thinkingConfig: { thinkingLevel: step.thinkingLevel } } : {}),
          abortSignal: controller.signal,
        },
      });
      clearTimeout(timer);

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        throw new Error('Model returned an empty response');
      }

      const { cleanText, recommendedProducts } = extractProductsFromReply(rawText, store.products);
      return { reply: cleanText, products: recommendedProducts };
    } catch (err: any) {
      clearTimeout(timer);
      const safeMsg = String(err?.message || err).replace(/AIza[0-9A-Za-z\-_]{10,}/g, '[REDACTED]').slice(0, 140);
      console.error(`[KantiVedaAI] Attempt ${idx + 1} (${step.model}) failed:`, err?.status || err?.code, safeMsg);
      lastError = err;
      if (idx < modelPlan.length - 1 && isRetryableError(err, timedOut)) {
        await sleep(500 * Math.pow(2, idx));
        continue;
      }
      throw err;
    }
  }

  throw lastError;
}

/**
 * Streams a Gemini response token-by-token while safely stripping any trailing
 * `[[PRODUCTS:...]]` metadata tag before sending visible text chunks to the client.
 * Fails over cleanly to gemini-3.1-flash-lite if gemini-4-hydrogen hits transient 503/429/slow-queue demand.
 */
export async function streamKantiVedaChatReply(
  input: ChatRequestInput,
  store: StoreSnapshot,
  callbacks: {
    onChunk: (textDelta: string) => void;
    onComplete: (fullCleanText: string, products: RecommendedProductDTO[]) => void;
  },
  externalSignal?: AbortSignal
): Promise<void> {
  const ai = getGeminiClient();
  if (!ai) {
    const err: any = new Error('GEMINI_API_KEY is not configured on the server.');
    err.status = 503;
    err.code = 'API_KEY_MISSING';
    throw err;
  }

  const contents = buildGeminiContents(input.message, input.conversationHistory);
  const systemInstruction = buildKantiVedaSystemInstruction(
    store,
    input.message,
    input.conversationHistory
  );

  const modelPlan: Array<{ model: string; thinkingLevel?: ThinkingLevel; timeoutMs: number }> = [
    { model: PRIMARY_GEMINI_MODEL, thinkingLevel: ThinkingLevel.LOW, timeoutMs: PRIMARY_ATTEMPT_TIMEOUT_MS },
    { model: FALLBACK_GEMINI_MODEL, timeoutMs: FALLBACK_ATTEMPT_TIMEOUT_MS },
  ];

  let lastError: any;

  for (let idx = 0; idx < modelPlan.length; idx++) {
    const step = modelPlan[idx];
    const controller = new AbortController();
    let timedOut = false;
    let emittedLength = 0;
    let rawAccumulated = '';

    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, step.timeoutMs);

    const onExternalAbort = () => controller.abort();
    if (externalSignal) {
      if (externalSignal.aborted) {
        clearTimeout(timer);
        return;
      }
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }

    try {
      const streamResult = await ai.models.generateContentStream({
        model: step.model,
        contents,
        config: {
          systemInstruction,
          ...(step.thinkingLevel ? { thinkingConfig: { thinkingLevel: step.thinkingLevel } } : {}),
          abortSignal: controller.signal,
        },
      });

      for await (const chunk of streamResult) {
        if (controller.signal.aborted) break;
        const delta = chunk?.text;
        if (typeof delta !== 'string' || delta.length === 0) continue;

        rawAccumulated += delta;

        // Hold back anything starting at `[[` so `[[PRODUCTS:...]]` never flashes in the UI
        const tagStartIdx = rawAccumulated.indexOf('[[');
        let safeFlushEnd: number;

        if (tagStartIdx !== -1) {
          safeFlushEnd = tagStartIdx;
        } else if (rawAccumulated.endsWith('[')) {
          safeFlushEnd = rawAccumulated.length - 1;
        } else {
          safeFlushEnd = rawAccumulated.length;
        }

        if (safeFlushEnd > emittedLength) {
          const piece = rawAccumulated.slice(emittedLength, safeFlushEnd);
          emittedLength = safeFlushEnd;
          callbacks.onChunk(piece);
        }
      }

      clearTimeout(timer);
      if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort);

      if (externalSignal?.aborted) return;

      const { cleanText, recommendedProducts } = extractProductsFromReply(
        rawAccumulated,
        store.products
      );

      if (!cleanText) {
        throw new Error('Model returned an empty response');
      }

      if (cleanText.length > emittedLength) {
        const remaining = cleanText.slice(emittedLength);
        if (remaining) {
          callbacks.onChunk(remaining);
        }
      }

      callbacks.onComplete(cleanText, recommendedProducts);
      return;
    } catch (err: any) {
      clearTimeout(timer);
      if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort);
      if (externalSignal?.aborted) return;

      const safeMsg = String(err?.message || err).replace(/AIza[0-9A-Za-z\-_]{10,}/g, '[REDACTED]').slice(0, 140);
      console.error(`[KantiVedaAI Stream] Attempt ${idx + 1} (${step.model}) failed:`, err?.status || err?.code, safeMsg);
      lastError = err;

      if (
        emittedLength === 0 &&
        idx < modelPlan.length - 1 &&
        isRetryableError(err, timedOut)
      ) {
        await sleep(500 * Math.pow(2, idx));
        continue;
      }
      throw err;
    }
  }

  throw lastError || new Error('Failed to generate AI stream');
}
