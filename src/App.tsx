import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/sections/HeroSection';
import { ExecutiveSummarySection } from '@/sections/ExecutiveSummarySection';
import { CategorizationSection } from '@/sections/CategorizationSection';
import { CapabilityMatrixSection } from '@/sections/CapabilityMatrixSection';
import { CompetitorAnalysisSection } from '@/sections/CompetitorAnalysisSection';
import { RecommendationsSection } from '@/sections/RecommendationsSection';
import { ScoringSection } from '@/sections/ScoringSection';
import { VisualizationsSection } from '@/sections/VisualizationsSection';
import { DecisionFrameworkSection } from '@/sections/DecisionFrameworkSection';
import { FinalVerdictSection } from '@/sections/FinalVerdictSection';
import { FooterSection } from '@/sections/FooterSection';

function App() {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navigation activeFilters={activeFilters} onFilterChange={setActiveFilters} />
      <main>
        <HeroSection />
        <ExecutiveSummarySection />
        <CategorizationSection activeFilters={activeFilters} onFilterChange={setActiveFilters} />
        <CapabilityMatrixSection />
        <CompetitorAnalysisSection />
        <RecommendationsSection />
        <ScoringSection />
        <VisualizationsSection />
        <DecisionFrameworkSection />
        <FinalVerdictSection />
      </main>
      <FooterSection />
    </div>
  );
}

export default App;
