
import React, { useState, useCallback } from 'react';
import type { ShortLink, LinkResult as LinkResultType } from './types';
import { LinkForm } from './components/LinkForm';
import { LinkResult } from './components/LinkResult';
import { HistoryPanel } from './components/HistoryPanel';
import { LinkIcon } from './components/icons/LinkIcon';

const App: React.FC = () => {
  const [links, setLinks] = useState<ShortLink[]>([]);
  const [result, setResult] = useState<LinkResultType | null>(null);

  const handleCreateLink = useCallback((newLink: Omit<ShortLink, 'id'>) => {
    const existingLink = links.find(link => link.shortCode === newLink.shortCode);
    if (existingLink) {
        alert("A short link for this Class, Subject, and Chapter already exists. Please edit it from the history panel.");
        return;
    }

    const linkWithId: ShortLink = { ...newLink, id: Date.now().toString() };
    setLinks(prevLinks => [linkWithId, ...prevLinks]);
    setResult({ shortUrl: `https://www.example.com/${linkWithId.shortCode}`, originalUrl: linkWithId.originalUrl });
  }, [links]);

  const handleUpdateLink = useCallback((id: string, newOriginalUrl: string) => {
    setLinks(prevLinks =>
      prevLinks.map(link =>
        link.id === id ? { ...link, originalUrl: newOriginalUrl } : link
      )
    );
  }, []);

  const handleDeleteLink = useCallback((id: string) => {
    setLinks(prevLinks => prevLinks.filter(link => link.id !== id));
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
          <div className="inline-flex items-center gap-3">
            <LinkIcon className="w-10 h-10 text-cyan-400" />
            <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
              EduLink Shortener
            </h1>
          </div>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Create structured, memorable short links and QR codes for your educational materials.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg ring-1 ring-white/10">
              <h2 className="text-2xl font-semibold text-white mb-6 border-b border-slate-700 pb-4">Create New Link</h2>
              <LinkForm onCreateLink={handleCreateLink} />
            </div>
            {result && <LinkResult result={result} onClear={() => setResult(null)} />}
          </div>

          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg h-full ring-1 ring-white/10">
                <h2 className="text-2xl font-semibold text-white mb-6 border-b border-slate-700 pb-4">History</h2>
                <HistoryPanel links={links} onUpdateLink={handleUpdateLink} onDeleteLink={handleDeleteLink} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
