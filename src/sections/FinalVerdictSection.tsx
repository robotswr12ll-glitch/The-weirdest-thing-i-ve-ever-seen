import { motion } from 'framer-motion';
import { verdicts } from '@/data';
import { useInView } from '@/hooks/useInView';
import { DynamicIcon } from '@/components/Icons';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
};

export function FinalVerdictSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const regularVerdicts = verdicts.filter((v) => !v.fullWidth);
  const wideVerdict = verdicts.find((v) => v.fullWidth);

  return (
    <section id="final-verdict" className="py-20 bg-white">
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Title */}
          <motion.h2
            variants={cardVariants}
            className="font-display text-4xl sm:text-5xl font-bold text-center text-[#1E293B] mb-4"
          >
            Final Verdict
          </motion.h2>
          <motion.p variants={cardVariants} className="text-center text-[#64748B] mb-10 max-w-3xl mx-auto">
            Evidence-backed winners across 9 categories.
          </motion.p>

          {/* Winner Cards Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            {regularVerdicts.map((v) => (
              <motion.div
                key={v.category}
                variants={cardVariants}
                className={`rounded-xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 bg-gradient-to-br ${v.bgGradient}`}
                style={{ borderTop: `3px solid ${v.color}` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                    style={{ backgroundColor: v.color }}
                  >
                    <DynamicIcon name={v.icon} size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1E293B] text-sm">{v.category}</h4>
                    <div
                      className="text-2xl font-bold font-mono-data"
                      style={{ color: v.color }}
                    >
                      {v.score}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#1E293B] mb-1">
                  <strong style={{ color: v.color }}>{v.winner}</strong>
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed mb-4">{v.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {v.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: v.color + '15',
                        color: v.color,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Full Width Verdict */}
          {wideVerdict && (
            <motion.div
              variants={cardVariants}
              className={`mt-6 rounded-xl p-6 sm:p-8 card-shadow hover:card-shadow-hover transition-all duration-300 bg-gradient-to-br ${wideVerdict.bgGradient}`}
              style={{ borderTop: `3px solid ${wideVerdict.color}` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                  style={{ backgroundColor: wideVerdict.color }}
                >
                  <DynamicIcon name={wideVerdict.icon} size={22} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h4 className="font-semibold text-[#1E293B]">{wideVerdict.category}</h4>
                    <div
                      className="text-xl font-bold font-mono-data"
                      style={{ color: wideVerdict.color }}
                    >
                      {wideVerdict.score}
                    </div>
                  </div>
                  <p className="text-sm text-[#1E293B] mb-1">
                    <strong style={{ color: wideVerdict.color }}>{wideVerdict.winner}</strong>
                  </p>
                  <p className="text-sm text-[#64748B] leading-relaxed mb-4">
                    {wideVerdict.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {wideVerdict.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: wideVerdict.color + '15',
                          color: wideVerdict.color,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
