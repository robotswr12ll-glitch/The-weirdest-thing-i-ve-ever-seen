import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { matchups } from '@/data';
import { useInView } from '@/hooks/useInView';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardLeftVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const cardRightVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const cardFullVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export function CompetitorAnalysisSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const fullMatchups = matchups.filter((m) => !m.compact);
  const compactMatchups = matchups.filter((m) => m.compact);

  return (
    <section id="competitor-analysis" className="py-20 bg-[#F1F5F9]">
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Title */}
          <motion.h2
            variants={cardFullVariants}
            className="font-display text-4xl sm:text-5xl font-bold text-center text-[#1E293B] mb-4"
          >
            Competitor Analysis
          </motion.h2>
          <motion.p variants={cardFullVariants} className="text-center text-[#64748B] mb-12 max-w-3xl mx-auto">
            Head-to-head comparisons of direct competitors across key dimensions.
          </motion.p>

          {/* Full Matchups */}
          <div className="space-y-8">
            {fullMatchups.map((matchup) => (
              <motion.div key={matchup.id} variants={cardFullVariants}>
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="px-3 py-1 rounded-lg text-xs font-bold"
                    style={{ backgroundColor: matchup.badgeColor, color: '#1E293B' }}
                  >
                    {matchup.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1E293B]">
                    {matchup.systemA} <span className="text-[#94A3B8] font-normal">vs</span> {matchup.systemB}
                  </h3>
                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-2 gap-4">
                  <motion.div
                    variants={cardLeftVariants}
                    className="bg-white rounded-xl p-6 card-shadow"
                  >
                    <h4 className="font-bold text-[#059669] mb-4 flex items-center gap-2">
                      <CheckCircle2 size={18} className="text-[#10B981]" />
                      Where {matchup.systemA} Wins
                    </h4>
                    <ul className="space-y-3">
                      {matchup.winsA.map((win) => (
                        <li key={win.title} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 size={14} className="text-[#10B981] mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="font-semibold text-[#1E293B]">{win.title}</span>
                            <span className="text-[#64748B]"> — {win.detail}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div
                    variants={cardRightVariants}
                    className="bg-white rounded-xl p-6 card-shadow"
                  >
                    <h4 className="font-bold text-[#D97706] mb-4 flex items-center gap-2">
                      <CheckCircle2 size={18} className="text-[#F59E0B]" />
                      Where {matchup.systemB} Wins
                    </h4>
                    <ul className="space-y-3">
                      {matchup.winsB.map((win) => (
                        <li key={win.title} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 size={14} className="text-[#F59E0B] mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="font-semibold text-[#1E293B]">{win.title}</span>
                            <span className="text-[#64748B]"> — {win.detail}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Verdict */}
                {matchup.verdict && (
                  <div className="mt-4 bg-white rounded-xl p-4 card-shadow border-l-4 border-[#3B82F6]">
                    <p className="text-sm text-[#64748B]">
                      <strong className="text-[#1E293B]">Verdict:</strong> {matchup.verdict}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Compact Matchups */}
          <div className="grid lg:grid-cols-2 gap-6 mt-8">
            {compactMatchups.map((matchup) => (
              <motion.div key={matchup.id} variants={cardFullVariants} className="bg-white rounded-xl p-6 card-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-bold"
                    style={{ backgroundColor: matchup.badgeColor, color: '#1E293B' }}
                  >
                    {matchup.badge}
                  </span>
                  <h3 className="text-lg font-bold text-[#1E293B]">
                    {matchup.systemA} <span className="text-[#94A3B8] font-normal">vs</span> {matchup.systemB}
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="font-bold text-[#059669] mb-2 text-sm">{matchup.systemA} Wins</div>
                    <ul className="space-y-1 text-xs text-[#64748B]">
                      {matchup.winsA.map((w) => (
                        <li key={w.title}>• {w.title}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="font-bold text-[#D97706] mb-2 text-sm">{matchup.systemB} Wins</div>
                    <ul className="space-y-1 text-xs text-[#64748B]">
                      {matchup.winsB.map((w) => (
                        <li key={w.title}>• {w.title}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                {matchup.verdict && (
                  <div className="mt-3 pt-3 border-t border-[#E2E8F0] text-xs text-[#64748B]">
                    <strong>Verdict:</strong> {matchup.verdict}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
