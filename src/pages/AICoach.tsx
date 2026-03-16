import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Zap } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

const SUGGESTIONS = [
  "How do I start working out?",
  "Help me build a morning routine",
  "How to improve focus?",
  "Create a weekly study plan",
];

const AI_TIPS = [
  { title: "Consistency > Intensity", desc: "Small daily actions compound into massive results." },
  { title: "Track Everything", desc: "What gets measured gets managed." },
  { title: "Rest is Training", desc: "Recovery is when growth happens." },
];

export default function AICoach() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', content: "SYSTEM ONLINE. I am your AI tactical advisor. How can I optimize your performance today, Hunter?" }
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'ai',
      content: `ANALYSIS COMPLETE. Based on your current stats and objectives, I recommend focusing on incremental progress. "${text}" — this is a high-value objective. Break it into smaller daily missions and track your XP gains. Your current discipline stat suggests you can handle this. Execute.`
    };
    setMessages(prev => [...prev, userMsg, aiMsg]);
    setInput('');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Chat */}
      <div className="flex-1 flex flex-col">
        <div className="mb-4">
          <h1 className="heading-display text-2xl">AI TACTICAL ADVISOR</h1>
          <p className="text-sm text-muted-foreground">Performance optimization system</p>
        </div>

        <div className="flex-1 glass-surface p-4 overflow-y-auto space-y-4 mb-4">
          {messages.map(msg => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={msg.role === 'ai' ? 'flex gap-3' : 'flex justify-end'}
            >
              {msg.role === 'ai' && (
                <div className="h-8 w-8 bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
              )}
              <div className={`max-w-[80%] p-3 text-sm ${
                msg.role === 'ai' ? 'bg-secondary/50 border border-border' : 'bg-primary/10 border border-primary/20'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Suggestions */}
        <div className="flex gap-2 mb-3 flex-wrap">
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              className="text-xs px-3 py-1.5 border border-border text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
            placeholder="Enter command..."
            className="flex-1 bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
          />
          <button
            onClick={() => sendMessage(input)}
            className="px-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tips Sidebar */}
      <div className="hidden lg:block w-72 space-y-4">
        <h2 className="heading-display text-xs text-muted-foreground">TACTICAL INSIGHTS</h2>
        {AI_TIPS.map(tip => (
          <div key={tip.title} className="glass-surface p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-3 w-3 text-accent" />
              <p className="text-xs font-medium uppercase tracking-wider">{tip.title}</p>
            </div>
            <p className="text-xs text-muted-foreground">{tip.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
