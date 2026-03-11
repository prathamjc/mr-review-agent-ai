import React, { useState } from 'react';
import { Shield, Bug, Zap, Activity, FileText, CheckCircle, AlertTriangle } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MultiAgentReportProps {
  report: {
    summary: string;
    bugsDetected: string[];
    securityIssues: string[];
    qualityFeedback: string;
    performanceAnalysis: string;
    suggestedTestCases: string[];
    riskScore: number;
    mergeRecommendation: string;
  };
}

export const MultiAgentReport: React.FC<MultiAgentReportProps> = ({ report }) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'bugs' | 'security' | 'quality' | 'performance' | 'tests'>('summary');

  const tabs = [
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'bugs', label: 'Bugs', icon: Bug, count: report.bugsDetected.length },
    { id: 'security', label: 'Security', icon: Shield, count: report.securityIssues.length },
    { id: 'quality', label: 'Quality', icon: Activity },
    { id: 'performance', label: 'Performance', icon: Zap },
    { id: 'tests', label: 'Test Cases', icon: CheckCircle },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'summary':
        return <p className="text-gray-700 leading-relaxed">{report.summary}</p>;
      case 'bugs':
        return (
          <ul className="space-y-2">
            {report.bugsDetected.length > 0 ? (
              report.bugsDetected.map((bug, i) => (
                <li key={i} className="flex items-start gap-2 text-red-700">
                  <Bug size={16} className="mt-1 flex-shrink-0" />
                  <span>{bug}</span>
                </li>
              ))
            ) : (
              <li className="text-green-600">No logical bugs detected!</li>
            )}
          </ul>
        );
      case 'security':
        return (
          <ul className="space-y-2">
            {report.securityIssues.length > 0 ? (
              report.securityIssues.map((issue, i) => (
                <li key={i} className="flex items-start gap-2 text-orange-700">
                  <Shield size={16} className="mt-1 flex-shrink-0" />
                  <span>{issue}</span>
                </li>
              ))
            ) : (
              <li className="text-green-600">No security vulnerabilities found.</li>
            )}
          </ul>
        );
      case 'quality':
        return <div className="prose prose-slate max-w-none">{report.qualityFeedback}</div>;
      case 'performance':
        return <div className="prose prose-slate max-w-none">{report.performanceAnalysis}</div>;
      case 'tests':
        return (
          <ul className="space-y-2">
            {report.suggestedTestCases.map((test, i) => (
              <li key={i} className="flex items-start gap-2 text-blue-700">
                <CheckCircle size={16} className="mt-1 flex-shrink-0" />
                <span>{test}</span>
              </li>
            ))}
          </ul>
        );
    }
  };

  return (
    <div className="glass-comic-card overflow-hidden mt-6 relative">
      <div className="absolute top-4 right-4 bg-neo-purple text-white px-2 py-0.5 text-[10px] font-black uppercase z-20 jitter">
          Top Secret Analysis
      </div>
      
      <div className="border-b-4 border-black bg-neo-yellow p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
            <h2 className="comic-title text-3xl italic">A.I. Mission Report</h2>
            <p className="font-black text-xs uppercase tracking-widest text-black/60 mt-1">Multi-Agent Intelligence Active</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="flex-1 md:flex-none flex items-center justify-between gap-3 bg-white px-4 py-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl">
            <span className="font-black uppercase text-xs">Risk Matrix:</span>
            <span className={cn(
              "text-xl font-black",
              report.riskScore > 7 ? "text-red-500" : report.riskScore > 4 ? "text-orange-500" : "text-neo-green"
            )}>
              {report.riskScore}/10
            </span>
          </div>
          <div className={cn(
            "flex-1 md:flex-none px-6 py-2 border-4 border-black rounded-xl font-black uppercase text-sm flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
            report.mergeRecommendation === 'APPROVE' ? "bg-neo-green text-white" : "bg-neo-pink text-white"
          )}>
            {report.mergeRecommendation === 'APPROVE' ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
            {report.mergeRecommendation}
          </div>
        </div>
      </div>

      <div className="flex border-b-4 border-black overflow-x-auto bg-white/50 backdrop-blur-md no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-2 px-8 py-5 font-black uppercase text-xs border-r-4 border-black transition-all whitespace-nowrap relative group",
              activeTab === tab.id ? "bg-black text-white" : "hover:bg-neo-blue/20"
            )}
          >
            <tab.icon size={16} className={cn(activeTab === tab.id ? "animate-pulse" : "group-hover:rotate-12 transition-transform")} />
            {tab.label}
            {tab.count !== undefined && (
              <span className={cn(
                "ml-1 text-[10px] px-1.5 py-0.5 rounded-full border-2 border-current font-black",
                tab.count > 0 ? (tab.id === 'bugs' ? "bg-neo-pink text-white" : "bg-neo-purple text-white") : "bg-neo-green text-white"
              )}>
                {tab.count}
              </span>
            )}
            {activeTab === tab.id && <div className="absolute bottom-0 left-0 w-full h-1 bg-neo-yellow" />}
          </button>
        ))}
      </div>

      <div className="p-8 md:p-12 bg-white/40 min-h-[300px] leading-relaxed relative">
          <div className="prose prose-slate max-w-none prose-headings:comic-title prose-headings:text-2xl prose-p:font-bold prose-p:text-gray-800 font-bold">
            {renderContent()}
          </div>
      </div>
    </div>
  );
};
