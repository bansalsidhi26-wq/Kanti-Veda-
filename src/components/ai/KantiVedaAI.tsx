import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useCart } from '../../context/CartContext';
import { useCatalog } from '../../context/CatalogContext';
import { BRAND_INFO } from '../../data/catalog';
import { buildSafeImageSrc } from '../../utils/productImage';
import { ChatMarkdown } from './ChatMarkdown';
import {
  streamChatMessage,
  loadSessionMessages,
  saveSessionMessages,
  clearSessionMessages,
  ChatMessage,
  RecommendedProduct,
} from '../../services/aiService';
import {
  Sparkles,
  X,
  Send,
  SquarePen,
  Trash2,
  ShieldAlert,
  Copy,
  Check,
  RefreshCw,
  ShoppingBag,
  ExternalLink,
  Maximize2,
  Minimize2,
  Square,
  AlertCircle,
  MessageCircle,
  Leaf,
} from 'lucide-react';

const STARTER_PROMPTS = [
  'Show me your Churna products',
  'Tell me about Ashwagandha Powder',
  'What are your shipping charges?',
  'Kanti Veda ke baare mein Hindi mein batayein',
];

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const KantiVedaAI: React.FC<{
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}> = ({ isOpen, onToggle, onClose }) => {
  const { navigate } = useNavigation();
  const { addToCart } = useCart();
  const { products: catalogProducts } = useCatalog();

  const [messages, setMessages] = useState<ChatMessage[]>(() => loadSessionMessages());
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isAwaitingFirstToken, setIsAwaitingFirstToken] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const shouldAutoScrollRef = useRef(true);

  // Persist completed messages in sessionStorage for multi-turn continuity across page navigation
  useEffect(() => {
    saveSessionMessages(messages);
  }, [messages]);

  // Focus textarea when chat opens
  useEffect(() => {
    if (isOpen) {
      const t = window.setTimeout(() => textareaRef.current?.focus(), 140);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  // Escape key closes chat
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // Abort active stream on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Auto-resize composer textarea cleanly
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [inputValue]);

  // Smooth auto-scroll to latest message when user hasn't manually scrolled far up
  const scrollToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
    if (!shouldAutoScrollRef.current) return;
    messagesEndRef.current?.scrollIntoView({ behavior });
  }, []);

  useEffect(() => {
    scrollToBottom(isStreaming ? 'auto' : 'smooth');
  }, [messages, isAwaitingFirstToken, isStreaming, scrollToBottom]);

  const handleScroll = () => {
    const el = messagesContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    shouldAutoScrollRef.current = distanceFromBottom < 120;
  };

  const handleStopGenerating = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
    setIsAwaitingFirstToken(false);
    setMessages((prev) =>
      prev.map((m) =>
        m.isStreaming
          ? {
              ...m,
              isStreaming: false,
              text: m.text.trim() ? m.text : 'Response stopped.',
            }
          : m
      )
    );
  };

  const runAssistantTurn = useCallback(
    async (userPrompt: string, historyBeforeTurn: ChatMessage[]) => {
      // Cancel any in-flight stream cleanly
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const aiMsgId = `ai-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const placeholderAiMsg: ChatMessage = {
        id: aiMsgId,
        sender: 'ai',
        text: '',
        timestamp: formatTime(),
        isStreaming: true,
      };

      shouldAutoScrollRef.current = true;
      setIsStreaming(true);
      setIsAwaitingFirstToken(true);
      setMessages((prev) => [...prev, placeholderAiMsg]);

      try {
        await streamChatMessage(
          userPrompt,
          historyBeforeTurn,
          {
            onChunk: (delta) => {
              setIsAwaitingFirstToken(false);
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === aiMsgId ? { ...m, text: m.text + delta, isStreaming: true } : m
                )
              );
            },
            onProducts: (products) => {
              setMessages((prev) =>
                prev.map((m) => (m.id === aiMsgId ? { ...m, products } : m))
              );
            },
            onDone: (finalText, products) => {
              setIsAwaitingFirstToken(false);
              setIsStreaming(false);
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === aiMsgId
                    ? {
                        ...m,
                        text: finalText || m.text,
                        products: products.length > 0 ? products : m.products,
                        isStreaming: false,
                        timestamp: formatTime(),
                      }
                    : m
                )
              );
            },
          },
          controller.signal
        );
      } catch (err: any) {
        if (err?.name === 'AbortError') {
          return;
        }
        const errorText =
          err?.message ||
          'Kanti Veda AI could not complete your request right now. Please try again.';
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiMsgId
              ? {
                  ...m,
                  text: errorText,
                  isStreaming: false,
                  isError: true,
                  errorCode: err?.code || 'REQUEST_FAILED',
                  timestamp: formatTime(),
                }
              : m
          )
        );
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }
        setIsStreaming(false);
        setIsAwaitingFirstToken(false);
      }
    },
    []
  );

  const handleSendMessage = async (customText?: string) => {
    const trimmed = (customText ?? inputValue).trim();
    if (!trimmed || isStreaming) return;

    const historySnapshot = [...messages];
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: formatTime(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    await runAssistantTurn(trimmed, historySnapshot);
  };

  const handleRegenerate = async (targetAiMsgId: string) => {
    if (isStreaming) return;
    const aiIdx = messages.findIndex((m) => m.id === targetAiMsgId);
    if (aiIdx <= 0) return;

    // Locate the preceding user message
    let userIdx = aiIdx - 1;
    while (userIdx >= 0 && messages[userIdx].sender !== 'user') {
      userIdx -= 1;
    }
    if (userIdx < 0) return;

    const userPrompt = messages[userIdx].text;
    const historyBeforeUser = messages.slice(0, userIdx);
    const trimmedConversation = messages.slice(0, userIdx + 1);

    setMessages(trimmedConversation);
    await runAssistantTurn(userPrompt, historyBeforeUser);
  };

  const handleNewChat = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
    setIsAwaitingFirstToken(false);
    setMessages([]);
    setInputValue('');
    clearSessionMessages();
    window.setTimeout(() => textareaRef.current?.focus(), 60);
  };

  const handleCopyMessage = async (msg: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.text);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === msg.id ? null : curr)), 2000);
    } catch {
      // Clipboard blocked in some iframe sandboxes
    }
  };

  const handleAddRecommendedToCart = (rec: RecommendedProduct) => {
    const fullProduct =
      catalogProducts.find((p) => p.id === rec.id || p.slug === rec.slug) || {
        id: rec.id,
        slug: rec.slug,
        name: rec.name,
        sanskritName: rec.sanskritName,
        category: rec.category,
        categorySlug: rec.categorySlug,
        subtitle: rec.shortDesc,
        mrp: rec.mrp,
        discountPercentage: rec.discountPercentage,
        price: rec.price,
        inStock: rec.inStock,
        stockCount: rec.inStock ? 20 : 0,
        packSize: rec.packSize,
        form: rec.form,
        imageUrl: rec.imageUrl,
        shortDesc: rec.shortDesc,
        fullDesc: rec.shortDesc,
        keyBenefits: [],
        ingredients: [],
        dosageGuideline: '',
        storage: '',
        precautions: [],
        faqs: [],
        accentColor: '#293B27',
        illustrationType: 'churna-jar' as const,
      };

    addToCart(fullProduct, 1, false);
    setAddedProductId(rec.id);
    window.setTimeout(() => setAddedProductId((curr) => (curr === rec.id ? null : curr)), 1800);
  };

  const handleComposerKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInternalNavigate = (path: string) => {
    navigate(path);
    onClose();
  };

  // Find index of the latest AI message so Regenerate appears cleanly on it
  const lastAiIndex = (() => {
    for (let idx = messages.length - 1; idx >= 0; idx--) {
      if (messages[idx].sender === 'ai') return idx;
    }
    return -1;
  })();

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          id="kanti-veda-ai-trigger"
          type="button"
          onClick={onToggle}
          aria-label="Open Kanti Veda AI Assistant"
          title="Chat with Kanti Veda AI"
          className="group relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-[#293B27] text-white hover:bg-[#374E34] border border-[#87E64C]/60 shadow-xl shadow-[#293B27]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-[#87E64C] text-[#1F1F1F] flex items-center justify-center font-bold shrink-0">
            <Sparkles className="w-4 h-4 fill-current" />
          </div>
          <div className="hidden sm:flex flex-col text-left pr-1">
            <span className="text-[11px] font-bold text-[#87E64C] tracking-wider uppercase leading-none">
              Kanti Veda AI
            </span>
            <span className="text-xs text-white/95 font-medium leading-tight mt-0.5">
              Ayurvedic Wellness Assistant
            </span>
          </div>
        </button>
      )}

      {/* Conversational AI Dialog */}
      {isOpen && (
        <div
          id="kanti-veda-ai-dialog"
          role="dialog"
          aria-modal="false"
          aria-label="Kanti Veda AI Ayurvedic Wellness Assistant"
          className={`fixed z-50 flex flex-col overflow-hidden bg-[#FAFDF7] dark:bg-[#141914] text-[#1F2D1E] dark:text-[#ECF3EB] border border-[#DCECC9] dark:border-[#2B3929] shadow-2xl transition-all duration-200
            inset-2 sm:inset-auto sm:bottom-5 sm:right-5 rounded-2xl sm:rounded-3xl
            ${
              isExpanded
                ? 'sm:w-[min(660px,calc(100vw-2.5rem))] sm:h-[min(780px,calc(100vh-3rem))]'
                : 'sm:w-[min(460px,calc(100vw-2.5rem))] sm:h-[min(660px,calc(100vh-3rem))]'
            }`}
        >
          {/* Header */}
          <header className="px-4 py-3 bg-[#293B27] text-white flex items-center justify-between gap-2 border-b border-[#374E34] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-2xl bg-[#87E64C] text-[#1F1F1F] flex items-center justify-center shrink-0 shadow-xs">
                <Sparkles className="w-4.5 h-4.5 fill-current" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-serif font-bold tracking-tight text-white flex items-center gap-1.5 truncate">
                  <span>Kanti Veda AI</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#87E64C] text-[#1F1F1F] font-sans font-extrabold uppercase tracking-wider shrink-0">
                    Ayurved
                  </span>
                </h2>
                <p className="text-[11px] text-[#C9DFC3] truncate">
                  Ayurvedic Wellness Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                id="kv-ai-new-chat-btn"
                type="button"
                onClick={handleNewChat}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#374E34] hover:bg-[#466343] text-white text-[11px] font-semibold transition-colors cursor-pointer"
                title="Start a new chat"
                aria-label="Start a new chat"
              >
                <SquarePen className="w-3.5 h-3.5 text-[#87E64C]" />
                <span className="hidden xs:inline sm:inline">New Chat</span>
              </button>

              {messages.length > 0 && (
                <button
                  id="kv-ai-clear-btn"
                  type="button"
                  onClick={handleNewChat}
                  className="p-1.5 text-white/75 hover:text-white rounded-lg hover:bg-[#374E34] transition-colors cursor-pointer"
                  title="Clear conversation"
                  aria-label="Clear conversation"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsExpanded((v) => !v)}
                className="hidden sm:flex p-1.5 text-white/75 hover:text-white rounded-lg hover:bg-[#374E34] transition-colors cursor-pointer"
                title={isExpanded ? 'Compact size' : 'Expand window'}
                aria-label={isExpanded ? 'Compact chat window' : 'Expand chat window'}
              >
                {isExpanded ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                id="kv-ai-close-btn"
                type="button"
                onClick={onClose}
                className="p-1.5 text-white/80 hover:text-white rounded-lg hover:bg-[#374E34] transition-colors cursor-pointer"
                title="Close chat"
                aria-label="Close Kanti Veda AI"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Persistent Medical Safety Disclaimer */}
          <div className="px-3.5 py-2 bg-[#F2FBE9] dark:bg-[#1A2419] border-b border-[#E2FAD3] dark:border-[#2A3728] flex items-center gap-2 text-[11px] text-[#3B5238] dark:text-[#B4C9B1] shrink-0">
            <ShieldAlert className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C] shrink-0" />
            <span className="leading-snug">
              Educational wellness guidance – Not a substitute for a B.A.M.S. doctor&apos;s diagnosis.
            </span>
          </div>

          {/* Messages Viewport */}
          <div
            ref={messagesContainerRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4"
          >
            {/* Empty / Fresh Conversation State */}
            {messages.length === 0 && (
              <div className="h-full flex flex-col justify-between py-2 space-y-6 animate-fade-in">
                <div className="space-y-3 pt-4 text-center max-w-sm mx-auto">
                  <div className="w-12 h-12 rounded-2xl bg-[#E2FAD3] dark:bg-[#21311F] border border-[#87E64C]/50 text-[#293B27] dark:text-[#87E64C] flex items-center justify-center mx-auto">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-serif font-bold text-[#293B27] dark:text-white">
                      Ask Kanti Veda AI anything
                    </h3>
                    <p className="text-xs text-[#4C604A] dark:text-[#A5B8A2] leading-relaxed">
                      Explore our 13 Ayurvedic categories and 65 authentic formulations, compare ingredients and prices, or ask about Ayurveda, shipping, and orders in English, Hindi, or Hinglish.
                    </p>
                  </div>
                </div>

                {/* Optional Starter Suggestions (Unobtrusive) */}
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5C6E5A] dark:text-[#8EA18B] px-1">
                    Try asking
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleSendMessage(prompt)}
                        className="text-left px-3 py-2.5 rounded-xl bg-white dark:bg-[#1C231B] border border-[#E2EBDC] dark:border-[#2C3A2A] hover:border-[#87E64C] dark:hover:border-[#87E64C]/70 text-xs text-[#293B27] dark:text-[#DCE8DA] hover:bg-[#F7FEF0] dark:hover:bg-[#222D21] transition-colors cursor-pointer leading-snug"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Conversation Messages */}
            {messages.map((msg, idx) => {
              const isUser = msg.sender === 'user';
              const isLatestAi = !isUser && idx === lastAiIndex;

              return (
                <div
                  key={msg.id}
                  data-chat-role={msg.sender}
                  className={`flex gap-2.5 animate-fade-in ${
                    isUser ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-xl bg-[#293B27] text-[#87E64C] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`min-w-0 ${
                      isUser ? 'max-w-[84%]' : 'max-w-[88%] flex-1'
                    }`}
                  >
                    {isUser ? (
                      <div className="rounded-2xl rounded-tr-sm px-3.5 py-2.5 bg-[#293B27] text-white text-[13px] leading-relaxed whitespace-pre-wrap break-words shadow-xs">
                        {msg.text}
                      </div>
                    ) : msg.isError ? (
                      <div className="rounded-2xl rounded-tl-sm p-3.5 bg-[#FFF7F5] dark:bg-[#2A1B1A] border border-[#F3C5BD] dark:border-[#5C312B] space-y-2.5 shadow-2xs">
                        <div className="flex items-start gap-2 text-xs text-[#8C2D19] dark:text-[#F6B4A8]">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <p className="leading-relaxed font-medium">{msg.text}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={() => handleRegenerate(msg.id)}
                            disabled={isStreaming}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-[11px] font-bold hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-40"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>Retry</span>
                          </button>
                          <a
                            href={BRAND_INFO.whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCEACC] dark:border-[#3A4D38] bg-white dark:bg-[#1C241B] text-[#293B27] dark:text-[#87E64C] text-[11px] font-semibold hover:bg-[#F7FEF0] transition-colors"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>WhatsApp Support</span>
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-2xl rounded-tl-sm px-3.5 py-3 bg-white dark:bg-[#1B221A] border border-[#E2EBDC] dark:border-[#2C3A2A] shadow-2xs space-y-3">
                        {/* Typing Indicator before first token */}
                        {msg.isStreaming && !msg.text ? (
                          <div
                            data-testid="ai-typing-indicator"
                            className="flex items-center gap-2 py-0.5 text-xs text-[#5C6E5A] dark:text-[#9BB098]"
                          >
                            <span className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#293B27] dark:bg-[#87E64C] animate-bounce" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#293B27] dark:bg-[#87E64C] animate-bounce [animation-delay:0.15s]" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#293B27] dark:bg-[#87E64C] animate-bounce [animation-delay:0.3s]" />
                            </span>
                            <span>Thinking...</span>
                          </div>
                        ) : (
                          <div className="break-words">
                            <ChatMarkdown
                              content={msg.text}
                              onNavigate={handleInternalNavigate}
                            />
                            {msg.isStreaming && (
                              <span
                                aria-hidden="true"
                                className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-[#293B27] dark:bg-[#87E64C] animate-pulse rounded-xs"
                              />
                            )}
                          </div>
                        )}

                        {/* Inline Recommended Kanti Veda Product Cards */}
                        {!msg.isStreaming && msg.products && msg.products.length > 0 && (
                          <div className="pt-2.5 border-t border-[#E8F2E0] dark:border-[#293627] space-y-2">
                            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5C6E5A] dark:text-[#9AB098] block">
                              Referenced Kanti Veda Products
                            </span>
                            <div className="space-y-2">
                              {msg.products.map((prod) => {
                                const imgSrc = prod.imageUrl
                                  ? buildSafeImageSrc(prod.imageUrl)
                                  : '';
                                const isAdded = addedProductId === prod.id;
                                return (
                                  <div
                                    key={prod.id}
                                    data-ai-product-card={prod.slug}
                                    className="p-2.5 rounded-xl bg-[#FAFDF7] dark:bg-[#151B14] border border-[#E2FAD3] dark:border-[#2C3B2A] flex items-center gap-2.5"
                                  >
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleInternalNavigate(`/products/${prod.slug}`)
                                      }
                                      className="w-14 h-14 rounded-lg bg-white dark:bg-[#1F271E] border border-[#E6F1DD] dark:border-[#2F3E2D] overflow-hidden shrink-0 flex items-center justify-center cursor-pointer"
                                      aria-label={`View ${prod.name}`}
                                    >
                                      {imgSrc ? (
                                        <img
                                          src={imgSrc}
                                          alt={prod.name}
                                          loading="lazy"
                                          className="w-full h-full object-contain p-1"
                                        />
                                      ) : (
                                        <Leaf className="w-5 h-5 text-[#293B27] dark:text-[#87E64C]" />
                                      )}
                                    </button>

                                    <div className="flex-1 min-w-0 space-y-1">
                                      <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                          <button
                                            type="button"
                                            onClick={() =>
                                              handleInternalNavigate(`/products/${prod.slug}`)
                                            }
                                            className="text-left text-xs font-serif font-bold text-[#293B27] dark:text-white hover:underline truncate block max-w-full cursor-pointer"
                                          >
                                            {prod.name}
                                          </button>
                                          <p className="text-[10px] text-[#5C6E5A] dark:text-[#9BB098] truncate">
                                            {prod.category} · {prod.packSize}
                                          </p>
                                        </div>
                                        <div className="text-right shrink-0">
                                          <span className="text-xs font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums">
                                            ₹{Math.round(prod.price)}
                                          </span>
                                          {prod.mrp > prod.price && (
                                            <span className="block text-[10px] text-[#7A8C78] line-through tabular-nums">
                                              ₹{Math.round(prod.mrp)}
                                            </span>
                                          )}
                                        </div>
                                      </div>

                                      <div className="flex items-center gap-1.5 pt-0.5">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handleInternalNavigate(`/products/${prod.slug}`)
                                          }
                                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#1F271E] border border-[#DCEACC] dark:border-[#344432] text-[#293B27] dark:text-[#D5E6D3] hover:border-[#293B27] dark:hover:border-[#87E64C] text-[10.5px] font-semibold transition-colors cursor-pointer"
                                        >
                                          <span>View Product</span>
                                          <ExternalLink className="w-2.5 h-2.5" />
                                        </button>
                                        <button
                                          type="button"
                                          disabled={!prod.inStock}
                                          onClick={() => handleAddRecommendedToCart(prod)}
                                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-bold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                                            isAdded
                                              ? 'bg-[#87E64C] text-[#1F1F1F]'
                                              : 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] hover:opacity-90'
                                          }`}
                                        >
                                          {isAdded ? (
                                            <>
                                              <Check className="w-3 h-3" />
                                              <span>Added</span>
                                            </>
                                          ) : (
                                            <>
                                              <ShoppingBag className="w-3 h-3" />
                                              <span>
                                                {prod.inStock ? 'Add to Cart' : 'Out of Stock'}
                                              </span>
                                            </>
                                          )}
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Message Actions Bar (Copy, Regenerate, Timestamp) */}
                        {!msg.isStreaming && msg.text && (
                          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#EFF7E9] dark:border-[#253024]">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleCopyMessage(msg)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10.5px] font-medium text-[#5C6E5A] dark:text-[#9BB098] hover:text-[#293B27] dark:hover:text-[#87E64C] hover:bg-[#F4FBE9] dark:hover:bg-[#232D22] transition-colors cursor-pointer"
                                title="Copy response"
                                aria-label="Copy response"
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="w-3 h-3 text-[#293B27] dark:text-[#87E64C]" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>

                              {isLatestAi && (
                                <button
                                  type="button"
                                  onClick={() => handleRegenerate(msg.id)}
                                  disabled={isStreaming}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10.5px] font-medium text-[#5C6E5A] dark:text-[#9BB098] hover:text-[#293B27] dark:hover:text-[#87E64C] hover:bg-[#F4FBE9] dark:hover:bg-[#232D22] transition-colors cursor-pointer disabled:opacity-40"
                                  title="Regenerate response"
                                  aria-label="Regenerate response"
                                >
                                  <RefreshCw className="w-3 h-3" />
                                  <span>Regenerate</span>
                                </button>
                              )}
                            </div>

                            <span className="text-[10px] text-[#7A8D78] dark:text-[#7D907B] tabular-nums">
                              {msg.timestamp}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {isUser && (
                      <span className="block text-right text-[10px] text-[#7A8D78] dark:text-[#7D907B] mt-1 pr-1 tabular-nums">
                        {msg.timestamp}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            <div ref={messagesEndRef} />
          </div>

          {/* Modern Composer Area */}
          <div className="p-3 bg-white dark:bg-[#181E17] border-t border-[#E2FAD3] dark:border-[#2B3929] shrink-0">
            <div className="flex items-end gap-2 rounded-2xl bg-[#F7FEF0] dark:bg-[#121712] border border-[#DCEACC] dark:border-[#2F3E2D] focus-within:border-[#293B27] dark:focus-within:border-[#87E64C] px-3 py-2 transition-colors">
              <textarea
                id="kv-ai-input"
                ref={textareaRef}
                rows={1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleComposerKeyDown}
                placeholder="Ask anything about Kanti Veda, herbs, prices, orders..."
                aria-label="Message Kanti Veda AI"
                className="flex-1 resize-none bg-transparent text-[13px] leading-relaxed text-[#1F2D1E] dark:text-[#ECF3EB] placeholder:text-[#667B64] dark:placeholder:text-[#849982] focus:outline-none max-h-32 py-1"
              />

              {isStreaming ? (
                <button
                  id="kv-ai-stop-btn"
                  type="button"
                  onClick={handleStopGenerating}
                  className="w-9 h-9 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-[#87E64C] dark:text-[#1F1F1F] hover:opacity-90 flex items-center justify-center shrink-0 transition-opacity cursor-pointer"
                  title="Stop generating"
                  aria-label="Stop generating response"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              ) : (
                <button
                  id="kv-ai-send-btn"
                  type="button"
                  onClick={() => handleSendMessage()}
                  disabled={!inputValue.trim()}
                  className="w-9 h-9 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-[#87E64C] dark:text-[#1F1F1F] hover:opacity-90 flex items-center justify-center shrink-0 transition-opacity disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  title="Send message (Enter)"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="mt-1.5 px-1 flex items-center justify-between text-[10px] text-[#6A7E68] dark:text-[#849782]">
              <span>Enter to send · Shift + Enter for new line</span>
              <span>English · हिंदी · Hinglish</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
