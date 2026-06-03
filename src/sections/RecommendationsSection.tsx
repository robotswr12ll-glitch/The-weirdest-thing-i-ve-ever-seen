import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';
import { recommendations } from '@/data';
import { useInView } from '@/hooks/useInView';
import { DynamicIcon } from '@/components/Icons';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

export function RecommendationsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="recommendations" className="py-20 bg-white">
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
            Specialized Recommendations
          </motion.h2>
          <motion.p variants={cardVariants} className="text-center text-[#64748B] mb-12 max-w-3xl mx-auto">
            The best AI for 14 different user profiles, with winners and tradeoffs.
          </motion.p>

          {/* Profile Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {recommendations.map((rec) => (
              <motion.div
                key={rec.profile}
                variants={cardVariants}
                className="bg-white rounded-xl p-5 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-0.5"
                style={{ borderLeft: `4px solid ${rec.borderColor}` }}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: rec.color + '15' }}
                  >
                    <DynamicIcon name={rec.icon} size={18} style={{ color: rec.color }} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1E293B] text-sm">{rec.profile}</h4>
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-bold mt-1">
                      <Crown size={10} />
                      {rec.winner}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#64748B] leading-relaxed">{rec.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
