
import React, { useState } from 'react';
import type { ShortLink } from '../types';
import { EditIcon } from './icons/EditIcon';
import { DeleteIcon } from './icons/DeleteIcon';
import { SaveIcon } from './icons/SaveIcon';
import { CancelIcon } from './icons/CancelIcon';

interface HistoryPanelProps {
  links: ShortLink[];
  onUpdateLink: (id: string, newOriginalUrl: string) => void;
  onDeleteLink: (id: string) => void;
}

const HistoryItem: React.FC<{
    link: ShortLink;
    isEditing: boolean;
    onStartEdit: (id: string, url: string) => void;
    onCancelEdit: () => void;
    onSave: (id: string) => void;
    onDelete: (id: string) => void;
    setEditedUrl: (url: string) => void;
    editedUrl: string;
}> = ({ link, isEditing, onStartEdit, onCancelEdit, onSave, onDelete, editedUrl, setEditedUrl }) => {

    return (
        <div className="p-4 bg-slate-700/50 rounded-lg transition-colors duration-300 hover:bg-slate-700">
            <div className="flex justify-between items-center mb-2">
                <a href={`https://www.example.com/${link.shortCode}`} target="_blank" rel="noopener noreferrer" className="font-mono text-cyan-400 font-bold text-lg hover:underline">{`/${link.shortCode}`}</a>
                <div className="flex items-center gap-2">
                    {isEditing ? (
                        <>
                            <button onClick={() => onSave(link.id)} className="p-1 text-green-400 hover:text-green-300 transition"><SaveIcon className="w-5 h-5" /></button>
                            <button onClick={onCancelEdit} className="p-1 text-slate-400 hover:text-slate-300 transition"><CancelIcon className="w-5 h-5" /></button>
                        </>
                    ) : (
                        <>
                            <button onClick={() => onStartEdit(link.id, link.originalUrl)} className="p-1 text-slate-400 hover:text-white transition"><EditIcon className="w-5 h-5" /></button>
                            <button onClick={() => onDelete(link.id)} className="p-1 text-red-500 hover:text-red-400 transition"><DeleteIcon className="w-5 h-5" /></button>
                        </>
                    )}
                </div>
            </div>
            {isEditing ? (
                <input 
                    type="url" 
                    value={editedUrl}
                    onChange={(e) => setEditedUrl(e.target.value)}
                    className="bg-slate-800 border border-slate-600 text-white text-sm rounded-md focus:ring-cyan-500 focus:border-cyan-500 block w-full p-2 transition"
                />
            ) : (
                <p className="text-sm text-slate-400 truncate" title={link.originalUrl}>{link.originalUrl}</p>
            )}
            <p className="text-xs text-slate-500 mt-2">{`Class: ${link.class}, Subject: ${link.subject}, Ch: ${link.chapter}`}</p>
        </div>
    )
}


export const HistoryPanel: React.FC<HistoryPanelProps> = ({ links, onUpdateLink, onDeleteLink }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedUrl, setEditedUrl] = useState<string>('');

  const handleStartEdit = (id: string, url: string) => {
    setEditingId(id);
    setEditedUrl(url);
  };
  
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditedUrl('');
  };

  const handleSave = (id: string) => {
    onUpdateLink(id, editedUrl);
    setEditingId(null);
    setEditedUrl('');
  };

  return (
    <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
      {links.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-slate-500">No links created yet.</p>
          <p className="text-sm text-slate-600">Your history will appear here.</p>
        </div>
      ) : (
        links.map(link => (
          <HistoryItem
            key={link.id}
            link={link}
            isEditing={editingId === link.id}
            onStartEdit={handleStartEdit}
            onCancelEdit={handleCancelEdit}
            onSave={handleSave}
            onDelete={onDeleteLink}
            editedUrl={editedUrl}
            setEditedUrl={setEditedUrl}
          />
        ))
      )}
    </div>
  );
};
