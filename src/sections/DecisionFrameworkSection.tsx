import { motion } from 'framer-motion';
import { decisions } from '@/data';
import { useInView } from '@/hooks/useInView';
import { DynamicIcon } from '@/components/Icons';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export function DecisionFrameworkSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="decision-framework" className="py-20 bg-[#F1F5F9]">
      <div className="section-container max-w-4xl">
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
            Practical Decision Framework
          </motion.h2>
          <motion.p variants={cardVariants} className="text-center text-[#64748B] mb-10 max-w-2xl mx-auto">
            If-then rules to choose your AI in under 60 seconds.
          </motion.p>

          {/* Decision Cards */}
          <div className="space-y-4">
            {decisions.map((decision) => (
              <motion.div
                key={decision.priority}
                variants={cardVariants}
                className="bg-white rounded-xl p-5 card-shadow hover:card-shadow-hover transition-all duration-300 flex items-start gap-4"
              >
                {/* Icon Block */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: decision.bgColor }}
                >
                  <DynamicIcon
                    name={decision.icon}
                    size={22}
                    className=""
                    style={{ color: decision.color }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-[#1E293B] mb-1">
                    If your priority is{' '}
                    <span className="text-[#64748B] font-normal">{decision.priority}</span>
                  </h4>
                  <p className="text-sm text-[#1E293B] mb-1">
                    Choose{' '}
                    <strong style={{ color: decision.color }}>
                      {decision.system} ({decision.price})
                    </strong>
                  </p>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {decision.rationale}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
