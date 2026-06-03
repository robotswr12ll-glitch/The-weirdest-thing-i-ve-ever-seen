import { motion } from 'framer-motion';
import { tierColors } from '@/data';
import { useInView } from '@/hooks/useInView';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function ExecutiveSummarySection() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  const tiers = [
    { letter: 'S', systems: 'ChatGPT, Claude, Gemini', tagline: 'Frontier leaders across all dimensions', color: tierColors.S },
    { letter: 'A', systems: 'Kimi, DeepSeek, Grok, Perplexity', tagline: 'Excellent specialists in key areas', color: tierColors.A },
    { letter: 'B', systems: 'Mistral, Copilot, Qwen, Poe, Meta AI', tagline: 'Solid alternatives for specific use cases', color: tierColors.B },
  ];

  return (
    <section id="executive-summary" className="py-20 bg-white">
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
            className="font-display text-4xl sm:text-5xl font-bold text-center text-[#1E293B] mb-12"
          >
            Executive Summary
          </motion.h2>

          {/* Key Finding Card */}
          <motion.div
            variants={cardVariants}
            className="max-w-4xl mx-auto rounded-xl p-8 sm:p-10"
            style={{
              background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
              borderLeft: '4px solid #3B82F6',
            }}
          >
            <span className="inline-block text-xs font-semibold text-[#3B82F6] uppercase tracking-wider mb-3">
              Key Finding
            </span>
            <p className="text-lg sm:text-xl text-[#1E3A5F] leading-relaxed">
              The gap between frontier AI models has <strong>collapsed</strong>. Most users will be served well by any S-tier or A-tier system. The choice should be driven by your{' '}
              <strong>specific workflow, budget, and privacy requirements</strong> rather than raw benchmark scores. ChatGPT leads on versatility, Claude dominates coding and writing, DeepSeek is unbeatable for budget use, and Perplexity owns research.
            </p>
          </motion.div>

          {/* Tier Cards */}
          <div className="grid sm:grid-cols-3 gap-6 mt-10 max-w-5xl mx-auto">
            {tiers.map((tier) => (
              <motion.div
                key={tier.letter}
                variants={cardVariants}
                className="bg-white rounded-xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-0.5"
                style={{ borderTop: `3px solid ${tier.color.bg}` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg font-mono-data"
                    style={{ backgroundColor: tier.color.bg }}
                  >
                    {tier.letter}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#1E293B]">{tier.letter}-Tier</h3>
                  </div>
                </div>
                <p className="text-sm text-[#64748B] font-medium mb-2">{tier.systems}</p>
                <p className="text-xs text-[#94A3B8]">{tier.tagline}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
