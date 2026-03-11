import React, { useState } from 'react';
import { Shield, Bug, Zap, Activity, FileText, CheckCircle, AlertTriangle, Download, Paintbrush, BookOpen, Eye, Package } from 'lucide-react';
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
    codeStyleFeedback: string;
    documentationFeedback: string;
    accessibilityIssues: string[];
    dependencyAnalysis: string;
    masterSummary?: string;
    riskScore: number;
    mergeRecommendation: string;
  };
}

export const MultiAgentReport: React.FC<MultiAgentReportProps> = ({ report }) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'bugs' | 'security' | 'quality' | 'performance' | 'tests' | 'style' | 'docs' | 'a11y' | 'deps'>('summary');

  const tabs = [
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'bugs', label: 'Bugs', icon: Bug, count: report.bugsDetected.length },
    { id: 'security', label: 'Security', icon: Shield, count: report.securityIssues.length },
    { id: 'quality', label: 'Quality', icon: Activity },
    { id: 'style', label: 'Style', icon: Paintbrush },
    { id: 'performance', label: 'Performance', icon: Zap },
    { id: 'docs', label: 'Docs', icon: BookOpen },
    { id: 'tests', label: 'Test Cases', icon: CheckCircle },
    { id: 'a11y', label: 'Access', icon: Eye, count: report.accessibilityIssues?.length || 0 },
    { id: 'deps', label: 'Deps', icon: Package },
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
      case 'style':
        return <div className="prose prose-slate max-w-none">{report.codeStyleFeedback}</div>;
      case 'performance':
        return <div className="prose prose-slate max-w-none">{report.performanceAnalysis}</div>;
      case 'docs':
        return <div className="prose prose-slate max-w-none">{report.documentationFeedback}</div>;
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
      case 'a11y':
        return (
          <ul className="space-y-2">
            {(report.accessibilityIssues || []).length > 0 ? (
              report.accessibilityIssues.map((issue, i) => (
                <li key={i} className="flex items-start gap-2 text-purple-700">
                  <Eye size={16} className="mt-1 flex-shrink-0" />
                  <span>{issue}</span>
                </li>
              ))
            ) : (
              <li className="text-green-600">No accessibility issues identified.</li>
            )}
          </ul>
        );
      case 'deps':
        return <div className="prose prose-slate max-w-none">{report.dependencyAnalysis}</div>;
    }
  };

  return (
    <div className="glass-panel overflow-hidden mt-6 relative">
      <div className="absolute top-4 right-4 bg-cyber-purple/20 border border-cyber-purple text-cyber-purple px-3 py-1 text-[10px] font-mono tracking-widest uppercase z-20 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.3)]">
          Deep Scan Complete
      </div>
      
      <div className="border-b border-slate-700 bg-slate-800/50 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
            <h2 className="tech-title text-2xl md:text-3xl text-slate-100 mb-1">A.I. Neural Report</h2>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cyber-cyan glow-text mt-2 flex items-center gap-2">
               <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-pulse" />
               Multi-Agent Intelligence Active
            </p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="flex-1 md:flex-none flex items-center justify-between gap-4 bg-slate-900/80 px-5 py-3 border border-slate-700 rounded-xl">
            <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">Risk Coefficient:</span>
            <span className={cn(
              "text-lg font-bold font-mono",
              report.riskScore > 7 ? "text-cyber-red glow-text" : report.riskScore > 4 ? "text-yellow-500" : "text-cyber-green glow-text"
            )}>
              {report.riskScore}/10
            </span>
          </div>
          <div className={cn(
            "flex-1 md:flex-none px-6 py-3 border rounded-xl font-mono text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all",
            report.mergeRecommendation === 'APPROVE' 
              ? "bg-cyber-green/10 border-cyber-green/50 text-cyber-green shadow-[0_0_15px_rgba(16,185,129,0.2)]" 
              : "bg-cyber-red/10 border-cyber-red/50 text-cyber-red shadow-[0_0_15px_rgba(239,68,68,0.2)]"
          )}>
            {report.mergeRecommendation === 'APPROVE' ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
            {report.mergeRecommendation}
          </div>
          <button 
            onClick={() => {
              const mdContent = `# AI Report Summary
${report.summary}

## Logical Bugs
${report.bugsDetected.length ? report.bugsDetected.map(b => '- ' + b).join('\\n') : 'None'}

## Security Issues
${report.securityIssues.length ? report.securityIssues.map(s => '- ' + s).join('\\n') : 'None'}

## Accessibility Issues
${(report.accessibilityIssues || []).length ? report.accessibilityIssues.map(a => '- ' + a).join('\\n') : 'None'}

## Quality Feedback
${report.qualityFeedback}

## Code Style
${report.codeStyleFeedback}

## Performance Analysis
${report.performanceAnalysis}

## Dependency Analysis
${report.dependencyAnalysis}

## Documentation
${report.documentationFeedback}

## Suggested Test Cases
${report.suggestedTestCases.map(t => '- ' + t).join('\n')}
`;
              const blob = new Blob([mdContent], { type: 'text/markdown' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'ai-review-report.md';
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="flex items-center justify-center gap-2 px-5 py-3 border border-slate-700 rounded-xl bg-slate-800 text-slate-300 hover:bg-cyber-cyan hover:border-cyber-cyan hover:text-black transition-all cursor-pointer group"
            title="Download Markdown Report"
          >
            <Download size={16} className="group-hover:-translate-y-1 transition-transform" />
            <span className="font-mono text-[10px] uppercase tracking-widest hidden md:inline">Export</span>
          </button>
        </div>
      </div>
      
      {report.masterSummary && (
        <div className="bg-slate-900/60 p-8 border-b border-slate-700 relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-cyber-purple/10 to-transparent pointer-events-none" />
            <div className="absolute top-4 right-4 text-[10px] font-mono tracking-widest text-cyber-purple/50 uppercase">STAFF_ENGINEER_NODE_01</div>
            
            <div className="flex flex-col md:flex-row items-start gap-8 relative z-10">
                <div className="hidden md:flex p-4 rounded-2xl bg-slate-800/80 border border-slate-700 shadow-[0_0_20px_rgba(139,92,246,0.15)] group-hover:border-cyber-purple/50 transition-colors">
                    <Eye className="text-cyber-purple w-8 h-8 pulse-soft" />
                </div>
                <div className="flex-1">
                    <h3 className="tech-title text-xl text-slate-200 mb-4 flex items-center gap-3">
                        Lead Engineer's Verdict
                        <span className="h-px bg-slate-700 flex-1 hidden sm:block" />
                    </h3>
                    <div className="text-sm font-sans text-slate-300 leading-relaxed border-l-2 border-cyber-purple pl-5 py-1">
                        {report.masterSummary}
                    </div>
                </div>
            </div>
        </div>
      )}

      <div className="flex border-b border-slate-700 overflow-x-auto bg-slate-900/40 no-scrollbar custom-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-2 px-6 py-4 font-mono uppercase text-[10px] tracking-widest border-r border-slate-700 transition-all whitespace-nowrap relative group",
              activeTab === tab.id ? "bg-slate-800 text-cyber-cyan" : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/50"
            )}
          >
            <tab.icon size={14} className={cn(activeTab === tab.id ? "text-cyber-cyan" : "text-slate-500 group-hover:text-slate-400")} />
            {tab.label}
            {tab.count !== undefined && (
              <span className={cn(
                "ml-2 text-[9px] px-1.5 py-0.5 rounded-full border border-current",
                tab.count > 0 
                  ? (tab.id === 'bugs' ? "bg-cyber-red/10 text-cyber-red" : "bg-cyber-purple/10 text-cyber-purple") 
                  : "bg-cyber-green/10 text-cyber-green"
              )}>
                {tab.count}
              </span>
            )}
            {activeTab === tab.id && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-cyber-cyan shadow-[0_-2px_10px_rgba(6,182,212,0.5)]" />}
          </button>
        ))}
      </div>

      <div className="p-8 md:p-12 bg-slate-900/40 min-h-[300px] leading-relaxed relative">
          <div className="prose prose-invert prose-slate max-w-none prose-headings:tech-title prose-headings:text-slate-200 prose-p:text-slate-300 prose-a:text-cyber-cyan prose-strong:text-slate-100">
            {renderContent()}
          </div>
      </div>
    </div>
  );
};
