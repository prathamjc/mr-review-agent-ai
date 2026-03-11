import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { DetailedDiffViewer } from '../components/DetailedDiffViewer';
import { MultiAgentReport } from '../components/MultiAgentReport';
import { AiChatAssistant } from '../components/AiChatAssistant';
import { Shield, Zap, Target, Loader2, Rocket, AlertTriangle } from 'lucide-react';

export const ReportPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const { data: report, isLoading, isError } = useQuery({
    queryKey: ['report', id],
    queryFn: async () => {
      const response = await axios.get(`http://localhost:3000/review/${id}`);
      return response.data;
    }
  });

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center p-8">
        <div className="glass-comic-card p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 shimmer -z-10 opacity-30" />
            <Loader2 size={64} className="animate-spin text-neo-blue mx-auto mb-6" />
            <p className="comic-title text-3xl">Decrypting Mission Data...</p>
        </div>
    </div>
  );

  if (isError) return (
    <div className="min-h-screen flex items-center justify-center p-8">
        <div className="bg-neo-pink border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-2xl text-white font-black flex items-center gap-4">
            <AlertTriangle size={32} />
            <span className="comic-title text-2xl uppercase">Intelligence Interrupted!</span>
        </div>
    </div>
  );

  if (!report) return (
    <div className="min-h-screen flex items-center justify-center p-8">
        <div className="glass-comic-card p-12 text-center">
            <p className="comic-title text-2xl">Mission Not Found In Archives.</p>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen p-4 md:p-8 relative">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section */}
        <header className="relative">
          <div className="absolute -top-12 -left-4 bg-neo-purple text-white px-4 py-1 font-black text-xs uppercase italic rotate-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              MISSION DEBRIEFING #{(id || '').slice(-6).toUpperCase()}
          </div>
          <div className="glass-comic-card p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 border-neo-blue">
            <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                    <span className="bg-black text-white px-3 py-1 font-black text-xs uppercase tracking-tighter">
                        Payload Target: {report.owner}/{report.repo}
                    </span>
                </div>
                <h1 className="comic-title text-4xl md:text-6xl mb-4 italic leading-tight">
                    "{report.summary}"
                </h1>
                <div className="flex items-center gap-6 font-black uppercase text-xs text-black/60">
                    <div className="flex items-center gap-2">
                        <Target size={14} className="text-neo-pink" /> PR #{report.prNumber}
                    </div>
                    <div className="flex items-center gap-2">
                        <Shield size={14} className="text-neo-blue" /> Risk Score: {report.riskScore}/10
                    </div>
                </div>
            </div>
            
            <div className="flex flex-col gap-4 w-full md:w-auto">
                <button
                  onClick={async () => {
                    try {
                      await axios.post(`http://localhost:3000/review/${id}/comment`);
                      alert('Comment posted to pull request');
                    } catch (err: any) {
                      alert('Failed to post comment: ' + err.message);
                    }
                  }}
                  className="neo-button bg-neo-blue text-black flex items-center justify-center gap-2 group"
                >
                    <Rocket size={20} className="group-hover:jitter" /> EXPORT TO GITHUB
                </button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-12">
            {/* The Integrated Multi-Agent Report */}
            <MultiAgentReport report={report} />

            {/* Diff Viewer */}
            <div className="relative">
                <div className="absolute -top-10 left-10 bg-neo-pink text-white px-4 py-1 font-black text-[10px] uppercase italic -rotate-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] z-10">
                    SENSORY PAYLOAD (CODE DIFF)
                </div>
                <DetailedDiffViewer 
                  oldValue={report.originalCode || ''} 
                  newValue={report.newCode || ''} 
                  splitView={true}
                />
            </div>
          </div>

          {/* Sidebar Area */}
          <aside className="space-y-12">
            {/* The Integrated AI Chat Assistant */}
            <div className="relative">
                <div className="absolute -top-10 right-10 bg-neo-blue text-white px-4 py-1 font-black text-[10px] uppercase italic rotate-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] z-10">
                    SQUAD COMMS (AI CHAT)
                </div>
                <AiChatAssistant prId={id || ''} />
            </div>

            <div className="glass-comic-card p-8 bg-white/60 border-neo-purple">
              <h3 className="comic-title text-2xl mb-6 flex items-center gap-3 italic">
                  <Zap className="text-neo-yellow" /> AI CONFIDENCE
              </h3>
              <div className="relative h-6 bg-black p-1 border-2 border-black rounded-full overflow-hidden mb-4 shadow-[4px_4px_0px_0px_rgba(157,78,221,1)]">
                <div 
                  className="bg-neo-purple h-full rounded-full shimmer" 
                  style={{ width: `${report.confidenceScore * 10}%` }}
                />
              </div>
              <p className="font-black italic uppercase text-xs text-center tracking-widest">
                  Agent Consensus: {report.confidenceScore * 10}%
              </p>
            </div>

            <div className="glass-comic-card p-8 bg-black text-white border-white">
              <h3 className="comic-title text-2xl mb-8 flex items-center gap-3 italic text-neo-yellow">
                  <Shield size={24} /> MISSION OPS
              </h3>
              <div className="space-y-6">
                <div className="border-l-4 border-neo-blue pl-4 py-1">
                    <p className="text-[10px] font-black uppercase text-neo-blue mb-1">Status</p>
                    <p className="font-black italic text-lg">{report.mergeRecommendation}</p>
                </div>
                <div className="border-l-4 border-neo-pink pl-4 py-1">
                    <p className="text-[10px] font-black uppercase text-neo-pink mb-1">Risk Level</p>
                    <p className="font-black italic text-lg">{report.riskScore > 7 ? 'HIGH DANGER' : report.riskScore > 4 ? 'ELEVATED' : 'SECURE'}</p>
                </div>
              </div>
            </div>

            <div className="glass-comic-card p-8 border-dashed bg-white/20">
              <h3 className="comic-title text-2xl mb-6 italic underline decoration-neo-blue underline-offset-4">TACTICAL OPS</h3>
              <p className="text-xs font-black uppercase tracking-widest text-black/50 mb-6 italic">Suggested Maneuvers (Test Cases)</p>
              <ul className="space-y-4">
                {report.testCases?.map((tc: any, idx: number) => (
                  <li key={idx} className="flex gap-4 group">
                    <div className="bg-neo-blue w-2 h-2 rounded-full mt-1.5 group-hover:scale-150 transition-transform" />
                    <span className="font-bold text-sm leading-relaxed text-black/80 italic">{tc.description}</span>
                  </li>
                ))}
                {(!report.testCases || report.testCases.length === 0) && (
                    <li className="text-xs font-black uppercase italic text-gray-400">No tactical data points provided.</li>
                )}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
