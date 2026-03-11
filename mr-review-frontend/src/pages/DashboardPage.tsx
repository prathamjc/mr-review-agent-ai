import React, { useState, useEffect } from 'react';
import { useReviews } from '../hooks/useReviews';
import { prUrlSchema } from '../schemas/review.schema';
import { ReviewSection } from '../components/ReviewSection';
import { MultiAgentReport } from '../components/MultiAgentReport';
import { DetailedDiffViewer } from '../components/DetailedDiffViewer';
import { Github, LogOut, Search, Loader2, AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import { io } from 'socket.io-client';

export const DashboardPage: React.FC = () => {
  const [prUrl, setPrUrl] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('gh_token'));
  const { reviews, isLoading, triggerReview, isReviewing, activeJobId } = useReviews();
  const [agentStatuses, setAgentStatuses] = useState<Record<string, string>>({});



  useEffect(() => {
    let interval: any;
    let socket: any;

    if (isReviewing) {
      setAgentStatuses({}); // Reset statuses on new review
      
      // WebSocket Connection
      if (activeJobId) {
        socket = io('http://localhost:3001');
        
        socket.on('connect', () => {
          socket.emit('subscribeToJob', activeJobId);
        });

        socket.on('agentProgress', (payload: any) => {
          setAgentStatuses(prev => ({
            ...prev,
            [payload.agentName]: payload.status
          }));
        });
      }
    }

    return () => {
      clearInterval(interval);
      if (socket) socket.disconnect();
    };
  }, [isReviewing, activeJobId]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get('token');
    if (urlToken) {
      localStorage.setItem('gh_token', urlToken);
      setToken(urlToken);
      window.history.replaceState({}, document.title, "/");
    }
  }, []);

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    const validation = prUrlSchema.safeParse(prUrl);
    if (!validation.success) {
      setLocalError(validation.error.issues[0].message);
      return;
    }

    try {
      await triggerReview(prUrl);
      setPrUrl('');
    } catch (err: any) {
      setLocalError(err.message || 'Mission failed!');
    }
  };

  const handleLogin = () => {
    window.location.href = 'http://localhost:3000/auth/github';
  };

  const handleLogout = () => {
    localStorage.removeItem('gh_token');
    setToken(null);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 font-sans selection:bg-cyber-cyan selection:text-white">
      {/* Dynamic Background Elements */}
      <div className="fixed top-10 left-10 w-64 h-64 bg-cyber-purple/10 rounded-full blur-[100px] -z-10 pulse-soft" />
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-[100px] -z-10 pulse-soft" style={{ animationDelay: '1s' }} />

      <header className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-16 gap-8 relative">
        <div className="relative group flex items-center gap-4">
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 shadow-[0_0_15px_rgba(139,92,246,0.3)] group-hover:border-cyber-purple transition-all">
                <Github className="text-cyber-cyan w-8 h-8" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono text-cyber-purple tracking-widest uppercase glow-text-purple">System Online</span>
              <span className="text-[10px] text-slate-500 font-mono tracking-widest">v2.0.0-alpha</span>
            </div>
        </div>
        
        <h1 className="tech-title text-4xl md:text-5xl text-center md:text-left font-light tracking-tight">
            AI <span className="text-cyber-cyan font-bold glow-text">REVIEWER</span>
        </h1>
        
        {token ? (
          <button 
            onClick={handleLogout}
            className="px-6 py-2.5 rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700 hover:border-cyber-red hover:text-cyber-red transition-all flex items-center gap-2 group text-sm font-medium"
          >
            <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" /> Disconnect
          </button>
        ) : (
          <button 
            onClick={handleLogin}
            className="px-6 py-2.5 rounded-lg bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/50 hover:bg-cyber-cyan hover:text-black transition-all flex items-center gap-2 group text-sm font-medium shadow-[0_0_10px_rgba(6,182,212,0.2)]"
          >
            <Github size={16} /> Authenticate GH
          </button>
        )}
      </header>

      <main className="max-w-6xl mx-auto">
        <section className="glass-panel p-1 mb-16 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
          <div className="p-8 md:p-12 relative z-10">
              <div className="mb-6 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-cyber-purple glow-border animate-pulse" />
                <span className="text-xs uppercase tracking-[0.2em] font-mono text-cyber-purple">Target Acquisition</span>
              </div>
              <form onSubmit={handleReview} className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Enter Pull Request URL..."
                        value={prUrl}
                        onChange={(e) => setPrUrl(e.target.value)}
                        className="w-full pl-14 pr-6 py-4 border border-slate-700 rounded-xl bg-slate-900/50 text-slate-200 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan focus:bg-slate-800 transition-all font-mono text-sm placeholder:text-slate-600"
                    />
                </div>
                <button
                  type="submit"
                  disabled={isReviewing}
                  className="px-8 py-4 rounded-xl bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/50 hover:bg-cyber-cyan hover:text-cyber-darker transition-all font-semibold tracking-wide flex items-center justify-center gap-3 min-w-[200px]"
                >
                  {isReviewing ? <><Loader2 className="animate-spin" /> Processing</> : 'Initiate Scan'}
                </button>
              </form>
              {localError && (
                <div className="mt-6 flex items-center gap-3 text-cyber-red text-sm font-mono bg-cyber-red/10 p-4 border border-cyber-red/30 rounded-xl">
                  <AlertTriangle size={16} /> {localError}
                </div>
              )}
          </div>
        </section>

        {isReviewing && !reviews?.[0] && (
             <div className="glass-panel p-8 md:p-12 text-center relative">
                <div className="relative max-w-3xl mx-auto">
                    <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 mx-auto flex items-center justify-center mb-8 relative">
                        <div className="absolute inset-0 rounded-2xl glow-border pulse-soft" />
                        <Loader2 size={24} className="animate-spin text-cyber-cyan" />
                    </div>
                    
                    {/* Real-time Agent Status Output */}
                    <div className="bg-slate-900/80 border border-slate-700 p-6 rounded-xl text-left font-mono">
                       <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                           <h4 className="text-xs uppercase tracking-widest text-slate-400">Neural Network Active</h4>
                           <span className="text-xs text-cyber-cyan animate-pulse">Processing...</span>
                       </div>
                       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6">
                          {Object.entries(agentStatuses).map(([agent, status]) => (
                            <div key={agent} className="flex items-center gap-3 text-sm">
                              {status === 'completed' ? (
                                <CheckCircle size={14} className="text-cyber-green" />
                              ) : (
                                <Activity size={14} className="text-cyber-purple animate-pulse" />
                              )}
                              <span className={`${status === 'completed' ? 'text-slate-500' : 'text-slate-200'}`}>
                                {agent}
                              </span>
                            </div>
                          ))}
                          {Object.keys(agentStatuses).length === 0 && (
                            <div className="col-span-full flex items-center gap-3 text-slate-500 text-sm">
                                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-ping" />
                                Synchronizing with GitHub API...
                            </div>
                          )}
                       </div>
                    </div>
                </div>
             </div>
        )}

        {reviews && reviews.length > 0 && (
          <div className="space-y-16">
             <div className="relative">
                 {/* Latest Review */}
                 <div className="relative z-10">
                    <MultiAgentReport report={reviews[0]} />
                 </div>
                 
                 {reviews[0].diff && (
                    <div className="mt-12">
                        <DetailedDiffViewer oldValue="" newValue={reviews[0].diff} />
                    </div>
                 )}
             </div>
             
             <div className="pt-16 border-t border-slate-800">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px bg-slate-800 flex-1" />
                  <h3 className="text-xs uppercase tracking-[0.2em] font-mono text-slate-500">Historical Scans</h3>
                  <div className="h-px bg-slate-800 flex-1" />
                </div>
                <ReviewSection 
                    reviews={reviews.slice(1)} 
                    title="" 
                />
             </div>
          </div>
        )}

        {isLoading && !reviews && (
          <div className="text-center py-24">
            <div className="inline-flex items-center gap-3 text-slate-500 font-mono text-sm px-6 py-3 rounded-full border border-slate-800/50 bg-slate-900/30">
                <Loader2 size={16} className="animate-spin text-cyber-cyan" />
                Accessing Central Databanks...
            </div>
          </div>
        )}
      </main>
      
      <footer className="max-w-6xl mx-auto mt-24 py-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center text-xs font-mono tracking-widest text-slate-600 gap-4">
          <p>© 2026 AI CODE REVIEWER [OPSEC VERIFIED]</p>
          <div className="flex gap-6">
              <a href="#" className="hover:text-cyber-cyan transition-colors hover:glow-text">Docs</a>
              <a href="#" className="hover:text-cyber-cyan transition-colors hover:glow-text">Privacy</a>
              <a href="#" className="hover:text-cyber-cyan transition-colors hover:glow-text">Terms</a>
          </div>
      </footer>
    </div>
  );
};
