
import React, { useState, useEffect, useMemo } from 'react';
import type { ShortLink } from '../types';
import { CLASSES, SUBJECTS, CHAPTERS, SUBJECT_CODES } from '../constants';

interface LinkFormProps {
  onCreateLink: (link: Omit<ShortLink, 'id'>) => void;
}

const SelectInput: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & {label: string}> = ({label, id, children, ...props}) => (
    <div>
        <label htmlFor={id} className="block mb-2 text-sm font-medium text-slate-300">{label}</label>
        <select
            id={id}
            {...props}
            className="bg-slate-700 border border-slate-600 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block w-full p-2.5 transition"
        >
            {children}
        </select>
    </div>
);

export const LinkForm: React.FC<LinkFormProps> = ({ onCreateLink }) => {
  const [selectedClass, setSelectedClass] = useState<string>(CLASSES[0]);
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedChapter, setSelectedChapter] = useState<number>(CHAPTERS[0]);
  const [originalUrl, setOriginalUrl] = useState<string>('');

  const subjectOptions = useMemo(() => SUBJECTS[selectedClass] || [], [selectedClass]);

  useEffect(() => {
    if (subjectOptions.length > 0) {
      setSelectedSubject(subjectOptions[0]);
    } else {
      setSelectedSubject('');
    }
  }, [subjectOptions]);

  const generateShortCode = (): string => {
    if (!selectedClass || !selectedSubject || !selectedChapter) return '';

    const chapterStr = String(selectedChapter).padStart(2, '0');

    if (selectedClass === 'HSC') {
      const subjectCode = SUBJECT_CODES['HSC'][selectedSubject];
      return `H${subjectCode}${chapterStr}`;
    } else {
      const classCode = selectedClass === '9-10' ? '9' : selectedClass;
      const subjectCode = SUBJECT_CODES[selectedClass][selectedSubject];
      return `${classCode}${subjectCode}${chapterStr}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!originalUrl.trim()) {
      alert('Please enter a valid URL.');
      return;
    }

    const shortCode = generateShortCode();
    if (!shortCode) {
        alert('Please make valid selections for class, subject and chapter.');
        return;
    }

    onCreateLink({
      class: selectedClass,
      subject: selectedSubject,
      chapter: selectedChapter,
      originalUrl,
      shortCode,
    });
    setOriginalUrl('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SelectInput 
            label="Class" 
            id="class-select" 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)}
        >
          {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
        </SelectInput>

        <SelectInput 
            label="Subject" 
            id="subject-select"
            value={selectedSubject} 
            onChange={(e) => setSelectedSubject(e.target.value)} 
            disabled={!subjectOptions.length}
        >
          {subjectOptions.map(s => <option key={s} value={s}>{s}</option>)}
        </SelectInput>

        <SelectInput 
            label="Chapter" 
            id="chapter-select"
            value={selectedChapter} 
            onChange={(e) => setSelectedChapter(Number(e.target.value))}
        >
          {CHAPTERS.map(c => <option key={c} value={c}>{c}</option>)}
        </SelectInput>
      </div>

      <div>
        <label htmlFor="long-url" className="block mb-2 text-sm font-medium text-slate-300">Original URL</label>
        <input
          type="url"
          id="long-url"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          placeholder="https://your-long-link.com/goes-here"
          required
          className="bg-slate-700 border border-slate-600 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block w-full p-2.5 transition"
        />
      </div>

      <button
        type="submit"
        className="w-full text-white bg-cyan-600 hover:bg-cyan-700 focus:ring-4 focus:outline-none focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-3 text-center transition-transform transform hover:scale-[1.02] active:scale-[0.98]"
      >
        Generate Short Link
      </button>
    </form>
  );
};
