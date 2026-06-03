import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Command, X, Menu } from 'lucide-react';
import { navSections } from '@/data';
import { useActiveSection } from '@/hooks/useActiveSection';
import { SearchModal } from './SearchModal';
import { FilterPanel } from './FilterPanel';

interface NavigationProps {
  onFilterChange: (filters: string[]) => void;
  activeFilters: string[];
}

export function Navigation({ onFilterChange, activeFilters }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeSection = useActiveSection(navSections.map((s) => s.id));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      setSearchOpen(true);
    }
    if (e.key === 'Escape') {
      setSearchOpen(false);
      setFilterOpen(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 72;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass-nav border-b border-[#E2E8F0] shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="section-container flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group"
          >
            <span
              className={`font-display font-bold text-lg transition-colors duration-300 ${
                scrolled ? 'text-[#1E293B]' : 'text-white'
              }`}
            >
              AI Systems Analysis
            </span>
            <span className="w-2 h-2 rounded-full bg-[#3B82F6] group-hover:scale-125 transition-transform" />
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navSections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  scrolled
                    ? activeSection === section.id
                      ? 'text-[#3B82F6]'
                      : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9]'
                    : activeSection === section.id
                    ? 'text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {section.label}
                {activeSection === section.id && (
                  <motion.div
                    layoutId="activeNav"
                    className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full ${
                      scrolled ? 'bg-[#3B82F6]' : 'bg-white'
                    }`}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                scrolled
                  ? 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9]'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Search size={16} />
              <span className="hidden sm:inline">Search</span>
              <kbd
                className={`hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-mono ${
                  scrolled
                    ? 'bg-[#F1F5F9] text-[#64748B]'
                    : 'bg-white/10 text-white/60'
                }`}
              >
                <Command size={10} />
                <span>K</span>
              </kbd>
            </button>

            {/* Filter Trigger */}
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className={`relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeFilters.length > 0
                  ? scrolled
                    ? 'text-[#3B82F6] bg-[#EFF6FF]'
                    : 'text-white bg-white/20'
                  : scrolled
                  ? 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9]'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Filter size={16} />
              <span className="hidden sm:inline">Filter</span>
              {activeFilters.length > 0 && (
                <span
                  className={`absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center ${
                    scrolled ? 'bg-[#3B82F6] text-white' : 'bg-white text-[#3B82F6]'
                  }`}
                >
                  {activeFilters.length}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled
                  ? 'text-[#64748B] hover:bg-[#F1F5F9]'
                  : 'text-white/60 hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden glass-nav border-t border-[#E2E8F0] overflow-hidden"
            >
              <div className="section-container py-4 space-y-1">
                {navSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      activeSection === section.id
                        ? 'text-[#3B82F6] bg-[#EFF6FF]'
                        : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
      </AnimatePresence>

      {/* Filter Panel */}
      <AnimatePresence>
        {filterOpen && (
          <FilterPanel
            activeFilters={activeFilters}
            onFilterChange={(filters) => {
              onFilterChange(filters);
              if (filters.length === 0) setFilterOpen(false);
            }}
            onClose={() => setFilterOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
