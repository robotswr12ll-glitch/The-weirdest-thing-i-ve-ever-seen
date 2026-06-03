import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown } from 'lucide-react';
import { capabilityMatrix, capabilitySystems, ratingColors, type Rating } from '@/data';
import { useInView } from '@/hooks/useInView';

const ratingOrder: Record<Rating, number> = { Excellent: 4, Good: 3, Limited: 2, Weak: 1 };

export function CapabilityMatrixSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [sortSystem, setSortSystem] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(false);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const el = tableContainerRef.current;
    if (!el) return;
    const checkScroll = () => {
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
    };
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const handleSort = (system: string) => {
    if (sortSystem === system) {
      setSortAsc(!sortAsc);
    } else {
      setSortSystem(system);
      setSortAsc(false);
    }
  };

  const sortedMatrix = [...capabilityMatrix].sort((a, b) => {
    if (!sortSystem) return 0;
    const aVal = ratingOrder[a.ratings[sortSystem] || 'Weak'];
    const bVal = ratingOrder[b.ratings[sortSystem] || 'Weak'];
    return sortAsc ? aVal - bVal : bVal - aVal;
  });

  const systemDotColors: Record<string, string> = {
    ChatGPT: '#3B82F6', Claude: '#8B5CF6', Gemini: '#10B981', Grok: '#F59E0B',
    Kimi: '#EF4444', DeepSeek: '#06B6D4', Perplexity: '#06B6D4', Mistral: '#EC4899',
    Copilot: '#3B82F6', Qwen: '#6366F1', 'Meta AI': '#3B82F6', 'Char.AI': '#F59E0B',
    Replika: '#EC4899',
  };

  return (
    <section id="capability-matrix" className="py-20 bg-white">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Title */}
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-center text-[#1E293B] mb-4">
            Capability Matrix
          </h2>
          <p className="text-center text-[#64748B] mb-2 max-w-2xl mx-auto">
            22 dimensions evaluated across 14 AI systems. Click any column header to sort.
          </p>
          <p className="text-center text-xs text-[#94A3B8] mb-8">
            Click headers to sort by that system&apos;s ratings
          </p>

          {/* Table */}
          <div
            ref={tableContainerRef}
            className={`overflow-x-auto rounded-xl border border-[#E2E8F0] ${canScrollRight ? 'can-scroll-right' : ''}`}
            style={{ position: 'relative' }}
          >
            <table className="w-full min-w-[1000px] text-sm">
              {/* Header */}
              <thead>
                <tr className="bg-[#F8FAFC]">
                  <th className="sticky left-0 z-20 bg-[#F8FAFC] text-left px-4 py-3 font-semibold text-[#1E293B] border-b border-r border-[#E2E8F0] min-w-[180px]">
                    <div className="flex items-center gap-2">
                      Capability
                      {sortSystem === null && <ArrowUpDown size={12} className="text-[#94A3B8]" />}
                    </div>
                  </th>
                  {capabilitySystems.map((sys) => (
                    <th
                      key={sys}
                      onClick={() => handleSort(sys)}
                      className={`px-3 py-3 text-center font-semibold text-[#1E293B] border-b border-[#E2E8F0] cursor-pointer hover:bg-[#F1F5F9] transition-colors min-w-[80px] ${
                        sortSystem === sys ? 'bg-[#EFF6FF]' : ''
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: systemDotColors[sys] || '#CBD5E1' }}
                        />
                        <span className="text-xs whitespace-nowrap">{sys}</span>
                        {sortSystem === sys && (
                          <ArrowUpDown size={10} className="text-[#3B82F6]" />
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {sortedMatrix.map((row, rowIdx) => (
                  <tr
                    key={row.capability}
                    onMouseEnter={() => setHoveredRow(rowIdx)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className={`transition-colors ${
                      hoveredRow === rowIdx ? 'bg-[#F8FAFC]' : 'bg-white'
                    }`}
                  >
                    <td className="sticky left-0 z-10 bg-inherit px-4 py-2.5 font-semibold text-[#1E293B] border-b border-r border-[#E2E8F0] text-xs sm:text-sm">
                      {row.capability}
                    </td>
                    {capabilitySystems.map((sys) => {
                      const rating = row.ratings[sys] || 'Weak';
                      return (
                        <td
                          key={sys}
                          className="px-2 py-2.5 text-center border-b border-[#E2E8F0]"
                        >
                          <div className="flex flex-col items-center gap-1">
                            <span
                              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                              style={{ backgroundColor: ratingColors[rating] }}
                            />
                            <span
                              className="text-[10px] sm:text-xs font-medium whitespace-nowrap"
                              style={{ color: ratingColors[rating] }}
                            >
                              {rating}
                            </span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            {(['Excellent', 'Good', 'Limited', 'Weak'] as Rating[]).map((r) => (
              <div key={r} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: ratingColors[r] }}
                />
                <span className="text-sm text-[#64748B]">{r}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
