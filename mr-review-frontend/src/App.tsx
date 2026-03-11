import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { AnalyzerPage } from './pages/AnalyzerPage';
import { ReportPage } from './pages/ReportPage';
import { Github, Zap, Shield, Target } from 'lucide-react';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans selection:bg-cyber-cyan selection:text-white bg-cyber-darker text-slate-300">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-[100] border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto flex justify-between items-center p-4 md:px-8 md:py-4">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="bg-slate-800 p-2 rounded-xl border border-slate-700 group-hover:border-cyber-cyan transition-colors shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                   <Target className="text-cyber-cyan w-6 h-6 pulse-soft" />
                </div>
                <span className="tech-title text-xl md:text-2xl tracking-tight">
                  AGENT <span className="text-slate-400 font-light">REVIE<span className="text-cyber-cyan font-bold glow-text">WER</span></span>
                </span>
              </Link>
              
              <div className="hidden md:flex gap-8 text-[11px] font-mono uppercase tracking-widest text-slate-400">
                <Link to="/" className="hover:text-cyber-cyan flex items-center gap-2 transition-colors relative group/link">
                  <Zap size={14} /> Mission Dashboard
                  <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-cyber-cyan group-hover/link:w-full transition-all shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                </Link>
                <Link to="/analyze" className="hover:text-cyber-purple flex items-center gap-2 transition-colors relative group/link">
                  <Shield size={14} /> Analyze Payload
                  <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-cyber-purple group-hover/link:w-full transition-all shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-6">
               <div className="hidden sm:flex flex-col items-end">
                  <span className="text-[10px] font-mono text-cyber-cyan uppercase tracking-widest">Rogue Operative</span>
                  <span className="text-xs font-mono uppercase tracking-widest text-slate-300">Developer #001</span>
               </div>
               <div className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800 overflow-hidden flex items-center justify-center glow-border">
                  <Github className="w-5 h-5 text-slate-300" />
               </div>
            </div>
          </div>
        </nav>

        {/* Spacer for Fixed Nav */}
        <div className="h-24 md:h-28" />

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
