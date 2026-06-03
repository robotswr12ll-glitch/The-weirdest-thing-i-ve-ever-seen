import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { categories } from '@/data';
import { DynamicIcon } from './Icons';

interface FilterPanelProps {
  activeFilters: string[];
  onFilterChange: (filters: string[]) => void;
  onClose: () => void;
}

export function FilterPanel({ activeFilters, onFilterChange, onClose }: FilterPanelProps) {
  const toggleFilter = (id: string) => {
    if (activeFilters.includes(id)) {
      onFilterChange(activeFilters.filter((f) => f !== id));
    } else {
      onFilterChange([...activeFilters, id]);
    }
  };

  const clearAll = () => {
    onFilterChange([]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="fixed top-16 right-4 sm:right-8 z-[60] w-72 bg-white rounded-xl shadow-2xl border border-[#E2E8F0] overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E8F0]">
        <span className="text-sm font-semibold text-[#1E293B]">Filter Categories</span>
        <div className="flex items-center gap-1">
          {activeFilters.length > 0 && (
            <button
              onClick={clearAll}
              className="text-xs text-[#3B82F6] hover:text-[#2563EB] px-2 py-1 rounded hover:bg-[#EFF6FF] transition-colors"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#94A3B8] hover:text-[#64748B] hover:bg-[#F1F5F9] transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Filter Options */}
      <div className="p-2 max-h-[60vh] overflow-y-auto">
        {categories.map((cat) => {
          const isActive = activeFilters.includes(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => toggleFilter(cat.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 ${
                isActive
                  ? 'bg-[#EFF6FF] text-[#3B82F6]'
                  : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1E293B]'
              }`}
            >
              <div
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                  isActive
                    ? 'bg-[#3B82F6] border-[#3B82F6]'
                    : 'border-[#CBD5E1]'
                }`}
              >
                {isActive && <Check size={12} className="text-white" />}
              </div>
              <DynamicIcon name={cat.icon} size={16} className={isActive ? 'text-[#3B82F6]' : 'text-[#94A3B8]'} />
              <span className="text-sm font-medium flex-1">{cat.name}</span>
              <span className="text-xs text-[#94A3B8]">{cat.systems.length}</span>
            </button>
          );
        })}
      </div>

      {/* Footer hint */}
      <div className="px-4 py-2.5 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <p className="text-xs text-[#94A3B8]">Select multiple categories to filter results</p>
      </div>
    </motion.div>
  );
}
