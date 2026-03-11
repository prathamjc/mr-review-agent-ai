import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { DetailedDiffViewer } from '../components/DetailedDiffViewer';
import { MultiAgentReport } from '../components/MultiAgentReport';
import { AiChatAssistant } from '../components/AiChatAssistant';
import { Shield, Zap, Target, Loader2, Rocket, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';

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
    <div className="min-h-screen flex items-center justify-center p-8 bg-cyber-darker relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-[100px] -z-10 pulse-soft" />
        <div className="glass-panel p-12 text-center relative overflow-hidden border border-slate-700">
            <Loader2 size={48} className="animate-spin text-cyber-cyan mx-auto mb-6" />
            <p className="tech-title text-2xl tracking-tight text-slate-200">Decrypting Mission Data...</p>
            <p className="text-xs font-mono uppercase tracking-widest text-slate-500 mt-4">Establishing Secure Uplink</p>
        </div>
    </div>
  );

  if (isError) return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-cyber-darker">
        <div className="bg-cyber-red/10 border border-cyber-red/30 p-8 rounded-2xl text-cyber-red font-mono flex items-center gap-4 shadow-[0_0_30px_rgba(239,68,68,0.1)]">
            <AlertTriangle size={32} />
            <div className="flex flex-col">
                <span className="text-sm font-bold uppercase tracking-widest text-slate-200 mb-1">Intelligence Interrupted</span>
                <span className="text-xs uppercase tracking-widest text-cyber-red">Connection failed or access denied.</span>
            </div>
        </div>
    </div>
  );

  if (!report) return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-cyber-darker">
        <div className="glass-panel p-12 text-center border-slate-700">
            <p className="tech-title text-2xl text-slate-300">Mission Not Found In Archives.</p>
            <p className="text-xs font-mono uppercase tracking-widest text-slate-500 mt-4">Verify payload ID and retry.</p>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen p-4 md:p-8 relative">
      <div className="max-w-7xl mx-auto space-y-8 md:space-y-12">
        {/* Header Section */}
        <header className="relative mt-4">
          <div className="absolute -top-6 left-6 bg-slate-900 border border-cyber-purple/50 text-cyber-purple px-4 py-1 font-mono text-[10px] uppercase tracking-widest rounded-full shadow-[0_0_10px_rgba(139,92,246,0.2)] z-10 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-cyber-purple rounded-full animate-pulse" />
              MISSION DEBRIEFING #{(id || '').slice(-6).toUpperCase()}
          </div>
          <div className="glass-panel p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-slate-700">
            <div className="flex-1 mt-4 md:mt-0">
                <div className="flex items-center gap-4 mb-4">
                    <span className="bg-slate-800 text-slate-300 border border-slate-700 px-3 py-1 font-mono text-[10px] uppercase tracking-widest rounded flex items-center gap-2">
                        <Target size={12} className="text-cyber-cyan" /> Target: {report.owner}/{report.repo}
                    </span>
                </div>
                <h1 className="tech-title text-3xl md:text-5xl mb-4 leading-tight text-slate-100">
                    {report.summary}
                </h1>
                <div className="flex flex-wrap items-center gap-4 md:gap-6 font-mono uppercase text-[10px] tracking-widest text-slate-400">
                    <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800">
                        <Rocket size={14} className="text-cyber-purple" /> PR #{report.prNumber}
                    </div>
                    <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800">
                        <Shield size={14} className="text-cyber-cyan" /> Risk Score: <span className="text-slate-200">{report.riskScore}/10</span>
                    </div>
                </div>
            </div>
            
            <div className="flex flex-col gap-4 w-full md:w-auto mt-4 md:mt-0">
                <button
                  onClick={async () => {
                    try {
                      await axios.post(`http://localhost:3000/review/${id}/comment`);
                      alert('Comment posted to pull request');
                    } catch (err: any) {
                      alert('Failed to post comment: ' + err.message);
                    }
                  }}
                  className="px-6 py-4 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 hover:border-cyber-cyan hover:bg-cyber-cyan/10 hover:text-cyber-cyan transition-all font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-3 group"
                >
                    <Rocket size={16} className="group-hover:-translate-y-1 transition-transform" /> Sync to GitHub
                </button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* The Integrated Multi-Agent Report */}
            <MultiAgentReport report={report} />

            {/* Diff Viewer */}
            <div className="relative mt-8">
                <div className="absolute -top-4 right-6 bg-slate-900 border border-slate-700 text-slate-400 px-3 py-1 font-mono text-[10px] uppercase tracking-widest rounded-full z-10 shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                    Payload Diff View
                </div>
                <DetailedDiffViewer 
                  oldValue={report.originalCode || ''} 
                  newValue={report.newCode || ''} 
                  splitView={true}
                />
            </div>
          </div>

          {/* Sidebar Area */}
          <aside className="space-y-6 mt-6">
            {/* The Integrated AI Chat Assistant */}
            <div className="relative">
                <AiChatAssistant prId={id || ''} />
            </div>

            <div className="glass-panel p-6 bg-slate-900/60 border border-slate-800 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-purple/10 blur-3xl rounded-full -z-10 group-hover:bg-cyber-purple/20 transition-colors" />
              <h3 className="tech-title text-xl mb-6 flex items-center gap-3 text-slate-200">
                  <Zap className="text-cyber-purple" size={20} /> AI Confidence
              </h3>
              <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden mb-4 border border-slate-700">
                <div 
                  className="bg-cyber-purple h-full rounded-full pulse-soft shadow-[0_0_10px_rgba(139,92,246,0.5)]" 
                  style={{ width: `${report.confidenceScore * 10}%` }}
                />
              </div>
              <p className="font-mono uppercase text-[10px] tracking-widest text-slate-400 flex justify-between">
                  <span>Agent Consensus:</span>
                  <span className="text-cyber-purple">{report.confidenceScore * 10}%</span>
              </p>
            </div>

            <div className="glass-panel p-6 bg-slate-900/60 border border-slate-800">
              <h3 className="tech-title text-xl mb-6 flex items-center gap-3 text-slate-200">
                  <Shield size={20} className="text-cyber-cyan" /> Mission Ops
              </h3>
              <div className="space-y-4">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 flex flex-col gap-1">
                    <p className="text-[9px] font-mono uppercase tracking-widest text-slate-500">Verdict Status</p>
                    <p className={cn(
                        "font-mono font-bold text-sm uppercase tracking-wider",
                        report.mergeRecommendation === 'APPROVE' ? "text-cyber-green" : "text-cyber-red"
                    )}>
                        {report.mergeRecommendation}
                    </p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 flex flex-col gap-1">
                    <p className="text-[9px] font-mono uppercase tracking-widest text-slate-500">Security / Risk Level</p>
                    <p className={cn(
                        "font-mono font-bold text-sm uppercase tracking-wider",
                        report.riskScore > 7 ? 'text-cyber-red' : report.riskScore > 4 ? 'text-yellow-500' : 'text-cyber-green'
                    )}>
                        {report.riskScore > 7 ? 'High Danger' : report.riskScore > 4 ? 'Elevated' : 'Secure'}
                    </p>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 bg-slate-900/60 border border-slate-800 border-dashed">
              <h3 className="tech-title text-xl mb-4 text-slate-200">Tactical Directives</h3>
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-6 pb-4 border-b border-slate-800">Suggested Maneuvers & Test Cases</p>
              <ul className="space-y-4 overflow-y-auto max-h-[300px] custom-scrollbar pr-2">
                {report.testCases?.map((tc: any, idx: number) => (
                  <li key={idx} className="flex gap-3 group items-start bg-slate-800/30 p-3 rounded-lg border border-slate-800 hover:border-cyber-cyan/30 transition-colors">
                    <div className="w-1.5 h-1.5 bg-cyber-cyan rounded-full mt-1.5 shrink-0 group-hover:shadow-[0_0_5px_rgba(6,182,212,1)]" />
                    <span className="text-sm leading-relaxed text-slate-300 font-sans">{tc.description}</span>
                  </li>
                ))}
                {(!report.testCases || report.testCases.length === 0) && (
                    <li className="text-[10px] font-mono uppercase text-slate-500 text-center py-4 bg-slate-800/30 rounded-lg border border-slate-800 border-dashed">
                        No tactical data points generated.
                    </li>
                )}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
