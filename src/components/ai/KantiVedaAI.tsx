import React, { useState, useRef, useEffect } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { sendChatMessage, ChatMessage } from '../../services/aiService';
import { BRAND_INFO } from '../../data/catalog';
import { 
  Sparkles, 
  X, 
  Send, 
  RotateCcw, 
  ChevronRight, 
  ShieldAlert, 
  Bot, 
  User, 
  ExternalLink,
  MessageCircle
} from 'lucide-react';

export const KantiVedaAI: React.FC<{ isOpen: boolean; onToggle: () => void; onClose: () => void }> = ({
  isOpen,
  onToggle,
  onClose,
}) => {
  const { navigate } = useNavigation();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: 'Namaste! Welcome to Kanti Veda. How can I help you explore Ayurvedic wellness today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedLinks: [
        { label: 'Metabolic & Diabetes Care', path: '/categories/diabetes-metabolic' },
        { label: 'Joint & Mobility Formulations', path: '/categories/joint-mobility' },
        { label: 'Shipping & Delivery Info', path: '/shipping-policy' },
      ],
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || inputValue.trim();
    if (!textToSend || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const result = await sendChatMessage(textToSend, messages);
      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: result.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedLinks: result.links,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      const fallbackMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: 'Namaste! I encountered a momentary connection issue. You may explore our verified Ayurvedic catalog directly in the Shop, or chat with our human care team on WhatsApp (+91 98965656400).',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedLinks: [
          { label: 'Explore Shop', path: '/shop' },
          { label: 'Contact Customer Support', path: '/contact' },
        ],
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'ai',
        text: 'Namaste! Conversation cleared. How may I assist your Ayurvedic journey today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedLinks: [
          { label: 'Shop All Formulations', path: '/shop' },
          { label: 'Quality Standards', path: '/quality-control' },
        ],
      },
    ]);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={onToggle}
          aria-label="Open Kanti Veda AI Assistant"
          title="Chat with Kanti Veda AI"
          className="group relative flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#293B27] text-white hover:bg-[#374E34] border border-[#87E64C]/50 shadow-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
        >
          <div className="w-8 h-8 rounded-full bg-[#87E64C] text-[#1F1F1F] flex items-center justify-center font-bold">
            <Sparkles className="w-4 h-4 fill-current" />
          </div>
          <div className="hidden sm:flex flex-col text-left pr-1">
            <span className="text-[11px] font-bold text-[#87E64C] tracking-wider uppercase leading-none">
              Kanti Veda AI
            </span>
            <span className="text-xs text-white/90 font-medium leading-tight">
              Ayurvedic Assistant
            </span>
          </div>
        </button>
      )}

      {/* Floating Chat Modal / Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Kanti Veda AI Assistant Window"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-[92vw] sm:w-[420px] h-[580px] max-h-[85vh] bg-[#F7FEF0] rounded-2xl sm:rounded-3xl shadow-2xl border border-[#E2EBDC] flex flex-col z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200 text-[#1F1F1F]"
        >
          {/* Header */}
          <div className="p-4 bg-[#293B27] text-white flex items-center justify-between border-b border-[#374E34]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#87E64C] text-[#1F1F1F] flex items-center justify-center font-bold shadow-xs">
                <Sparkles className="w-4 h-4 fill-current" />
              </div>
              <div>
                <h3 className="text-sm font-serif font-bold tracking-tight text-white flex items-center gap-1.5">
                  <span>Kanti Veda AI</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#87E64C] text-[#1F1F1F] font-sans font-bold uppercase">
                    Ayurved
                  </span>
                </h3>
                <p className="text-[10px] text-[#C2D4BA]">Ayurvedic Wellness Assistant</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleClearChat}
                className="p-1.5 text-white/70 hover:text-white rounded-lg hover:bg-[#374E34] transition-colors"
                title="Clear conversation"
                aria-label="Clear chat"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="p-1.5 text-white/70 hover:text-white rounded-lg hover:bg-[#374E34] transition-colors"
                title="Close chat"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Healthcare Safety Disclaimer Note */}
          <div className="bg-[#FAFDF7] px-3.5 py-1.5 border-b border-[#E2EBDC] flex items-center gap-1.5 text-[10px] text-[#5C6E5A]">
            <ShieldAlert className="w-3 h-3 text-[#293B27] shrink-0" />
            <span className="truncate">Educational wellness guidance · Not a substitute for B.A.M.S. doctor diagnosis</span>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-full bg-[#293B27] text-[#87E64C] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-3 leading-relaxed whitespace-pre-wrap ${
                    msg.sender === 'user'
                      ? 'bg-[#293B27] text-white rounded-tr-xs'
                      : 'bg-white border border-[#E2EBDC] text-[#1F1F1F] rounded-tl-xs shadow-2xs'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Suggested Links if any */}
                  {msg.suggestedLinks && msg.suggestedLinks.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#E2EBDC]/80 space-y-1">
                      <span className="text-[10px] font-semibold text-[#5C6E5A] block uppercase tracking-wider">
                        Quick Links:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.suggestedLinks.map((link, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              navigate(link.path);
                              onClose();
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F2F9EC] hover:bg-[#87E64C]/30 text-[#293B27] font-semibold text-[11px] transition-colors"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <span
                    className={`text-[9px] block text-right mt-1.5 opacity-60 ${
                      msg.sender === 'user' ? 'text-white' : 'text-[#5C6E5A]'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-[#87E64C] text-[#1F1F1F] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-[#5C6E5A] pt-1">
                <div className="w-7 h-7 rounded-full bg-[#293B27] text-[#87E64C] flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="p-2.5 rounded-2xl bg-white border border-[#E2EBDC] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#293B27] animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#293B27] animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#293B27] animate-bounce [animation-delay:0.4s]"></span>
                  <span className="text-[11px] text-[#5C6E5A] ml-1">Consulting Ayurvedic knowledge...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Suggestions */}
          <div className="px-3 py-1.5 bg-[#FAFDF7] border-t border-[#E2EBDC] overflow-x-auto flex items-center gap-1.5 text-[11px]">
            {[
              'Madhumeh Veda ingredients',
              'Joint pain relief oil',
              'Free shipping policy',
              'Customer care number',
            ].map((chip) => (
              <button
                key={chip}
                onClick={() => handleSendMessage(undefined, chip)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-white border border-[#E2EBDC] hover:border-[#87E64C] hover:text-[#293B27] text-[#5C6E5A] transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-white border-t border-[#E2EBDC] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about products, herbs, orders..."
              className="flex-1 px-3 py-2 text-xs border border-[#E2EBDC] rounded-xl focus:outline-none focus:border-[#293B27] bg-[#FAFDF7] placeholder:text-[#5C6E5A]"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="p-2.5 rounded-xl bg-[#293B27] text-[#87E64C] hover:bg-[#374E34] transition-colors disabled:opacity-40 disabled:hover:bg-[#293B27] focus:outline-none focus:ring-1 focus:ring-[#87E64C]"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
