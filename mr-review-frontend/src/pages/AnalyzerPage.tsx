import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Loader2, Rocket, AlertTriangle, CheckCircle, Shield, Zap, Target } from 'lucide-react';

export const AnalyzerPage: React.FC = () => {
  const [prUrl, setPrUrl] = useState('');
  const queryClient = useQueryClient();

  const analyzeMutation = useMutation({
    mutationFn: async (url: string) => {
      const response = await axios.post('http://localhost:3000/review/manual', { prUrl: url });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    analyzeMutation.mutate(prUrl);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-neo-pink/10 rounded-full blur-3xl -z-10 floating" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-neo-purple/10 rounded-full blur-3xl -z-10 floating" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-4xl mx-auto pt-10">
        <header className="mb-16 relative">
          <div className="inline-block bg-neo-yellow border-4 border-black px-4 py-1 font-black uppercase italic -rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-4">
              Mission Intake Center
          </div>
          <h1 className="comic-title text-5xl md:text-7xl mb-4">
              LAUNCH <span className="text-neo-blue">ANALYSIS</span>
          </h1>
          <p className="text-lg font-black uppercase tracking-tight text-black/60 italic">
              Deploy your AI Elite Squad to any GitHub or GitLab Payload.
          </p>
        </header>

        <section className="glass-comic-card p-1 md:p-1 relative">
          <div className="absolute -top-6 right-10 bg-black text-white px-6 py-2 font-black uppercase tracking-tighter rotate-2 shadow-[4px_4px_0px_0px_rgba(252,226,5,1)]">
              Target Selection
          </div>
          
          <div className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="space-y-4">
                <label htmlFor="pr-url" className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-black/80">
                  <Rocket size={16} className="text-neo-pink" /> Payload URL (GitHub/GitLab)
                </label>
                <div className="relative group">
                    <input
                        type="url"
                        id="pr-url"
                        placeholder="https://github.com/user/repo/pull/123"
                        className="w-full px-6 py-5 border-4 border-black font-black text-xl rounded-2xl bg-white/50 backdrop-blur-sm focus:bg-white transition-all placeholder:text-gray-400 placeholder:italic outline-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:shadow-none focus:translate-x-1 focus:translate-y-1"
                        value={prUrl}
                        onChange={(e) => setPrUrl(e.target.value)}
                        required
                    />
                </div>
              </div>
              
              <button
                type="submit"
                disabled={analyzeMutation.isPending}
                className="neo-button w-full bg-neo-blue text-black hover:bg-cyan-300 text-2xl flex items-center justify-center gap-4 py-6"
              >
                {analyzeMutation.isPending ? (
                  <>
                    <Loader2 size={32} className="animate-spin" />
                    <span className="animate-pulse">DEPLOYING AGENTS...</span>
                  </>
                ) : (
                  <>
                    <Shield size={32} />
                    LAUNCH AI ENGINEERS 🚀
                  </>
                )}
              </button>
            </form>

            {analyzeMutation.isError && (
              <div className="mt-8 p-6 bg-neo-pink/20 backdrop-blur-md border-4 border-black rounded-2xl text-black font-black flex items-center gap-4 animate-bounce">
                <AlertTriangle className="shrink-0" />
                <div className="uppercase text-sm tracking-tighter">
                    CRITICAL ERROR: {(analyzeMutation.error as any).message}
                </div>
              </div>
            )}

            {analyzeMutation.isSuccess && (
              <div className="mt-8 p-6 bg-neo-green/20 backdrop-blur-md border-4 border-black rounded-2xl text-black font-black flex items-center gap-4">
                <CheckCircle className="shrink-0 text-neo-green-dark" />
                <div className="uppercase text-sm tracking-tighter">
                    PAYLOAD CAPTURED! CHECK THE DASHBOARD FOR FULL INTEL.
                </div>
              </div>
            )}
          </div>
        </section>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 opacity-60">
            {[
                { label: 'Intelligence', icon: Zap, color: 'bg-neo-yellow' },
                { label: 'Security', icon: Shield, color: 'bg-neo-blue' },
                { label: 'Precision', icon: Target, color: 'bg-neo-purple' }
            ].map((stat, i) => (
                <div key={i} className="glass-comic-card p-6 flex flex-col items-center gap-3">
                    <div className={`${stat.color} p-3 border-4 border-black rounded-xl`}>
                        <stat.icon size={24} className="text-black" />
                    </div>
                    <span className="font-black uppercase text-xs tracking-widest">{stat.label} Verified</span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
