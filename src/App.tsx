/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { CAFU_FLAVORS, CafuFlavor } from './data/cafuData';
import { HeroSection } from './components/HeroSection';
import { SubtractionLab } from './components/SubtractionLab';
import { MomentsShowcase } from './components/MomentsShowcase';
import { PackagingSection } from './components/PackagingSection';

export default function App() {
  const [selectedFlavor, setSelectedFlavor] = useState<CafuFlavor>(CAFU_FLAVORS[0]);
  const [heroFlippedOnce, setHeroFlippedOnce] = useState(false);
  const [subtractionCompleted, setSubtractionCompleted] = useState(false);
  const [exploredMomentIds, setExploredMomentIds] = useState<string[]>([]);
  const [bestGameScore, setBestGameScore] = useState(0);

  const handleHeroDiscover = useCallback(() => {
    setHeroFlippedOnce(true);
  }, []);

  const handleCompleteSubtraction = useCallback(() => {
    setSubtractionCompleted(true);
  }, []);

  const handleMomentFlipped = useCallback((momentId: string) => {
    setExploredMomentIds((prev) =>
      prev.includes(momentId) ? prev : [...prev, momentId]
    );
  }, []);

  const handleGameComplete = useCallback((score: number) => {
    setBestGameScore((prev) => Math.max(prev, score));
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const completedChallenges =
    (heroFlippedOnce ? 1 : 0) +
    (subtractionCompleted ? 1 : 0) +
    (exploredMomentIds.length >= 2 ? 1 : 0) +
    (bestGameScore > 0 ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2D1B10] selection:bg-[#B66E36]/20 selection:text-[#2D1B10]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-sm border-b border-[#2D1B10]/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#"
            className="font-display text-2xl font-bold tracking-tight text-[#2D1B10] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36] rounded"
          >
            Cafú
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5B3E2B]"
          >
            <a
              href="#sustraccion"
              className="hover:text-[#2D1B10] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sustracción
            </a>
            <a
              href="#laboratorio"
              className="hover:text-[#2D1B10] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Laboratorio
            </a>
            <a
              href="#momentos"
              className="hover:text-[#2D1B10] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Momentos
            </a>
            <a
              href="#empaque"
              className="hover:text-[#2D1B10] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Empaque
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('reservar')}
              className="px-4 py-2 text-xs font-medium text-[#FAF6F0] bg-[#2D1B10] rounded-lg hover:bg-[#3B2314] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36]"
            >
              Reservar caja
            </button>
          </div>
        </div>
      </header>

      <main>
        <HeroSection
          activeFlavor={selectedFlavor}
          completedChallenges={completedChallenges}
          totalChallenges={4}
          onFlipDiscover={handleHeroDiscover}
          onStartLab={() => scrollToSection('sustraccion')}
        />

        <SubtractionLab
          selectedFlavor={selectedFlavor}
          onSelectFlavor={setSelectedFlavor}
          onCompleteSubtraction={handleCompleteSubtraction}
          subtractionCompleted={subtractionCompleted}
        />

        <MomentsShowcase
          onMomentFlipped={handleMomentFlipped}
          onGameComplete={handleGameComplete}
          exploredMomentIds={exploredMomentIds}
          bestGameScore={bestGameScore}
        />

        <PackagingSection
          selectedFlavor={selectedFlavor}
          onSelectFlavor={setSelectedFlavor}
          subtractionCompleted={subtractionCompleted}
          exploredMomentsCount={exploredMomentIds.length}
          bestGameScore={bestGameScore}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#2D1B10]/10 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-[#2D1B10]">Cafú</p>
            <p className="text-xs text-[#8A705D] mt-0.5">
              Vive el café diferente · Dale la vuelta al momento
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#5B3E2B]">
            <a href="#sustraccion" className="hover:text-[#2D1B10] whitespace-nowrap">
              Sustracción
            </a>
            <a href="#laboratorio" className="hover:text-[#2D1B10] whitespace-nowrap">
              Laboratorio
            </a>
            <a href="#momentos" className="hover:text-[#2D1B10] whitespace-nowrap">
              Momentos
            </a>
            <a href="#empaque" className="hover:text-[#2D1B10] whitespace-nowrap">
              Empaque
            </a>
            <span className="text-[#8A705D]">#DaleLaVuelta</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
