import React, { useRef, useEffect, useState } from 'react';
import type { LinkResult as LinkResultType } from '../types';
import { CopyIcon } from './icons/CopyIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { CloseIcon } from './icons/CloseIcon';

// This is to inform TypeScript about the QRious library loaded from the CDN
declare var QRious: any;

interface LinkResultProps {
  result: LinkResultType;
  onClear: () => void;
}

export const LinkResult: React.FC<LinkResultProps> = ({ result, onClear }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copySuccess, setCopySuccess] = useState('');

  useEffect(() => {
    if (canvasRef.current && result.shortUrl) {
      new QRious({
        element: canvasRef.current,
        value: result.shortUrl,
        size: 200,
        background: 'white',
        foreground: '#083344', // A dark cyan color
        level: 'H',
      });
    }
  }, [result.shortUrl]);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.shortUrl).then(() => {
      setCopySuccess('Copied!');
      setTimeout(() => setCopySuccess(''), 2000);
    }, () => {
      setCopySuccess('Failed to copy');
      setTimeout(() => setCopySuccess(''), 2000);
    });
  };

  const handleDownload = () => {
    if (canvasRef.current) {
      const link = document.createElement('a');
      link.download = `qrcode-${result.shortUrl.split('/').pop()}.png`;
      link.href = canvasRef.current.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg ring-1 ring-white/10 relative animate-fade-in">
       <button onClick={onClear} className="absolute top-4 right-4 text-slate-400 hover:text-white transition">
        <CloseIcon className="w-6 h-6" />
      </button>
      <h2 className="text-2xl font-semibold text-white mb-4">Link Generated!</h2>
      <div className="flex flex-col items-center gap-6">
        <div className="w-full">
            <label htmlFor="short-url-result" className="block mb-2 text-sm font-medium text-slate-300">Short Link</label>
          <div className="flex">
            <input
              id="short-url-result"
              type="text"
              readOnly
              value={result.shortUrl}
              className="bg-slate-700 border border-slate-600 text-slate-300 text-sm rounded-l-lg focus:ring-cyan-500 focus:border-cyan-500 block w-full p-2.5"
            />
            <button
              onClick={handleCopy}
              className="bg-slate-600 hover:bg-slate-500 text-white p-2.5 rounded-r-lg transition relative"
            >
              <CopyIcon className="w-5 h-5"/>
              {copySuccess && <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded">{copySuccess}</span>}
            </button>
          </div>
           <p className="mt-2 text-xs text-slate-400 truncate">
            Original: <a href={result.originalUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">{result.originalUrl}</a>
          </p>
        </div>
        <div className="flex flex-col items-center gap-4">
          <canvas ref={canvasRef} className="rounded-lg shadow-md"></canvas>
          <p className="font-mono text-sm text-cyan-400 text-center break-all">{result.shortUrl}</p>
          <button
            onClick={handleDownload}
            className="w-full flex items-center justify-center gap-2 text-white bg-cyan-600 hover:bg-cyan-700 focus:ring-4 focus:outline-none focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-transform transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <DownloadIcon className="w-5 h-5"/>
            Download QR
          </button>
        </div>
      </div>
    </div>
  );
};