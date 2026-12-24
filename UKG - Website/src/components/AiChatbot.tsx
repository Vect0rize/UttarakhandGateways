import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  Bot,
  User,
  RotateCcw,
  Calculator,
  Building2,
  Compass,
  Landmark,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';
import { UKGLogoEmblem } from './Logo';
import { resolveApiUrl } from '../config/apiConfig';
import { Property } from '../types';
import {
  generateSmartUkgReply,
  ChatHistoryItem,
  ChatPropertySummary,
} from '../utils/ukgChatBrain';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  matchedProperties?: ChatPropertySummary[];
  suggestedAction?: 'calculator' | 'emi' | 'post-ad' | 'explore';
}

interface AiChatbotProps {
  onOpenSellModal?: () => void;
  onOpenUnitConverter?: () => void;
  onOpenCalculator?: () => void;
  onOpenEmiCalculator?: () => void;
  onExploreProperties?: () => void;
  onSelectProperty?: (property: Property) => void;
  properties?: Property[];
  hasBottomNav?: boolean;
}

const STARTER_PROMPTS = [
  'Properties in Dehradun',
  '2.5 Nali in Gaj',
  'EMI for 50 Lakh',
  'Outside buyer land rules',
];

export const AiChatbot: React.FC<AiChatbotProps> = ({
  onOpenSellModal,
  onOpenUnitConverter,
  onOpenCalculator,
  onOpenEmiCalculator,
  onExploreProperties,
  onSelectProperty,
  properties = [],
  hasBottomNav = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Namaste! 🙏 I am **UKG ChatBot**, your Uttarakhand real estate assistant.\n\nAsk me for **live properties by city or budget**, **Nali–Gaj–Bigha conversions**, **Home Loan EMI**, or **Uttarakhand land laws**!',
      timestamp: 'Just now',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, messages]);

  const renderFormattedText = (text: string) => {
    return text.split('\n').map((line, lineIdx) => {
      const parts = line.split(/(\*\*.*?\*\*|\*[^*]+\*)/g);
      const formattedParts = parts.map((part, partIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={partIdx} className="font-bold text-slate-900 dark:text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={partIdx} className="italic text-slate-600 dark:text-emerald-200/90">
              {part.slice(1, -1)}
            </em>
          );
        }
        return part;
      });

      return (
        <span key={lineIdx} className={line.trim() === '' ? 'block h-1.5' : 'block leading-relaxed'}>
          {formattedParts}
        </span>
      );
    });
  };

  const triggerCalculator = () => {
    if (onOpenCalculator) {
      onOpenCalculator();
    } else if (onOpenUnitConverter) {
      onOpenUnitConverter();
    } else {
      const calcEl = document.getElementById('calculator-section') || document.getElementById('land-plots-section');
      if (calcEl) calcEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const messageText = (textToSend || input).trim();
    if (!messageText || isLoading) return;

    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: messageText,
      timestamp: nowLabel,
    };

    const historyPayload: ChatHistoryItem[] = messages
      .filter((m) => m.id !== 'welcome' && m.id !== 'welcome-reset')
      .slice(-6)
      .map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        text: m.text,
      }));

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const localSmart = generateSmartUkgReply({
      message: messageText,
      history: historyPayload,
      properties,
    });

    // Instant deterministic handling when we have exact math/rules or already-loaded properties
    const isPureGreeting = /^(hi+|hey+|hello+|namaste+|namaskar+|pranam+|hola+|good\s*(morning|afternoon|evening|day)|yo|sup|kese\s*ho|kaise\s*ho|how\s*are\s*you)[!.,? ]*$/i.test(
      messageText.toLowerCase()
    );

    if (isPureGreeting || (localSmart.isDeterministic && (!localSmart.matchedProperties || properties.length > 0))) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            sender: 'assistant',
            text: localSmart.reply,
            matchedProperties: localSmart.matchedProperties,
            suggestedAction: localSmart.suggestedAction,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setIsLoading(false);
      }, 90);
      return;
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6500);

      const res = await fetch(resolveApiUrl('/api/chat'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageText,
          history: historyPayload,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();
      const serverReply = typeof data.reply === 'string' ? data.reply.trim() : '';
      const looksLikeLegacyGenericFallback =
        serverReply.includes('Welcome to **Uttarakhand Gateways**') &&
        serverReply.includes('I can assist you with:');

      const finalReply =
        !serverReply || looksLikeLegacyGenericFallback ? localSmart.reply : serverReply;
      const finalMatched: ChatPropertySummary[] | undefined = Array.isArray(data.matchedProperties)
        ? data.matchedProperties
        : localSmart.matchedProperties;

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          sender: 'assistant',
          text: finalReply,
          matchedProperties: finalMatched,
          suggestedAction: data.suggestedAction || localSmart.suggestedAction,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `fallback-${Date.now()}`,
          sender: 'assistant',
          text: localSmart.reply,
          matchedProperties: localSmart.matchedProperties,
          suggestedAction: localSmart.suggestedAction,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'assistant',
        text: 'Namaste! 🙏 Chat cleared. Ask me about **Uttarakhand properties**, **Nali/Gaj conversions**, **EMI**, or **land laws** anytime!',
        timestamp: 'Just now',
      },
    ]);
  };

  const handlePropertyCardTap = (summary: ChatPropertySummary) => {
    const found = properties.find((p) => String(p.id) === String(summary.id));
    if (found && onSelectProperty) {
      setIsOpen(false);
      onSelectProperty(found);
      return;
    }
    if (onExploreProperties) {
      setIsOpen(false);
      onExploreProperties();
    }
  };

  // Position snugly at the bottom on desktop/Safari (no double safe-area offset) and cleanly above MobileBottomNav in app view
  const containerPositionClasses = hasBottomNav
    ? isOpen
      ? 'fixed bottom-[calc(4.15rem+env(safe-area-inset-bottom,0px))] sm:bottom-[calc(4.5rem+env(safe-area-inset-bottom,0px))] right-3 sm:right-5 z-[60]'
      : 'fixed bottom-[calc(3.95rem+env(safe-area-inset-bottom,0px))] sm:bottom-[calc(4.25rem+env(safe-area-inset-bottom,0px))] right-3.5 sm:right-5 z-[55]'
    : isOpen
      ? 'fixed bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))] sm:bottom-5 right-3 sm:right-5 z-[60]'
      : 'fixed bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))] sm:bottom-5 right-3.5 sm:right-5 z-[55]';

  const windowHeightClasses = hasBottomNav
    ? 'h-[min(500px,calc(100dvh-8.75rem-env(safe-area-inset-bottom,0px)))]'
    : 'h-[min(540px,calc(100dvh-5rem-env(safe-area-inset-bottom,0px)))]';

  return (
    <div
      className={`${containerPositionClasses} flex items-center gap-2`}
      style={{ WebkitTransform: 'translate3d(0,0,0)', transform: 'translate3d(0,0,0)' }}
    >
      {/* Sleek Compact Action Button - Calculator */}
      {!isOpen && (
        <button
          type="button"
          onClick={triggerCalculator}
          className="group relative flex items-center justify-center w-9 h-9 sm:w-9.5 sm:h-9.5 rounded-full bg-gradient-to-r from-[#06241a] via-[#093527] to-[#0b4231] hover:from-[#082e21] hover:to-[#0f543e] text-white border border-emerald-400/50 shadow-lg shadow-emerald-950/40 hover:shadow-xl hover:shadow-emerald-600/30 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-emerald-400"
          aria-label="Go to Calculator"
          title="Go to Land Calculator (भूमि कैलकुलेटर)"
        >
          <Calculator className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
        </button>
      )}

      {/* Sleek Compact Floating Launcher Button - Named UKG ChatBot */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#06241a] via-[#093527] to-[#0b4231] hover:from-[#082e21] hover:to-[#0f543e] text-white border border-emerald-400/50 shadow-lg shadow-emerald-950/40 hover:shadow-xl hover:shadow-emerald-600/30 hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-emerald-400"
          aria-label="Open UKG ChatBot"
          title="Open UKG ChatBot"
        >
          <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center p-0.5 shrink-0 shadow-inner">
            <UKGLogoEmblem className="w-full h-full object-contain" />
          </div>

          <span className="text-[11px] sm:text-xs font-bold tracking-tight text-white group-hover:text-emerald-200 transition-colors whitespace-nowrap">
            UKG ChatBot
          </span>

          <span className="relative flex h-1.5 w-1.5 shrink-0 ml-0.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400 shadow-xs" />
          </span>
        </button>
      )}

      {/* Sleek Expandable Floating Chat Window */}
      {isOpen && (
        <div
          className={`w-[calc(100vw-1.5rem)] sm:w-[390px] md:w-[410px] ${windowHeightClasses} bg-white dark:bg-[#071c14] rounded-3xl shadow-2xl border border-emerald-300/80 dark:border-emerald-700/80 flex flex-col overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-200 select-text`}
        >
          {/* Header - Named UKG ChatBot */}
          <div className="p-3 sm:p-3.5 bg-gradient-to-r from-[#06241a] via-[#093527] to-[#07251b] text-white flex items-center justify-between border-b border-emerald-600/30 shadow-md shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 p-1 flex items-center justify-center shrink-0 shadow-inner">
                <UKGLogoEmblem className="w-7 h-7 object-contain" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm tracking-wide text-white">UKG ChatBot</h3>
                <p className="text-[11px] text-emerald-200/90 leading-tight flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Online • Properties, Land Math & EMI</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                title="Reset conversation"
                className="p-1.5 rounded-xl hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                className="p-1.5 rounded-xl hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Platform Action Bar */}
          <div className="px-3 py-1.5 bg-emerald-50/70 dark:bg-[#092b1f]/70 border-b border-emerald-200/60 dark:border-emerald-800/60 flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar shrink-0">
            {(onOpenUnitConverter || onOpenCalculator) && (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  if (onOpenUnitConverter) onOpenUnitConverter();
                  else triggerCalculator();
                }}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#071f16] text-slate-700 dark:text-emerald-100 border border-emerald-300/70 dark:border-emerald-700 hover:bg-emerald-100/50 dark:hover:bg-emerald-900/50 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 font-semibold shrink-0"
              >
                <Calculator className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span>Nali Calculator</span>
              </button>
            )}
            {onOpenEmiCalculator && (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenEmiCalculator();
                }}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#071f16] text-slate-700 dark:text-emerald-100 border border-emerald-300/70 dark:border-emerald-700 hover:bg-emerald-100/50 dark:hover:bg-emerald-900/50 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 font-semibold shrink-0"
              >
                <Landmark className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span>EMI Calc</span>
              </button>
            )}
            {onOpenSellModal && (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenSellModal();
                }}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#071f16] text-slate-700 dark:text-emerald-100 border border-emerald-300/70 dark:border-emerald-700 hover:bg-emerald-100/50 dark:hover:bg-emerald-900/50 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 font-semibold shrink-0"
              >
                <Building2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span>Post Ad</span>
              </button>
            )}
            {onExploreProperties && (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onExploreProperties();
                }}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#071f16] text-slate-700 dark:text-emerald-100 border border-emerald-300/70 dark:border-emerald-700 hover:bg-emerald-100/50 dark:hover:bg-emerald-900/50 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 font-semibold shrink-0"
              >
                <Compass className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span>Browse Listings</span>
              </button>
            )}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#f5f9f6]/60 dark:bg-[#051610]/60 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-emerald-700 to-teal-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Bot className="w-4 h-4 text-emerald-100" />
                  </div>
                )}

                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 leading-relaxed text-xs ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-tr-xs shadow-md shadow-emerald-700/20'
                      : 'bg-white dark:bg-[#0b2b1f] text-slate-800 dark:text-emerald-100 rounded-tl-xs border border-emerald-200/80 dark:border-emerald-800/80 shadow-xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap break-words space-y-0.5">
                    {renderFormattedText(msg.text)}
                  </div>

                  {/* Interactive Matched Property Cards */}
                  {msg.sender === 'assistant' &&
                    Array.isArray(msg.matchedProperties) &&
                    msg.matchedProperties.length > 0 && (
                      <div className="mt-2.5 space-y-1.5 border-t border-emerald-100 dark:border-emerald-800/70 pt-2">
                        {msg.matchedProperties.map((prop) => (
                          <button
                            key={prop.id}
                            type="button"
                            onClick={() => handlePropertyCardTap(prop)}
                            className="w-full text-left p-2 rounded-xl bg-emerald-50/80 dark:bg-[#071f16] hover:bg-emerald-100/80 dark:hover:bg-emerald-900/50 border border-emerald-200/80 dark:border-emerald-700/70 transition-colors flex items-center justify-between gap-2 cursor-pointer group"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="font-bold text-[11px] text-slate-900 dark:text-white truncate">
                                {prop.title}
                              </div>
                              <div className="flex items-center gap-1.5 text-[10px] text-slate-600 dark:text-emerald-300/90 mt-0.5 truncate">
                                <MapPin className="w-2.5 h-2.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                <span className="truncate">{prop.city}</span>
                                <span>•</span>
                                <span className="font-extrabold text-emerald-700 dark:text-emerald-300">
                                  {prop.priceDisplay}
                                </span>
                              </div>
                            </div>
                            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </button>
                        ))}
                      </div>
                    )}

                  <span
                    className={`block text-[9px] mt-1.5 font-medium ${
                      msg.sender === 'user'
                        ? 'text-emerald-100/80 text-right'
                        : 'text-slate-400 dark:text-emerald-400/60 text-left'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* Quick Starter Suggestion Pills on fresh chat */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-1 pl-9 flex flex-wrap gap-1.5">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSendMessage(prompt)}
                    className="px-2.5 py-1.5 rounded-full text-[11px] font-semibold bg-white dark:bg-[#0a271c] text-emerald-800 dark:text-emerald-200 border border-emerald-300/80 dark:border-emerald-700/80 hover:bg-emerald-50 dark:hover:bg-emerald-900/50 transition-colors cursor-pointer shadow-2xs"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Pulsing Thinking Indicator */}
            {isLoading && (
              <div className="flex gap-2.5 justify-start items-center">
                <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-emerald-700 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Bot className="w-4 h-4 text-emerald-100" />
                </div>
                <div className="bg-white dark:bg-[#0b2b1f] rounded-2xl rounded-tl-xs px-3.5 py-2.5 border border-emerald-200/80 dark:border-emerald-800/80 shadow-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
                  <span className="text-[11px] text-slate-500 dark:text-emerald-300 ml-1.5 font-medium">
                    Checking...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-2.5 sm:p-3 bg-white dark:bg-[#071c14] border-t border-emerald-200/80 dark:border-emerald-800/80 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about properties, Nali to Gaj, EMI, rules..."
              className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-[#0a271c] border border-slate-200 dark:border-emerald-800/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder:text-slate-400 dark:placeholder:text-emerald-400/60 font-medium"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white transition-all shadow-md shadow-emerald-700/20 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
