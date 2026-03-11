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
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-[100px] -z-10 pulse-soft" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-cyber-purple/5 rounded-full blur-[100px] -z-10 pulse-soft" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-4xl mx-auto pt-10">
        <header className="mb-16 relative text-center md:text-left flex flex-col items-center md:items-start">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-[10px] font-mono uppercase tracking-widest text-cyber-purple shadow-[0_0_15px_rgba(139,92,246,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple animate-pulse" />
              Mission Intake Center
          </div>
          <h1 className="tech-title text-4xl md:text-6xl mb-4 tracking-tight">
              LAUNCH <span className="text-cyber-cyan font-light">ANALYSIS</span>
          </h1>
          <p className="text-sm font-mono uppercase tracking-widest text-slate-400">
              Deploy your AI Elite Squad to any GitHub or GitLab Payload.
          </p>
        </header>

        <section className="glass-panel p-1 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
          <div className="absolute top-4 right-4 text-[10px] font-mono tracking-widest text-slate-500 uppercase">
              Target Selection
          </div>
          
          <div className="p-8 md:p-12 mt-4 relative z-10">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <label htmlFor="pr-url" className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-slate-400">
                  <Rocket size={14} className="text-cyber-cyan" /> Payload URL (GitHub/GitLab)
                </label>
                <div className="relative group">
                    <input
                        type="url"
                        id="pr-url"
                        placeholder="https://github.com/user/repo/pull/123"
                        className="w-full px-6 py-4 border border-slate-700 bg-slate-900/50 text-slate-200 rounded-xl focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all font-mono text-sm placeholder:text-slate-600 shadow-inner"
                        value={prUrl}
                        onChange={(e) => setPrUrl(e.target.value)}
                        required
                    />
                </div>
              </div>
              
              <button
                type="submit"
                disabled={analyzeMutation.isPending}
                className="w-full px-8 py-5 rounded-xl bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/50 hover:bg-cyber-cyan hover:text-cyber-darker transition-all font-semibold tracking-wide flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(6,182,212,0.2)] group"
              >
                {analyzeMutation.isPending ? (
                  <>
                    <Loader2 size={24} className="animate-spin" />
                    <span className="animate-pulse tracking-widest uppercase text-sm">Deploying Agents...</span>
                  </>
                ) : (
                  <>
                    <Shield size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="tracking-widest uppercase text-sm">Launch AI Engineers</span>
                  </>
                )}
              </button>
            </form>

            {analyzeMutation.isError && (
              <div className="mt-8 p-6 bg-cyber-red/10 border border-cyber-red/30 rounded-xl text-cyber-red flex items-center gap-4">
                <AlertTriangle className="shrink-0" size={20} />
                <div className="uppercase text-xs tracking-widest font-mono">
                    <span className="text-slate-400">CRITICAL ERROR:</span> {(analyzeMutation.error as any).message}
                </div>
              </div>
            )}

            {analyzeMutation.isSuccess && (
              <div className="mt-8 p-6 bg-cyber-green/10 border border-cyber-green/30 rounded-xl text-cyber-green flex items-center gap-4">
                <CheckCircle className="shrink-0" size={20} />
                <div className="uppercase text-[11px] tracking-widest font-mono">
                    Payload Captured. Monitor Dashboard for Intelligence.
                </div>
              </div>
            )}
          </div>
        </section>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
                { label: 'Intelligence', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-500/10 border-yellow-500/30' },
                { label: 'Security', icon: Shield, color: 'text-cyber-cyan', bg: 'bg-cyber-cyan/10 border-cyber-cyan/30' },
                { label: 'Precision', icon: Target, color: 'text-cyber-purple', bg: 'bg-cyber-purple/10 border-cyber-purple/30' }
            ].map((stat, i) => (
                <div key={i} className="glass-panel p-6 flex flex-col items-center gap-4 border border-slate-800 bg-slate-900/40 opacity-70 hover:opacity-100 transition-opacity">
                    <div className={`${stat.bg} ${stat.color} p-4 rounded-full border`}>
                        <stat.icon size={20} />
                    </div>
                    <span className="font-mono uppercase text-[10px] tracking-widest text-slate-400">{stat.label} Verified</span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
