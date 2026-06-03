import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

export function FooterSection() {
  const { ref, isInView } = useInView({ threshold: 0.3 });

  return (
    <footer className="py-16 bg-[#0F172A]">
      <div className="section-container max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Title */}
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
            Summary
          </h2>

          {/* Summary paragraph */}
          <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto">
            The gap between frontier AI models has collapsed. Most users will be served well by any S-tier or A-tier system.{''}
            <strong className="text-white"> Choose based on your workflow, budget, and privacy needs</strong> — not raw benchmark scores.
          </p>

          {/* Stats */}
          <div className="grid sm:grid-cols-3 gap-8 mb-10">
            <div>
              <div className="text-white font-bold text-lg mb-1">14 AI Systems</div>
              <div className="text-sm text-white/50">Compared across all dimensions</div>
            </div>
            <div>
              <div className="text-white font-bold text-lg mb-1">22 Capabilities</div>
              <div className="text-sm text-white/50">Evaluated with evidence</div>
            </div>
            <div>
              <div className="text-white font-bold text-lg mb-1">June 2026</div>
              <div className="text-sm text-white/50">Current as of publication</div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-8">
            <p className="text-xs text-white/40 max-w-2xl mx-auto leading-relaxed">
              This analysis was compiled from publicly available data including official documentation, LMSYS Chatbot Arena rankings, peer-reviewed research, API pricing pages, and independent benchmark evaluations. All benchmark scores and pricing data are current as of June 2026.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
