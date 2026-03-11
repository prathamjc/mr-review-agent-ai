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
    <div className="glass-comic-card overflow-hidden flex flex-col h-[550px] border-neo-blue relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-neo-blue z-10" />
      
      <div className="bg-neo-yellow px-6 py-4 border-b-4 border-black flex justify-between items-center">
        <h3 className="comic-title text-xl italic flex items-center gap-2">
            <MessageSquare size={20} /> MISSION RADIO
        </h3>
        <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500 border-2 border-black animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-green-500 border-2 border-black" />
        </div>
      </div>
      
      <div className="flex-grow p-6 overflow-y-auto space-y-6 bg-white/30 backdrop-blur-sm custom-scrollbar">
        {chatLog.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-40">
                <Zap size={48} className="mb-4 text-neo-purple" />
                <p className="font-black uppercase text-xs tracking-widest italic">Encrypted Channel Open. Ask for specific details about this payload.</p>
            </div>
        )}
        {chatLog.map((chat, idx) => (
          <div key={idx} className={cn("flex", chat.role === 'user' ? 'justify-end' : 'justify-start')}>
            <div className={cn(
              "max-w-[85%] p-4 border-4 border-black font-bold text-sm leading-tight shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
              chat.role === 'user' 
                ? 'bg-neo-blue rounded-t-2xl rounded-bl-2xl italic' 
                : 'bg-white rounded-t-2xl rounded-br-2xl'
            )}>
              {chat.content}
            </div>
          </div>
        ))}
        {chatMutation.isPending && (
          <div className="flex justify-start">
             <div className="bg-white/60 p-3 border-2 border-black border-dashed rounded-xl font-black text-[10px] uppercase italic animate-pulse">
                Agent is decrypting query...
             </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-black border-t-4 border-black flex gap-3 relative overflow-hidden">
        <div className="absolute inset-0 bg-neo-blue/5 -z-10" />
        <input
          type="text"
          className="flex-grow px-4 py-3 bg-white/10 border-2 border-white/20 rounded-xl outline-none focus:ring-4 focus:ring-neo-blue transition-all font-black text-white placeholder:text-gray-500 placeholder:italic placeholder:uppercase text-xs"
          placeholder="SEND COMMAND..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-neo-blue text-black p-3 border-2 border-black shadow-[3px_3px_0px_0px_rgba(255,255,255,0.5)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all group"
        >
          <Send size={18} className="group-hover:jitter" />
        </button>
      </div>
    </div>
  );
};
