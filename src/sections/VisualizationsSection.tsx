import { motion } from 'framer-motion';
import { tierColors } from '@/data';
import { useInView } from '@/hooks/useInView';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const tiersList = [
  { tier: 'S', systems: 'ChatGPT (GPT-5.5) \u00b7 Claude (Opus 4.8) \u00b7 Gemini (2.5 Pro)', color: tierColors.S },
  { tier: 'A', systems: 'Kimi (K2.5) \u00b7 DeepSeek (R1/V3) \u00b7 Grok (4.20) \u00b7 Perplexity (Pro)', color: tierColors.A },
  { tier: 'B', systems: 'Mistral / Le Chat \u00b7 Microsoft Copilot \u00b7 Qwen (3.6) \u00b7 Poe \u00b7 Meta AI (Llama 4)', color: tierColors.B },
  { tier: 'C', systems: 'Character.AI', color: tierColors.C },
  { tier: 'D', systems: 'Replika', color: tierColors.D },
];

export function VisualizationsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="visualizations" className="py-20 bg-white">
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
            Data Visualizations
          </motion.h2>
          <motion.p variants={itemVariants} className="text-center text-[#64748B] mb-12 max-w-3xl mx-auto">
            Four visual perspectives on the AI landscape.
          </motion.p>

          {/* Radar Chart */}
          <motion.div variants={itemVariants} className="mb-12">
            <h3 className="text-xl font-semibold text-center text-[#1E293B] mb-3">
              Capability Radar: Top 6 General-Purpose Models
            </h3>
            <p className="text-center text-sm text-[#64748B] mb-4 max-w-2xl mx-auto">
              ChatGPT and Claude show the most balanced profiles. DeepSeek dominates value. Kimi leads in agentic capabilities.
            </p>
            <div className="bg-white rounded-xl card-shadow p-4 sm:p-6 max-w-3xl mx-auto">
              <img
                src="/images/chart-radar.jpg"
                alt="AI Capability Radar Chart"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </motion.div>

          {/* Leaderboard */}
          <motion.div variants={itemVariants} className="mb-12">
            <h3 className="text-xl font-semibold text-center text-[#1E293B] mb-3">
              Overall Leaderboard
            </h3>
            <p className="text-center text-sm text-[#64748B] mb-4">
              Weighted total scores ranked from best to worst with tier annotations.
            </p>
            <div className="bg-white rounded-xl card-shadow p-4 sm:p-6 max-w-3xl mx-auto">
              <img
                src="/images/chart-leaderboard.jpg"
                alt="AI Systems Leaderboard"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </motion.div>

          {/* Heat Map */}
          <motion.div variants={itemVariants} className="mb-12">
            <h3 className="text-xl font-semibold text-center text-[#1E293B] mb-3">
              Capability Heat Map
            </h3>
            <p className="text-center text-sm text-[#64748B] mb-4">
              Granular view across 12 capability dimensions. Green = excellence, Red = weakness.
            </p>
            <div className="bg-white rounded-xl card-shadow p-4 sm:p-6 max-w-4xl mx-auto">
              <img
                src="/images/chart-heatmap.jpg"
                alt="AI Capability Heat Map"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </motion.div>

          {/* Tier List - HTML/CSS built */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-semibold text-center text-[#1E293B] mb-6">
              Tier List Classification
            </h3>
            <div className="max-w-3xl mx-auto space-y-2">
              {tiersList.map((t) => (
                <div
                  key={t.tier}
                  className="flex items-center gap-4 p-3 rounded-lg"
                  style={{
                    backgroundColor: t.color.light,
                    border: `1px solid ${t.color.bg}30`,
                  }}
                >
                  <div
                    className="w-16 h-10 rounded-md flex items-center justify-center text-white font-bold text-sm font-mono-data flex-shrink-0"
                    style={{ backgroundColor: t.color.bg }}
                  >
                    {t.tier}-Tier
                  </div>
                  <div
                    className="text-sm font-medium"
                    style={{ color: t.color.bg }}
                  >
                    {t.systems}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
