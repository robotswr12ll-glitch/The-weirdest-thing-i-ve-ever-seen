import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown } from 'lucide-react';
import { scoringDimensions, scoringData, tierColors } from '@/data';
import { useInView } from '@/hooks/useInView';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function ScoringSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [sortCol, setSortCol] = useState<number | 'total' | null>('total');
  const [sortAsc, setSortAsc] = useState(false);

  const handleSort = (col: number | 'total') => {
    if (sortCol === col) {
      setSortAsc(!sortAsc);
    } else {
      setSortCol(col);
      setSortAsc(false);
    }
  };

  const sortedData = useMemo(() => {
    const data = [...scoringData];
    if (sortCol === null) return data;
    data.sort((a, b) => {
      let aVal: number, bVal: number;
      if (sortCol === 'total') {
        aVal = a.total;
        bVal = b.total;
      } else {
        aVal = a.scores[sortCol];
        bVal = b.scores[sortCol];
      }
      return sortAsc ? aVal - bVal : bVal - aVal;
    });
    return data;
  }, [sortCol, sortAsc]);

  const tierLegend = [
    { tier: 'S', range: '90+', label: 'Frontier leader', color: tierColors.S },
    { tier: 'A', range: '80-89', label: 'Excellent specialist', color: tierColors.A },
    { tier: 'B', range: '70-79', label: 'Solid alternative', color: tierColors.B },
    { tier: 'C', range: '60-69', label: 'Niche use case', color: tierColors.C },
    { tier: 'D', range: '<60', label: 'Limited scope', color: tierColors.D },
  ];

  return (
    <section id="scoring" className="py-20 bg-[#F1F5F9]">
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl font-bold text-center text-[#1E293B] mb-4"
          >
            Scoring System
          </motion.h2>
          <motion.p variants={itemVariants} className="text-center text-[#64748B] mb-10 max-w-3xl mx-auto">
            Weighted scores (1-100) across 11 dimensions. Weights reflect practical importance for general-purpose use.
          </motion.p>

          {/* Two Column Layout: Weight Distribution + Scoring Scale */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Weight Distribution */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-xl p-6 card-shadow"
            >
              <h3 className="font-semibold text-[#1E293B] mb-5 text-lg">Weight Distribution</h3>
              <div className="space-y-3">
                {scoringDimensions.map((dim, i) => (
                  <div key={dim.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#64748B]">{dim.name}</span>
                      <span className="font-bold text-[#1E293B]">{dim.weight}%</span>
                    </div>
                    <motion.div
                      className="h-2.5 rounded-full bg-[#F1F5F9] overflow-hidden"
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${dim.weight * 5}%` } : { width: 0 }}
                        transition={{
                          duration: 0.8,
                          delay: i * 0.08,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: dim.color }}
                      />
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Scoring Scale */}
            <motion.div variants={itemVariants} className="bg-white rounded-xl p-6 card-shadow">
              <h3 className="font-semibold text-[#1E293B] mb-5 text-lg">Scoring Scale</h3>
              <div className="space-y-3">
                {tierLegend.map((t) => (
                  <div key={t.tier} className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm font-mono-data"
                      style={{ backgroundColor: t.color.bg }}
                    >
                      {t.range}
                    </div>
                    <div>
                      <div className="font-semibold text-[#1E293B] text-sm">
                        {t.tier}-Tier
                      </div>
                      <div className="text-xs text-[#64748B]">{t.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Full Scoring Table */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-xl card-shadow overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F8FAFC]">
                    <th className="text-left px-4 py-3 font-bold text-[#1E293B] border-b border-[#E2E8F0] sticky left-0 z-10 bg-[#F8FAFC] min-w-[160px]">
                      AI System
                    </th>
                    {scoringDimensions.map((dim, i) => (
                      <th
                        key={dim.name}
                        onClick={() => handleSort(i)}
                        className={`px-2 py-3 text-center font-semibold text-[#1E293B] border-b border-[#E2E8F0] cursor-pointer hover:bg-[#F1F5F9] transition-colors min-w-[60px] ${
                          sortCol === i ? 'bg-[#EFF6FF]' : ''
                        }`}
                      >
                        <div className="flex flex-col items-center gap-0.5">
                          <span className="text-xs whitespace-nowrap">{dim.name}</span>
                          <span className="text-[10px] text-[#94A3B8] font-normal">{dim.weight}%</span>
                          {sortCol === i && <ArrowUpDown size={10} className="text-[#3B82F6]" />}
                        </div>
                      </th>
                    ))}
                    <th
                      onClick={() => handleSort('total')}
                      className={`px-4 py-3 text-center font-bold border-b border-[#E2E8F0] cursor-pointer hover:bg-[#F1F5F9] transition-colors min-w-[80px] ${
                        sortCol === 'total' ? 'bg-[#EFF6FF]' : ''
                      }`}
                    >
                      <div className="flex flex-col items-center gap-0.5">
                        <span>TOTAL</span>
                        {sortCol === 'total' && <ArrowUpDown size={10} className="text-[#3B82F6]" />}
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedData.map((row) => (
                    <tr
                      key={row.system}
                      className="border-b border-[#F1F5F9] hover:bg-[#F8FAFC] transition-colors"
                    >
                      <td className="px-4 py-3 font-semibold text-[#1E293B] sticky left-0 z-10 bg-inherit min-w-[160px]">
                        <div>{row.system}</div>
                        <div className="text-[10px] text-[#94A3B8] font-mono-data">{row.model}</div>
                      </td>
                      {row.scores.map((score, i) => (
                        <td key={i} className="px-2 py-3 text-center text-[#64748B]">
                          {score}
                        </td>
                      ))}
                      <td
                        className="px-4 py-3 text-center font-bold text-lg font-mono-data"
                        style={{
                          backgroundColor: tierColors[row.tier]?.light || '#F8FAFC',
                          color: tierColors[row.tier]?.bg || '#1E293B',
                        }}
                      >
                        {row.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
