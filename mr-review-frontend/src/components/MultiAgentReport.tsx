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
            className="flex items-center justify-center gap-2 p-2 px-4 border-4 border-black rounded-xl bg-white hover:bg-black hover:text-white transition-colors cursor-pointer group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            title="Download Markdown Report"
          >
            <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
            <span className="font-black uppercase text-xs">Export</span>
          </button>
        </div>
      </div>
      
      {report.masterSummary && (
        <div className="bg-black text-white p-8 border-b-4 border-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 bg-neo-pink text-xs font-black uppercase rotate-45 translate-x-12 -translate-y-2 w-40 text-center shadow-lg">Master Agent</div>
            <div className="flex items-start gap-6 relative z-10">
                <div className="bg-white p-3 rounded-lg rotate-3 group-hover:rotate-6 transition-transform">
                    <Eye className="text-black w-10 h-10" />
                </div>
                <div className="flex-1">
                    <h3 className="comic-title text-2xl text-neo-blue mb-2">Lead Engineer's Final Verdict</h3>
                    <div className="text-sm font-bold text-gray-300 leading-relaxed italic border-l-4 border-neo-blue pl-4 py-1">
                        {report.masterSummary}
                    </div>
                </div>
            </div>
        </div>
      )}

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
