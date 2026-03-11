import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { AnalyzerPage } from './pages/AnalyzerPage';
import { ReportPage } from './pages/ReportPage';
import { Github, Zap, Shield, Target } from 'lucide-react';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans selection:bg-neo-blue selection:text-black">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-[100] p-4 pointer-events-none">
          <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto bg-white/40 backdrop-blur-xl border-4 border-black p-4 md:p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-3xl group">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="bg-black p-2 rotate-6 group-hover:rotate-12 transition-transform shadow-[4px_4px_0px_0px_rgba(252,226,5,1)]">
                   <Target className="text-white w-6 h-6 jitter" />
                </div>
                <span className="comic-title text-2xl md:text-3xl italic tracking-tighter">
                  AGENT <span className="text-neo-blue">REVIE<span className="text-neo-pink">WER</span></span>
                </span>
              </Link>
              
              <div className="hidden md:flex gap-8 text-xs font-black uppercase tracking-widest italic">
                <Link to="/" className="hover:text-neo-blue flex items-center gap-2 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-1 after:bg-neo-blue hover:after:w-full after:transition-all">
                  <Zap size={14} /> Mission Dashboard
                </Link>
                <Link to="/analyze" className="hover:text-neo-pink flex items-center gap-2 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-1 after:bg-neo-pink hover:after:w-full after:transition-all">
                  <Shield size={14} /> Analyze Payload
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-6">
               <div className="hidden sm:flex flex-col items-end">
                  <span className="text-[10px] font-black text-neo-purple uppercase italic">Rogue Operative</span>
                  <span className="text-sm font-black uppercase tracking-tighter">Developer #001</span>
               </div>
               <div className="w-10 h-10 rounded-full border-4 border-black bg-neo-yellow overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center">
                  <Github className="w-6 h-6" />
               </div>
            </div>
          </div>
        </nav>

        {/* Spacer for Fixed Nav */}
        <div className="h-32 md:h-40" />

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/analyze" element={<AnalyzerPage />} />
            <Route path="/report/:id" element={<ReportPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
