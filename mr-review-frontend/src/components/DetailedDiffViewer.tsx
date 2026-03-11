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
    <div className="glass-comic-card overflow-hidden mt-6 relative">
      <div className="bg-black text-white p-4 font-black uppercase tracking-widest flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="w-4 h-4 bg-neo-pink border-2 border-white rounded-full jitter" />
            <span>Code Compare Mission</span>
        </div>
        <div className="flex gap-2">
            <div className="px-3 py-1 bg-neo-blue text-black text-[10px] font-black rounded border-2 border-white">
                LIVE DIFF
            </div>
        </div>
      </div>
      <div className="max-h-[600px] overflow-auto custom-scrollbar bg-white/50 backdrop-blur-md">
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
                addedBackground: 'rgba(0, 182, 18, 0.1)',
                addedColor: '#000',
                removedBackground: 'rgba(255, 84, 112, 0.1)',
                removedColor: '#000',
                gutterBackground: 'rgba(0,0,0,0.05)',
                gutterColor: '#000',
              },
            },
            lineNumber: {
                color: '#000',
                fontWeight: '900',
                userSelect: 'none',
                opacity: 0.3,
            },
          }}
        />
      </div>
    </div>
  );
};
