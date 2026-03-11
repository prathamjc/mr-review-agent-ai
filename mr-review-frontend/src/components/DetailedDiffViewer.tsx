import React, { useEffect } from 'react';
import ReactDiffViewer, { DiffMethod } from 'react-diff-viewer-continued';
import Prism from 'prismjs';
import 'prismjs/themes/prism.css';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-python';

interface DetailedDiffViewerProps {
  oldValue: string;
  newValue: string;
  splitView?: boolean;
}

export const DetailedDiffViewer: React.FC<DetailedDiffViewerProps> = ({ 
  oldValue, 
  newValue, 
  splitView = true 
}) => {

  useEffect(() => {
    Prism.highlightAll();
  }, [oldValue, newValue]);

  const renderContent = (content: string) => {
    return (
      <span dangerouslySetInnerHTML={{ __html: Prism.highlight(content, Prism.languages.typescript, 'typescript') }} />
    );
  };

  return (
    <div className="glass-panel overflow-hidden mt-6 relative border border-slate-700 bg-slate-900/60">
      <div className="bg-slate-800/80 text-slate-300 p-4 border-b border-slate-700 flex justify-between items-center z-10 relative">
        <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-cyber-cyan rounded-full pulse-soft shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
            <span className="tech-title text-sm tracking-widest text-slate-200">Code Compare Mission</span>
        </div>
        <div className="flex gap-2">
            <div className="px-3 py-1 bg-cyber-cyan/10 text-cyber-cyan text-[10px] font-mono tracking-widest rounded border border-cyber-cyan/30 shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                LIVE DIFF
            </div>
        </div>
      </div>
      <div className="max-h-[600px] overflow-auto custom-scrollbar relative z-0 bg-cyber-darker/50">
        <ReactDiffViewer
          oldValue={oldValue}
          newValue={newValue}
          splitView={splitView}
          compareMethod={DiffMethod.LINES}
          renderContent={renderContent}
          styles={{
            variables: {
              light: {
                diffViewerBackground: 'transparent',
                addedBackground: 'rgba(16, 185, 129, 0.1)', // cyber-green/10
                addedColor: '#e2e8f0', // slate-200
                removedBackground: 'rgba(239, 68, 68, 0.1)', // cyber-red/10
                removedColor: '#e2e8f0', // slate-200
                gutterBackground: 'rgba(15, 23, 42, 0.4)', // slate-900/40
                gutterColor: '#64748b', // slate-500
                wordAddedBackground: 'rgba(16, 185, 129, 0.2)',
                wordRemovedBackground: 'rgba(239, 68, 68, 0.2)',
              },
            },
            lineNumber: {
                color: '#475569', // slate-600
                fontFamily: 'monospace',
                fontSize: '11px',
                userSelect: 'none',
            },
            contentText: {
                fontSize: '12px',
                fontFamily: 'monospace',
                color: '#cbd5e1', // slate-300
            }
          }}
        />
      </div>
    </div>
  );
};
