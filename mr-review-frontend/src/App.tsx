import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

interface ReviewStats {
  status: string;
  uptime: string;
  processedCount: number;
}

interface AIReviewData {
  qualityScore: number;
  securityStatus: string;
  summary: string;
  reviewMarkdown: string;
}

function App() {
  const [stats, setStats] = useState<ReviewStats | null>(null);
  const [prUrl, setPrUrl] = useState('');
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewResult, setReviewResult] = useState<AIReviewData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    // Simulated fetch from backend
    setStats({ status: 'ACTIVE', uptime: '100%', processedCount: 42 });
  }, []);

  const handleManualReview = async () => {
    if (!prUrl) return;
    
    setIsReviewing(true);
    setErrorMsg(null);
    setReviewResult(null);

    try {
      const response = await fetch('http://localhost:3000/review/manual', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prUrl }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to analyze PR');
      }

      setReviewResult({
        qualityScore: data.qualityScore,
        securityStatus: data.securityStatus,
        summary: data.summary,
        reviewMarkdown: data.reviewMarkdown,
      });
      // Increment processed count for fun effect
      setStats(prev => prev ? { ...prev, processedCount: prev.processedCount + 1 } : null);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsReviewing(false);
    }
  };

  const getSecurityColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'secure': return 'bg-neo-green';
      case 'warning': return 'bg-neo-yellow';
      case 'critical': return 'bg-neo-pink';
      default: return 'bg-gray-400';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'bg-neo-green';
    if (score >= 5) return 'bg-neo-yellow';
    return 'bg-neo-pink';
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 font-sans selection:bg-neo-pink selection:text-white">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* --- HERO SECTION --- */}
        <header className="text-center space-y-6">
          <div className="inline-block relative">
            <h1 className="text-6xl md:text-8xl font-black uppercase text-white neo-text-shadow tracking-tight">
              AI Code<br/>Reviewer
            </h1>
            <div className="absolute -top-6 -right-10 bg-neo-yellow neo-box px-4 py-2 rotate-12 z-10">
              <span className="font-black text-xl italic">BETA!</span>
            </div>
          </div>
          
          <p className="text-xl md:text-2xl font-bold max-w-2xl mx-auto bg-white border-4 border-black p-4 inline-block shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -rotate-1">
            Let the robots roast your code before your senior dev does. 🤖💥
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* --- MAIN DASHBOARD SECTION --- */}
          <div className="lg:col-span-2 space-y-8">
            <div className="neo-box p-6 bg-neo-blue">
              <div className="flex justify-between items-center border-b-4 border-black pb-4 mb-4">
                <h2 className="text-3xl font-black uppercase">System Core</h2>
                <div className="bg-white border-4 border-black px-3 py-1 font-bold flex items-center gap-2">
                  <div className="w-3 h-3 bg-neo-green rounded-full animate-pulse border-2 border-black"></div>
                  {stats?.status || 'BOOTING...'}
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <span className="block text-xs font-bold text-gray-600 uppercase">PRs Roasted</span>
                  <span className="text-2xl font-black">{stats?.processedCount || 0}</span>
                </div>
                <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <span className="block text-xs font-bold text-gray-600 uppercase">AI Model</span>
                  <span className="text-xl font-black mt-2 inline-block">GPT-4o</span>
                </div>
                
                {/* Advanced Metrics */}
                <div className={`border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${reviewResult ? getScoreColor(reviewResult.qualityScore) : 'bg-white'}`}>
                  <span className="block text-xs font-bold text-black uppercase">Quality</span>
                  <span className="text-2xl font-black">{reviewResult ? `${reviewResult.qualityScore}/10` : 'N/A'}</span>
                </div>
                <div className={`border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${reviewResult ? getSecurityColor(reviewResult.securityStatus) : 'bg-white'}`}>
                  <span className="block text-xs font-bold text-black uppercase">Security</span>
                  <span className="text-lg font-black">{reviewResult ? reviewResult.securityStatus : 'N/A'}</span>
                </div>
              </div>

              {/* Summary Section */}
              {reviewResult && (
                <div className="mt-8 bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                   <h4 className="font-black text-neo-pink uppercase text-lg mb-2">PR Summary</h4>
                   <p className="font-bold text-gray-800">{reviewResult.summary}</p>
                </div>
              )}

              {/* Display Result or Logs here depending on state */}
              <div className="mt-8 bg-black text-neo-green p-4 font-mono font-bold text-sm border-4 border-black overflow-hidden relative cursor-default">
                <div className="absolute top-0 left-0 w-full h-6 bg-gray-800 flex items-center px-2 gap-2 border-b-4 border-black">
                  <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500 border-2 border-black"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div>
                  <span className="text-xs text-gray-400 font-sans tracking-widest pl-2 uppercase">Review Terminal</span>
                </div>
                
                <div className="pt-8 opacity-90 text-left min-h-[120px]">
                  {reviewResult ? (
                    <div className="text-white prose prose-invert max-w-none text-sm leading-relaxed prose-h1:text-neo-yellow prose-h2:text-neo-pink prose-a:text-neo-blue pb-4">
                      <ReactMarkdown>{reviewResult.reviewMarkdown}</ReactMarkdown>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="animate-pulse">$ system initialised. ready for input...</p>
                      <div className="space-y-1 text-gray-400 opacity-60">
                        <p>» listener started on port 3000</p>
                        <p>» ai module: connected</p>
                        <p>» security engine: online</p>
                      </div>
                      <div className="w-2 h-4 bg-neo-green animate-pulse inline-block mt-2"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* --- RIGHT SIDEBAR --- */}
          <div className="space-y-8">
            <div className="neo-box p-6 bg-neo-pink relative overflow-hidden flex flex-col h-fit">
               <h3 className="text-3xl font-black uppercase mb-4 text-white neo-text-shadow leading-tight">Force Review</h3>
               <p className="font-bold mb-6 text-lg text-white">Roast any GitHub PR or GitLab MR URL instantly!</p>
               
               <div className="flex flex-col gap-4 mt-auto">
                 <input 
                   type="text" 
                   value={prUrl}
                   onChange={(e) => setPrUrl(e.target.value)}
                   placeholder="https://.../pull/123" 
                   className="w-full border-4 border-black px-4 py-3 font-bold placeholder-gray-500 text-black focus:outline-none focus:ring-4 focus:ring-neo-yellow transition-all"
                 />
                 
                 {errorMsg && (
                   <div className="bg-red-500 text-white font-bold p-3 border-4 border-black text-sm">
                     🚨 ERROR: {errorMsg}
                   </div>
                 )}

                 <button 
                  onClick={handleManualReview}
                  disabled={isReviewing || !prUrl}
                  className="neo-button bg-neo-yellow w-full text-xl hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-neo-yellow"
                 >
                   {isReviewing ? '🔎 ROASTING...' : '🔥 ENGINE START'}
                 </button>
               </div>
            </div>

            {/* --- SYSTEM SPECS --- */}
            <div className="neo-box bg-neo-green p-6 h-fit border-4 border-black">
              <h2 className="text-2xl font-black uppercase mb-4 text-white neo-text-shadow -rotate-1">
                Advanced Features
              </h2>
              <div className="space-y-4 text-sm font-bold">
                <div className="bg-white p-2 border-2 border-black flex justify-between">
                   <span>🛡️ Security Scan</span>
                   <span className="text-neo-pink">ENFORCED</span>
                </div>
                <div className="bg-white p-2 border-2 border-black flex justify-between">
                   <span>📊 Quality Scoring</span>
                   <span className="text-neo-blue">ACTIVE</span>
                </div>
                <div className="bg-white p-2 border-2 border-black flex justify-between">
                   <span>📝 Auto Summary</span>
                   <span className="text-neo-purple">ENABLED</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <footer className="text-center bg-white neo-box py-6 font-bold uppercase tracking-widest text-sm relative z-0">
          Built with NestJS, React & OpenAI API
        </footer>

      </div>
    </div>
  );
}

export default App;
