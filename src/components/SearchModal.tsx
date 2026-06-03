import { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import Fuse from 'fuse.js';
import { buildSearchIndex } from '@/data';

interface SearchModalProps {
  onClose: () => void;
}

export function SearchModal({ onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const searchIndex = useMemo(() => buildSearchIndex(), []);

  const fuse = useMemo(
    () =>
      new Fuse(searchIndex, {
        keys: ['title', 'content'],
        threshold: 0.3,
      }),
    [searchIndex]
  );

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return fuse.search(query).slice(0, 12);
  }, [query, fuse]);

  const groupedResults = useMemo(() => {
    const groups: Record<string, typeof results> = {};
    results.forEach((r) => {
      const cat = r.item.category;
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(r);
    });
    return groups;
  }, [results]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 72;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    onClose();
  };

  const highlightMatch = (text: string, queryText: string): React.ReactNode => {
    if (!queryText.trim()) return text;
    const regex = new RegExp(`(${queryText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <mark key={i} className="bg-[#DBEAFE] text-[#1E40AF] rounded px-0.5">
              {part}
            </mark>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </>
    );
  };

  const categoryColors: Record<string, string> = {
    'AI System': '#3B82F6',
    Capability: '#8B5CF6',
    Recommendation: '#10B981',
    Score: '#06B6D4',
    Verdict: '#F59E0B',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#0F172A]/50" />
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.96 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E2E8F0]">
          <Search size={20} className="text-[#94A3B8] flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI systems, capabilities, benchmarks..."
            className="flex-1 text-base text-[#1E293B] placeholder-[#94A3B8] bg-transparent outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#64748B] hover:bg-[#F1F5F9] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {query.trim() === '' ? (
            <div className="px-5 py-8 text-center text-[#94A3B8]">
              <Search size={32} className="mx-auto mb-3 opacity-40" />
              <p className="text-sm">Type to search across all AI systems, capabilities, and recommendations</p>
            </div>
          ) : results.length === 0 ? (
            <div className="px-5 py-8 text-center text-[#94A3B8]">
              <p className="text-sm">No results found for &quot;{query}&quot;</p>
            </div>
          ) : (
            <div className="py-2">
              {Object.entries(groupedResults).map(([category, categoryResults]) => (
                <div key={category} className="mb-2">
                  <div className="px-5 py-2 flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: categoryColors[category] || '#64748B' }}
                    />
                    <span className="text-xs font-semibold text-[#64748B] uppercase tracking-wide">
                      {category}
                    </span>
                    <span className="text-xs text-[#94A3B8]">({categoryResults.length})</span>
                  </div>
                  {categoryResults.map((result) => (
                    <button
                      key={`${result.item.title}-${result.item.sectionId}`}
                      onClick={() => scrollToSection(result.item.sectionId)}
                      className="w-full px-5 py-3 text-left hover:bg-[#F8FAFC] transition-colors flex items-center gap-3 group"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-[#1E293B] truncate">
                          {highlightMatch(result.item.title, query)}
                        </div>
                        <div className="text-xs text-[#64748B] truncate mt-0.5">
                          {highlightMatch(result.item.content, query)}
                        </div>
                      </div>
                      <ArrowRight
                        size={14}
                        className="text-[#CBD5E1] group-hover:text-[#3B82F6] transition-colors flex-shrink-0"
                      />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#94A3B8]">
          <span>{results.length} results</span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white rounded border border-[#E2E8F0] text-[10px] font-mono">
                ESC
              </kbd>
              to close
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
