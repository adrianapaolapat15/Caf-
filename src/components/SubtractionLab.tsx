import React, { useState, useEffect } from 'react';
import { Check, Minus, RotateCcw, Sparkles } from 'lucide-react';
import {
  SUBTRACTION_COMPONENTS,
  CAFU_FLAVORS,
  CafuFlavor,
} from '../data/cafuData';
import { SphereVisual } from './SphereVisual';

interface SubtractionLabProps {
  selectedFlavor: CafuFlavor;
  onSelectFlavor: (flavor: CafuFlavor) => void;
  onCompleteSubtraction: (flavorName: string) => void;
  subtractionCompleted: boolean;
}

export const SubtractionLab: React.FC<SubtractionLabProps> = ({
  selectedFlavor,
  onSelectFlavor,
  onCompleteSubtraction,
  subtractionCompleted,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['coffee', 'ice']);
  const [cupRemoved, setCupRemoved] = useState(false);
  const [sphereFlipped, setSphereFlipped] = useState(false);
  const [activeNoteId, setActiveNoteId] = useState<string>('coffee');

  const keepIngredients = SUBTRACTION_COMPONENTS.filter((item) => item.role === 'keep');
  const cupComponent = SUBTRACTION_COMPONENTS.find((item) => item.role === 'subtract')!;

  const allKeptIncluded = keepIngredients.every((item) => selectedIds.includes(item.id));
  const isReady = allKeptIncluded && cupRemoved;

  useEffect(() => {
    if (isReady && !subtractionCompleted) {
      onCompleteSubtraction(selectedFlavor.name);
    }
  }, [isReady, subtractionCompleted, onCompleteSubtraction, selectedFlavor.name]);

  const toggleIngredient = (id: string) => {
    setActiveNoteId(id);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleCup = () => {
    setActiveNoteId('cup');
    setCupRemoved((prev) => !prev);
  };

  const handleQuickComplete = () => {
    setSelectedIds(keepIngredients.map((i) => i.id));
    setCupRemoved(true);
    setActiveNoteId('cup');
  };

  const handleReset = () => {
    setSelectedIds(['coffee']);
    setCupRemoved(false);
    setSphereFlipped(false);
    setActiveNoteId('coffee');
  };

  const activeComponent =
    SUBTRACTION_COMPONENTS.find((c) => c.id === activeNoteId) || SUBTRACTION_COMPONENTS[0];

  return (
    <section id="sustraccion" className="py-16 md:py-24 border-b border-[#2D1B10]/10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#B66E36] mb-2">
              01. Innovación por técnica de sustracción
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2D1B10] text-balance">
              Encapsula la esencia. Sustrae el vaso.
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#5B3E2B] font-mono tabular-nums">
            <span>Ingredientes: {selectedIds.length} / {keepIngredients.length}</span>
            <span aria-hidden="true">·</span>
            <span>Vaso: {cupRemoved ? 'Sustraído' : 'Presente'}</span>
          </div>
        </div>

        {/* Main 2-Column Interactive Lab */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Subtraction Controls & Flavor Personalization */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-display text-lg font-semibold text-[#2D1B10]">
                  Paso A · Selecciona los componentes y elimina el recipiente
                </h3>
                <div className="flex items-center gap-2">
                  {!isReady && (
                    <button
                      type="button"
                      onClick={handleQuickComplete}
                      className="text-xs font-medium text-[#B66E36] hover:text-[#2D1B10] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Completar fórmula
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reiniciar fórmula"
                    className="p-2 rounded-lg text-[#8A705D] hover:text-[#2D1B10] hover:bg-[#F2EBE1] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 6 Interactive Ingredient Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {keepIngredients.map((item) => {
                  const active = selectedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleIngredient(item.id)}
                      className={`flex items-center justify-between gap-3 p-4 rounded-xl border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36] ${
                        active
                          ? 'bg-[#FFFFFF] border-[#2D1B10]/30 text-[#2D1B10]'
                          : 'bg-[#F2EBE1]/60 border-[#2D1B10]/10 text-[#5B3E2B] hover:bg-[#F2EBE1]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{item.name}</p>
                        <p className="text-xs text-[#8A705D] truncate">{item.shortNote}</p>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? 'bg-[#2D1B10] text-[#FAF6F0]'
                            : 'border border-[#2D1B10]/20 text-[#8A705D]'
                        }`}
                      >
                        {active ? <Check className="w-3.5 h-3.5" /> : <span className="text-xs">+</span>}
                      </span>
                    </button>
                  );
                })}

                {/* Subtract Cup Tile */}
                <button
                  type="button"
                  onClick={handleToggleCup}
                  className={`flex items-center justify-between gap-3 p-4 rounded-xl border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36] ${
                    cupRemoved
                      ? 'bg-[#2D1B10] border-[#2D1B10] text-[#FAF6F0]'
                      : 'bg-[#F2EBE1]/60 border-dashed border-[#B66E36] text-[#2D1B10] hover:bg-[#F2EBE1]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold truncate ${cupRemoved ? 'line-through opacity-80' : ''}`}>
                      {cupComponent.name}
                    </p>
                    <p className={`text-xs truncate ${cupRemoved ? 'text-[#D69D6E]' : 'text-[#B66E36]'}`}>
                      {cupRemoved ? 'Sustraído con éxito' : 'Toca para sustraer'}
                    </p>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      cupRemoved
                        ? 'bg-[#B66E36] text-[#FAF6F0]'
                        : 'border border-[#B66E36] text-[#B66E36]'
                    }`}
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>

              {/* Detail explanation for last clicked component */}
              <div className="mt-4 pt-4 border-t border-[#2D1B10]/10">
                <p className="text-xs font-medium text-[#2D1B10]">{activeComponent.name}</p>
                <p className="text-sm text-[#5B3E2B] mt-1 leading-relaxed">
                  {activeComponent.detail}
                </p>
              </div>
            </div>

            {/* Flavor selector */}
            <div id="laboratorio" className="pt-6 border-t border-[#2D1B10]/10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-display text-lg font-semibold text-[#2D1B10]">
                  Paso B · Elige el perfil de tu esfera
                </h3>
                <span className="text-xs text-[#8A705D] font-mono tabular-nums">
                  {selectedFlavor.temperature}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CAFU_FLAVORS.map((flavor) => {
                  const isSelected = flavor.id === selectedFlavor.id;
                  return (
                    <button
                      key={flavor.id}
                      type="button"
                      onClick={() => {
                        onSelectFlavor(flavor);
                        if (isReady) {
                          onCompleteSubtraction(flavor.name);
                        }
                      }}
                      className={`px-3 py-3 rounded-xl border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36] ${
                        isSelected
                          ? 'bg-[#2D1B10] border-[#2D1B10] text-[#FAF6F0]'
                          : 'bg-[#FFFFFF] border-[#2D1B10]/10 text-[#2D1B10] hover:border-[#2D1B10]/30'
                      }`}
                    >
                      <p className="text-xs font-semibold truncate">{flavor.name}</p>
                      <p
                        className={`text-[11px] mt-0.5 font-mono tabular-nums ${
                          isSelected ? 'text-[#D69D6E]' : 'text-[#8A705D]'
                        }`}
                      >
                        Intensidad {flavor.intensity}/5
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Result Sphere Stage */}
          <div className="lg:col-span-5 bg-[#F2EBE1] rounded-2xl border border-[#2D1B10]/10 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#8A705D]">Resultado en tiempo real</p>
                <h3 className="font-display text-xl font-bold text-[#2D1B10] mt-0.5">
                  {selectedFlavor.name}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#B66E36] tabular-nums">
                {isReady ? 'Reto completado' : 'En proceso'}
              </span>
            </div>

            <div className="my-6 flex items-center justify-center">
              <SphereVisual
                flavor={selectedFlavor}
                cupSubtracted={cupRemoved}
                flipped={sphereFlipped}
                size="md"
                onInteract={() => setSphereFlipped((p) => !p)}
              />
            </div>

            <div className="space-y-4 pt-4 border-t border-[#2D1B10]/10">
              <div className="flex items-center justify-between text-xs text-[#5B3E2B]">
                <span>{selectedFlavor.milkBase}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedFlavor.essence}</span>
              </div>

              <p className="text-sm text-[#2D1B10] leading-relaxed">
                {isReady ? (
                  <span className="inline-flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#B66E36] shrink-0 mt-0.5" />
                    <span>
                      Fórmula lista: 5 componentes encapsulados y 0 vasos. Toca la esfera para ver
                      sus notas de cata.
                    </span>
                  </span>
                ) : (
                  <span>
                    Activa los 5 componentes y sustrae el vaso para cristalizar tu esfera Cafú.
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
