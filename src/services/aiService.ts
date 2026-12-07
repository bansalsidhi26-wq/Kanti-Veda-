export interface RecommendedProduct {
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

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  products?: RecommendedProduct[];
  isStreaming?: boolean;
  isError?: boolean;
  errorCode?: string;
}

export interface StreamCallbacks {
  onChunk: (delta: string) => void;
  onProducts?: (products: RecommendedProduct[]) => void;
  onDone: (finalText: string, products: RecommendedProduct[]) => void;
}

const SESSION_STORAGE_KEY = 'kanti_veda_ai_session_v2';
const CLIENT_TIMEOUT_MS = 48000;

export class AIChatError extends Error {
  code: string;
  status: number;

  constructor(message: string, code = 'UPSTREAM_ERROR', status = 500) {
    super(message);
    this.name = 'AIChatError';
    this.code = code;
    this.status = status;
  }
}

/**
 * Loads active session conversation messages from sessionStorage.
 */
export function loadSessionMessages(): ChatMessage[] {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (m: any) =>
          m &&
          typeof m.id === 'string' &&
          (m.sender === 'user' || m.sender === 'ai') &&
          typeof m.text === 'string' &&
          !m.isStreaming
      )
      .slice(-40);
  } catch {
    return [];
  }
}

/**
 * Persists active session conversation messages so context survives route changes.
 */
export function saveSessionMessages(messages: ChatMessage[]): void {
  try {
    const persistable = messages
      .filter((m) => !m.isStreaming && !m.isError)
      .slice(-40);
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(persistable));
  } catch {
    // Ignore quota or storage restriction errors
  }
}

export function clearSessionMessages(): void {
  try {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Formats conversation history cleanly for the backend Gemini proxy,
 * excluding transient error/streaming placeholders.
 */
function serializeHistory(history: ChatMessage[]) {
  return history
    .filter((m) => !m.isError && !m.isStreaming && m.text.trim().length > 0)
    .slice(-24)
    .map((m) => ({
      sender: m.sender,
      text: m.text,
    }));
}

/**
 * Streams a real LLM response from `/api/ai/chat/stream` via Server-Sent Events (SSE).
 * Never synthesizes fake or hardcoded responses on failure — propagates honest errors.
 */
export async function streamChatMessage(
  message: string,
  history: ChatMessage[],
  callbacks: StreamCallbacks,
  externalSignal?: AbortSignal
): Promise<void> {
  const controller = new AbortController();
  let timedOut = false;

  const timer = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, CLIENT_TIMEOUT_MS);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      window.clearTimeout(timer);
      throw new DOMException('Aborted', 'AbortError');
    }
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  try {
    const res = await fetch('/api/ai/chat/stream', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
      },
      body: JSON.stringify({
        message,
        conversationHistory: serializeHistory(history),
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      let errMessage = 'Unable to connect to Kanti Veda AI right now. Please try again.';
      let errCode = 'HTTP_ERROR';
      try {
        const errJson = await res.json();
        if (errJson?.error) errMessage = errJson.error;
        if (errJson?.code) errCode = errJson.code;
      } catch {}
      throw new AIChatError(errMessage, errCode, res.status);
    }

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('text/event-stream') || !res.body) {
      // Fallback to parsing standard JSON if proxy returned JSON
      const data = await res.json();
      if (!data?.reply) {
        throw new AIChatError(data?.error || 'Empty AI response received.', 'EMPTY_RESPONSE', 502);
      }
      const prods: RecommendedProduct[] = Array.isArray(data.products) ? data.products : [];
      callbacks.onChunk(data.reply);
      if (prods.length > 0) callbacks.onProducts?.(prods);
      callbacks.onDone(data.reply, prods);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let accumulatedText = '';
    let finalProducts: RecommendedProduct[] = [];
    let completed = false;

    const processEventBlock = (rawBlock: string) => {
      const lines = rawBlock.split(/\r?\n/);
      let eventType = 'message';
      const dataLines: string[] = [];

      for (const line of lines) {
        if (line.startsWith('event:')) {
          eventType = line.slice(6).trim();
        } else if (line.startsWith('data:')) {
          dataLines.push(line.slice(5).trim());
        }
      }

      if (dataLines.length === 0) return;
      const dataStr = dataLines.join('\n');
      let payload: any;
      try {
        payload = JSON.parse(dataStr);
      } catch {
        return;
      }

      if (eventType === 'chunk' && typeof payload?.delta === 'string') {
        accumulatedText += payload.delta;
        callbacks.onChunk(payload.delta);
      } else if (eventType === 'products' && Array.isArray(payload?.products)) {
        finalProducts = payload.products;
        callbacks.onProducts?.(finalProducts);
      } else if (eventType === 'done') {
        completed = true;
        const cleanReply = typeof payload?.reply === 'string' && payload.reply.trim()
          ? payload.reply
          : accumulatedText.trim();
        if (Array.isArray(payload?.products)) {
          finalProducts = payload.products;
        }
        callbacks.onDone(cleanReply, finalProducts);
      } else if (eventType === 'error') {
        throw new AIChatError(
          payload?.error || 'Kanti Veda AI encountered an error while responding.',
          payload?.code || 'STREAM_ERROR',
          payload?.status || 502
        );
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const parts = buffer.split(/\r?\n\r?\n/);
      buffer = parts.pop() || '';
      for (const block of parts) {
        if (block.trim()) {
          processEventBlock(block);
        }
      }
    }

    if (buffer.trim()) {
      processEventBlock(buffer);
    }

    if (!completed) {
      if (accumulatedText.trim()) {
        callbacks.onDone(accumulatedText.trim(), finalProducts);
      } else {
        throw new AIChatError(
          'The response stream ended unexpectedly. Please retry.',
          'INCOMPLETE_STREAM',
          502
        );
      }
    }
  } catch (err: any) {
    if (timedOut) {
      throw new AIChatError(
        'The request timed out before Kanti Veda AI finished responding. Please retry.',
        'TIMEOUT',
        504
      );
    }
    if (err?.name === 'AbortError') {
      throw err;
    }
    if (err instanceof AIChatError) {
      throw err;
    }
    throw new AIChatError(
      'Network error while connecting to Kanti Veda AI. Please check your connection and retry.',
      'NETWORK_ERROR',
      0
    );
  } finally {
    window.clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

/**
 * Non-streaming JSON request helper (calls `/api/ai/chat`).
 */
export async function sendChatMessage(
  message: string,
  history: ChatMessage[] = []
): Promise<{ reply: string; products: RecommendedProduct[] }> {
  const res = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      conversationHistory: serializeHistory(history),
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new AIChatError(
      data?.error || 'Unable to generate a response right now.',
      data?.code || 'HTTP_ERROR',
      res.status
    );
  }

  return {
    reply: data.reply || '',
    products: Array.isArray(data.products) ? data.products : [],
  };
}
