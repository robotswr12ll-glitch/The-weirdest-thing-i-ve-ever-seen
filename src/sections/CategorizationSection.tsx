import { motion, AnimatePresence } from 'framer-motion';
import { categories, aiSystems, type Category } from '@/data';
import { useInView } from '@/hooks/useInView';
import { DynamicIcon } from '@/components/Icons';

interface CategorizationSectionProps {
  activeFilters: string[];
  onFilterChange: (filters: string[]) => void;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function CategorizationSection({ activeFilters, onFilterChange }: CategorizationSectionProps) {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const filteredCategories = activeFilters.length > 0
    ? categories.filter((c) => activeFilters.includes(c.id))
    : categories;

  const getSystemsForCategory = (cat: Category) => {
    return aiSystems.filter((s) => s.categories.includes(cat.id));
  };

  return (
    <section id="categorization" className="py-20 bg-[#F1F5F9]">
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
            AI Categorization
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-center text-[#64748B] max-w-3xl mx-auto mb-10"
          >
            Every system evaluated falls into one or more functional categories based on primary design purpose, architecture strengths, and verified real-world performance.
          </motion.p>

          {/* Filter Chips */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              onClick={() => onFilterChange([])}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeFilters.length === 0
                  ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                  : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#1E293B]'
              }`}
            >
              All
            </button>
            {categories.map((cat) => {
              const isActive = activeFilters.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    if (isActive) {
                      onFilterChange(activeFilters.filter((f) => f !== cat.id));
                    } else {
                      onFilterChange([...activeFilters, cat.id]);
                    }
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                      : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#1E293B]'
                  }`}
                >
                  <DynamicIcon name={cat.icon} size={14} />
                  {cat.name}
                </button>
              );
            })}
          </motion.div>

          {/* Category Cards */}
          <div className="space-y-12">
            <AnimatePresence mode="popLayout">
              {filteredCategories.map((cat) => {
                const systems = getSystemsForCategory(cat);
                return (
                  <motion.div
                    key={cat.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: cat.bgColor }}
                      >
                        <DynamicIcon name={cat.icon} size={20} style={{ color: cat.color }} />
                      </div>
                      <h3 className="text-xl font-semibold text-[#1E293B]">{cat.name}</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white text-[#64748B] border border-[#E2E8F0]">
                        {systems.length}
                      </span>
                    </div>

                    {/* System Cards Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {systems.map((system) => (
                        <motion.div
                          key={system.name}
                          variants={itemVariants}
                          className="bg-white rounded-xl p-5 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-0.5"
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <div
                              className="w-3 h-3 rounded-full flex-shrink-0"
                              style={{ backgroundColor: system.color }}
                            />
                            <h4 className="font-semibold text-[#1E293B]">{system.name}</h4>
                          </div>
                          <span className="inline-block px-2 py-0.5 rounded-full text-xs font-mono-data bg-[#F1F5F9] text-[#64748B] mb-3">
                            {system.model}
                          </span>
                          <p className="text-sm text-[#64748B] leading-relaxed mb-3">
                            {system.description}
                          </p>
                          {system.tags && (
                            <div className="flex flex-wrap gap-1.5">
                              {system.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 rounded-full text-xs font-medium"
                                  style={{
                                    backgroundColor: cat.bgColor,
                                    color: cat.color,
                                  }}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {filteredCategories.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16 text-[#94A3B8]"
              >
                <p className="text-lg">No categories match the selected filters.</p>
                <button
                  onClick={() => onFilterChange([])}
                  className="mt-3 text-[#3B82F6] hover:underline"
                >
                  Clear filters
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
