import React, { useState } from 'react';
import { ArrowRight, RotateCw, MinusCircle } from 'lucide-react';
import { CafuFlavor } from '../data/cafuData';
import { SphereVisual } from './SphereVisual';

interface HeroSectionProps {
  activeFlavor: CafuFlavor;
  completedChallenges: number;
  totalChallenges: number;
  onFlipDiscover: () => void;
  onStartLab: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeFlavor,
  completedChallenges,
  totalChallenges,
  onFlipDiscover,
  onStartLab,
}) => {
  const [cupSubtracted, setCupSubtracted] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleFlipSphere = () => {
    setFlipped((prev) => !prev);
    onFlipDiscover();
  };

  const handleToggleCup = () => {
    setCupSubtracted((prev) => !prev);
    onFlipDiscover();
  };

  return (
    <section className="pt-8 pb-16 md:pt-12 md:pb-24 border-b border-[#2D1B10]/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Brand Identity & Core Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              {/* Uploaded Cafú Logo blended directly on warm alabaster canvas */}
              <div className="mb-8 flex items-center gap-5">
                {!logoError ? (
                  <img
                    src="/assets/aistudio/image_c8ceb092.png"
                    alt="Cafú — Vive el café diferente"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="w-28 h-28 sm:w-32 sm:h-32 object-contain mix-blend-multiply"
                  />
                ) : (
                  <div className="w-28 h-28 rounded-full border-2 border-[#2D1B10] flex flex-col items-center justify-center bg-[#F2EBE1]">
                    <span className="font-display font-bold text-2xl text-[#2D1B10]">Cafú</span>
                  </div>
                )}
                <div className="text-xs text-[#5B3E2B] space-y-1">
                  <p className="font-medium text-[#2D1B10]">Esferas de café helado colombiano</p>
                  <p className="text-[#8A705D]">Café · Leche vegetal · Esencias · Canela · Hielo</p>
                  <p className="font-mono text-[#B66E36] tabular-nums">
                    Exploración: {completedChallenges} / {totalChallenges} retos
                  </p>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#2D1B10] leading-[1.06] text-balance">
                No parece café. Es Cafú.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#5B3E2B] leading-relaxed max-w-xl">
                El café helado de siempre, pero sustrajimos el vaso. Una esfera portátil de café
                colombiano, leche de almendras, canela y hielo que le da la vuelta al momento.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#2D1B10]/10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartLab}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#2D1B10] text-[#FAF6F0] text-sm font-medium hover:bg-[#3B2314] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36]"
              >
                <span>Crear mi esfera</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleFlipSphere}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#2D1B10]/20 text-[#2D1B10] text-sm font-medium hover:bg-[#F2EBE1] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36]"
              >
                <RotateCw className="w-4 h-4 text-[#B66E36]" />
                <span>{flipped ? 'Ver frente' : 'Dale la vuelta'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Sphere Stage */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#F2EBE1] rounded-2xl border border-[#2D1B10]/10 p-6 sm:p-8 min-h-[420px]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#8A705D]">Demostración táctil</p>
                <p className="font-display text-lg font-semibold text-[#2D1B10]">
                  {cupSubtracted ? 'Esfera sin vaso' : 'Café tradicional en vaso'}
                </p>
              </div>
              <span className="font-mono text-xs text-[#5B3E2B] tabular-nums">
                {activeFlavor.name}
              </span>
            </div>

            <div className="flex-1 flex items-center justify-center my-4">
              <SphereVisual
                flavor={activeFlavor}
                cupSubtracted={cupSubtracted}
                flipped={flipped}
                size="lg"
                onInteract={handleFlipSphere}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#2D1B10]/10">
              <button
                type="button"
                onClick={handleToggleCup}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36] ${
                  cupSubtracted
                    ? 'bg-[#2D1B10] text-[#FAF6F0]'
                    : 'bg-[#FAF6F0] text-[#2D1B10] border border-[#2D1B10]/20'
                }`}
              >
                <MinusCircle className="w-3.5 h-3.5" />
                <span>{cupSubtracted ? 'Vaso sustraído' : 'Sustraer el vaso'}</span>
              </button>

              <p className="text-xs text-[#5B3E2B]">
                Haz clic en la esfera para ver su interior
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
