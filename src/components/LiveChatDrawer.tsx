import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, MessageCircle, ArrowLeft, Bot, X } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'customer' | 'barber' | 'bot';
  text: string;
  timestamp: string;
}

interface LiveChatDrawerProps {
  setRoute: (route: string) => void;
  lang: 'en' | 'ar';
  theme: 'dark' | 'light';
}

export default function LiveChatDrawer({
  setRoute,
  lang,
  theme,
}: LiveChatDrawerProps) {
  const isDark = theme === 'dark';

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'bot', text: 'Peace be upon you! I am the BarberBook concierge assistant. Ask me anything about appointments, slot hours, or styled cuts!', timestamp: '12:00' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom helper
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const customerMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'customer',
      text: inputText,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
    };

    setMessages(prev => [...prev, customerMsg]);
    const sentValue = inputText;
    setInputText('');
    setIsTyping(true);

    try {
      // Post message to backend chat endpoint if ready, or fallback bot
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: sentValue })
      });

      if (response.ok) {
        const payload = await response.json();
        setIsTyping(false);
        const serverMsg: ChatMessage = {
          id: `srv-${Date.now()}`,
          sender: 'bot',
          text: payload.response || 'Of course! Reach out directly if you wish to adjust your schedule settings.',
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
        };
        setMessages(prev => [...prev, serverMsg]);
      } else {
        throw new Error();
      }
    } catch (err) {
      // Local chatbot responses
      setTimeout(() => {
        setIsTyping(false);
        let botText = "Classic cut! Feel free to book online instantly. Our premium master barbers are highly trained to sculpt that exact shape.";
        
        const lower = sentValue.toLowerCase();
        if (lower.includes('price') || lower.includes('cost') || lower.includes('how much')) {
          botText = "The standard Haircut rate starts at $40 with hot lather neck shaves included! View each barber profile to see their comprehensive price list.";
        } else if (lower.includes('cancel') || lower.includes('reschedule') || lower.includes('change')) {
          botText = "You can cancel or reschedule easily inside your Customer Dashboard! Simply tap 'Cancel' to instantly release the booking slot.";
        } else if (lower.includes('where') || lower.includes('location') || lower.includes('address')) {
          botText = "We represent studios in Downtown, Souk Markets, and Waterfront bay districts. Use the interactive district map on the Search page to view paths!";
        } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
          botText = "Greetings, patron! How can I accommodate your styling selections today?";
        }

        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: botText,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
        };
        setMessages(prev => [...prev, botMsg]);
      }, 1000);
    }
  };

  return (
    <div className={`max-w-2xl mx-auto px-4 py-8 ${isDark ? 'text-zinc-100' : 'text-zinc-808'}`} id="live-chat-panel">
      
      {/* Title header */}
      <div className="mb-6 flex items-center justify-between border-b border-zinc-850 pb-4">
        <button
          onClick={() => setRoute('home')}
          className="flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-zinc-400 hover:text-amber-400"
        >
          <ArrowLeft className="w-4 h-4 text-amber-500" /> Back to Salon
        </button>
        <span className="text-xs uppercase font-mono text-amber-500 tracking-wider font-bold">24/7 Grooming Concierge</span>
      </div>

      <div className={`border rounded-2xl overflow-hidden flex flex-col h-[550px] shadow-2xl relative ${
        isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
      }`}>
        {/* Chat top info box */}
        <div className="p-4 border-b border-zinc-850 bg-zinc-950/70 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center border border-amber-500/25">
              <Bot className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-white leading-none">VIP Concierge Operator</p>
              <p className="text-[10px] text-green-500 font-mono mt-0.5 animate-pulse">● Active Assistant</p>
            </div>
          </div>
          <button onClick={() => setRoute('home')} className="p-1 rounded hover:bg-zinc-800 text-zinc-400" title="Close Drawer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messaging Logs Thread */}
        <div 
          ref={containerRef}
          className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[420px] bg-zinc-950/20"
          id="chat-message-display"
        >
          {messages.map((m) => {
            const isBot = m.sender === 'bot' || m.sender === 'barber';
            return (
              <div
                key={m.id}
                className={`flex gap-2.5 max-w-[85%] ${
                  isBot ? 'mr-auto text-left' : 'ml-auto flex-row-reverse text-right'
                }`}
              >
                {/* Mini avatar */}
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                  isBot ? 'bg-amber-400 text-zinc-950' : 'bg-zinc-800 text-zinc-100'
                }`}>
                  {isBot ? 'B' : 'U'}
                </div>

                <div className="space-y-1">
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    isBot 
                      ? isDark ? 'bg-zinc-900 border border-zinc-800 text-zinc-100' : 'bg-zinc-100 text-zinc-800'
                      : 'bg-amber-450 bg-amber-400 text-zinc-950 font-medium'
                  }`}>
                    {m.text}
                  </div>
                  <span className="text-[9px] text-zinc-500 block px-1 font-mono">{m.timestamp}</span>
                </div>
              </div>
            );
          })}

          {/* Typing animation indicator */}
          {isTyping && (
            <div className="flex gap-2.5 max-w-[85%] mr-auto text-left">
              <div className="w-7 h-7 rounded-full bg-amber-400 text-zinc-950 flex items-center justify-center text-xs font-bold">
                B
              </div>
              <div className="bg-zinc-90 w-20 p-2.5 rounded-2xl border border-zinc-800 flex items-center justify-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce delay-150" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce delay-300" />
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        <form onSubmit={handleSendMessage} className="p-3 border-t border-zinc-850 bg-zinc-950">
          <div className="flex gap-2 bg-zinc-900 border border-zinc-800 rounded-xl p-1 items-center">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Query booking times, refunds, styled tips..."
              className="flex-1 bg-transparent text-xs px-3 py-2 border-none outline-none focus:ring-0 text-white placeholder-zinc-500"
            />
            <button
              type="submit"
              className="p-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold transition-all flex items-center justify-center"
              title="Submit message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

      </div>

    </div>
  );
}
