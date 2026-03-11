import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { Send, MessageSquare, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export const AiChatAssistant: React.FC<{ prId: string }> = ({ prId }) => {
  const [message, setMessage] = useState('');
  const [chatLog, setChatLog] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);

  const chatMutation = useMutation({
    mutationFn: async (msg: string) => {
      const response = await axios.post(`http://localhost:3000/review/${prId}/chat`, { message: msg });
      return response.data;
    },
    onSuccess: (data) => {
      setChatLog(prev => [...prev, { role: 'assistant', content: data.reply }]);
    }
  });

  const handleSend = () => {
    if (!message.trim()) return;
    setChatLog(prev => [...prev, { role: 'user', content: message }]);
    chatMutation.mutate(message);
    setMessage('');
  };

  return (
    <div className="glass-panel overflow-hidden flex flex-col h-[550px] border border-slate-700 bg-slate-900/60 relative mt-6">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-cyan opacity-80 z-10" />
      <div className="absolute -top-4 left-6 bg-slate-900 border border-slate-700 text-slate-400 px-3 py-1 font-mono text-[10px] uppercase tracking-widest rounded-full z-20 shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
          Squad Comms (AI Chat)
      </div>
      
      <div className="bg-slate-800/80 px-6 py-5 border-b border-slate-700 flex justify-between items-center mt-2">
        <h3 className="tech-title text-lg flex items-center gap-3 text-slate-200">
            <MessageSquare size={18} className="text-cyber-cyan" /> Mission Radio
        </h3>
        <div className="flex gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-cyber-red animate-pulse shadow-[0_0_5px_rgba(239,68,68,0.8)]" />
            <div className="w-1.5 h-1.5 rounded-full bg-cyber-green shadow-[0_0_5px_rgba(16,185,129,0.8)]" />
        </div>
      </div>
      
      <div className="flex-grow p-6 overflow-y-auto space-y-6 custom-scrollbar relative z-10">
        {chatLog.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-60">
                <Zap size={32} className="mb-4 text-cyber-cyan glow-text" />
                <p className="font-mono uppercase text-[10px] tracking-widest text-slate-400">Encrypted Channel Open.<br/>Ask for details about this payload.</p>
            </div>
        )}
        {chatLog.map((chat, idx) => (
          <div key={idx} className={cn("flex", chat.role === 'user' ? 'justify-end' : 'justify-start')}>
            <div className={cn(
              "max-w-[85%] p-4 text-sm leading-relaxed font-sans border shadow-md",
              chat.role === 'user' 
                ? 'bg-slate-800 text-slate-200 rounded-2xl rounded-tr-sm border-slate-700' 
                : 'bg-slate-900/80 text-slate-300 rounded-2xl rounded-tl-sm border-slate-700/50'
            )}>
              {chat.content}
            </div>
          </div>
        ))}
        {chatMutation.isPending && (
          <div className="flex justify-start">
             <div className="bg-slate-900/60 p-3 border border-slate-800 rounded-2xl rounded-tl-sm font-mono text-[10px] uppercase text-slate-500 flex items-center gap-2 shadow-inner">
                <div className="flex gap-1">
                    <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                Agent decrypting...
             </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-900 border-t border-slate-800 flex gap-3 relative z-10">
        <input
          type="text"
          className="flex-grow px-4 py-3 bg-slate-800/50 text-slate-200 border border-slate-700 rounded-xl outline-none focus:border-cyber-cyan focus:bg-slate-800 focus:ring-1 focus:ring-cyber-cyan transition-all font-sans text-sm placeholder:text-slate-600 shadow-inner"
          placeholder="Enter command..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          disabled={!message.trim() || chatMutation.isPending}
          className="bg-cyber-cyan/10 text-cyber-cyan p-3 border border-cyber-cyan/30 rounded-xl hover:bg-cyber-cyan hover:text-cyber-darker transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] group disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
