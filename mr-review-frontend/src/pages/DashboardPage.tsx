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
    <div className="min-h-screen p-4 md:p-8 font-sans selection:bg-neo-blue selection:text-black">
      {/* Dynamic Background Elements */}
      <div className="fixed top-10 left-10 w-32 h-32 bg-neo-yellow/20 rounded-full blur-3xl -z-10 floating" />
      <div className="fixed bottom-20 right-10 w-64 h-64 bg-neo-blue/20 rounded-full blur-3xl -z-10 floating" style={{ animationDelay: '1s' }} />

      <header className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-16 gap-8 relative">
        <div className="relative group">
            <div className="absolute -inset-2 bg-neo-pink rounded-xl rotate-3 group-hover:rotate-6 transition-transform -z-10" />
            <div className="bg-black p-4 rotate-1 shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
                <Github className="text-white w-10 h-10 group-hover:jitter" />
            </div>
            <div className="absolute -top-8 -right-8 bg-neo-yellow border-4 border-black px-4 py-1 font-black uppercase italic -rotate-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                V2.0 ALPHA
            </div>
        </div>
        
        <h1 className="comic-title text-5xl md:text-7xl text-center md:text-left scale-110 md:scale-100">
            AI REVIE<span className="text-neo-blue">WER</span>
        </h1>
        
        {token ? (
          <button 
            onClick={handleLogout}
            className="neo-button bg-neo-pink text-white flex items-center gap-2 group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" /> LOGOUT
          </button>
        ) : (
          <button 
            onClick={handleLogin}
            className="neo-button bg-white text-black flex items-center gap-2 group hover:bg-black hover:text-white"
          >
            <Github size={20} className="group-hover:rotate-12 transition-transform" /> CONNECT GITHUB
          </button>
        )}
      </header>

      <main className="max-w-6xl mx-auto">
        <section className="glass-comic-card p-1 md:p-1 mb-16 relative">
          <div className="absolute -top-6 left-10 bg-black text-white px-6 py-2 font-black uppercase tracking-tighter -rotate-1 shadow-[4px_4px_0px_0px_rgba(0,235,199,1)]">
              Primary Objective
          </div>
          <div className="p-8 md:p-12">
              <form onSubmit={handleReview} className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black w-6 h-6" />
                    <input
                        type="text"
                        placeholder="PASTE YOUR MISSION URL HERE..."
                        value={prUrl}
                        onChange={(e) => setPrUrl(e.target.value)}
                        className="w-full pl-14 pr-6 py-5 border-4 border-black font-black text-xl rounded-2xl bg-white/50 backdrop-blur-sm focus:bg-white transition-all placeholder:text-gray-400 placeholder:italic uppercase"
                    />
                </div>
                <button
                  type="submit"
                  disabled={isReviewing}
                  className="neo-button bg-neo-yellow hover:bg-yellow-300 min-w-[220px] text-2xl flex items-center justify-center gap-3"
                >
                  {isReviewing ? <Loader2 className="animate-spin" /> : 'ROAST IT!'}
                </button>
              </form>
              {localError && (
                <div className="mt-6 flex items-center gap-3 text-red-600 font-black bg-red-100/80 backdrop-blur-sm p-4 border-4 border-black rounded-xl animate-bounce">
                  <AlertTriangle /> {localError}
                </div>
              )}
          </div>
        </section>

        {isReviewing && !reviews?.[0] && (
             <div className="glass-comic-card p-8 md:p-16 text-center overflow-hidden relative">
                <div className="absolute inset-0 shimmer -z-10 opacity-30" />
                <div className="relative max-w-2xl mx-auto">
                    <div className="w-20 h-20 bg-neo-blue rounded-full mx-auto flex items-center justify-center border-4 border-black mb-6 floating">
                        <Loader2 size={40} className="animate-spin text-black" />
                    </div>
                    
                    {/* Real-time Agent Status Output */}
                    <div className="mt-8 bg-white border-4 border-black p-6 rounded-xl text-left shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                       <h4 className="font-black uppercase mb-4 text-center border-b-4 border-black pb-2">Multi-Agent Brain Array</h4>
                       <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {Object.entries(agentStatuses).map(([agent, status]) => (
                            <div key={agent} className="flex items-center gap-2 text-sm font-bold uppercase">
                              {status === 'completed' ? (
                                <CheckCircle size={16} className="text-neo-green" />
                              ) : (
                                <Activity size={16} className="text-neo-pink animate-pulse" />
                              )}
                              <span className={status === 'completed' ? 'text-gray-500' : 'text-black'}>
                                {agent}
                              </span>
                            </div>
                          ))}
                          {Object.keys(agentStatuses).length === 0 && (
                            <div className="col-span-full text-center text-gray-500 italic animate-pulse">Establishing neural connection...</div>
                          )}
                       </div>
                    </div>
                </div>
             </div>
        )}

        {reviews && reviews.length > 0 && (
          <div className="space-y-20">
             <div className="relative">
                 <div className="absolute -left-4 top-20 w-1 bg-black h-full hidden lg:block" />
                 {/* Latest Review */}
                 <div className="relative z-10">
                    <MultiAgentReport report={reviews[0]} />
                 </div>
                 
                 {reviews[0].diff && (
                    <div className="mt-12 rotate-1">
                        <DetailedDiffViewer oldValue="" newValue={reviews[0].diff} />
                    </div>
                 )}
             </div>
             
             <div className="pt-20 border-t-8 border-black border-dashed">
                <h3 className="comic-title text-5xl mb-12 italic underline decoration-neo-pink decoration-8 underline-offset-8">Mission History</h3>
                <ReviewSection 
                    reviews={reviews.slice(1)} 
                    title="" 
                />
             </div>
          </div>
        )}

        {isLoading && !reviews && (
          <div className="text-center py-20 px-4">
            <div className="bg-white border-4 border-black p-8 inline-block -rotate-2 -z-10">
                <p className="comic-title text-3xl animate-pulse">Scanning Vault Data...</p>
            </div>
          </div>
        )}
      </main>
      
      <footer className="max-w-6xl mx-auto mt-32 py-12 border-t-4 border-black flex flex-col md:flex-row justify-between items-center opacity-60 font-black text-sm uppercase tracking-tighter gap-4">
          <p>© 2026 AI MR REVIEWER - TOP SECRET</p>
          <div className="flex gap-8">
              <a href="#" className="hover:text-neo-blue transition-colors">Documentation</a>
              <a href="#" className="hover:text-neo-blue transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-neo-blue transition-colors">Terms of Service</a>
          </div>
      </footer>
    </div>
  );
};
