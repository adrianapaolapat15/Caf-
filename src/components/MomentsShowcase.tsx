import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCw, Play, RefreshCw, CheckCircle2 } from 'lucide-react';
import { CAMPAIGN_MOMENTS, CampaignMoment } from '../data/cafuData';

interface MomentsShowcaseProps {
  onMomentFlipped: (momentId: string) => void;
  onGameComplete: (score: number, rank: string) => void;
  exploredMomentIds: string[];
  bestGameScore: number;
}

interface GameTile {
  id: number;
  routineLabel: string;
  cafuLabel: string;
  active: boolean;
  flipped: boolean;
}

const TILE_PROMPTS = [
  { routineLabel: 'Lunes 8:00 a. m.', cafuLabel: 'Break en esfera' },
  { routineLabel: 'Vaso desechable', cafuLabel: 'Cero vasos' },
  { routineLabel: 'Café de siempre', cafuLabel: 'Café helado vivo' },
  { routineLabel: 'Pausa en silencio', cafuLabel: 'Momento compartido' },
  { routineLabel: 'Tarde pesada', cafuLabel: 'Giro refrescante' },
  { routineLabel: 'Regalo predecible', cafuLabel: 'Caja sorpresa Cafú' },
  { routineLabel: 'Fila en la tienda', cafuLabel: 'Listo del congelador' },
  { routineLabel: 'Sobremesa rápida', cafuLabel: 'Postre colombiano' },
  { routineLabel: 'Estudio nocturno', cafuLabel: 'Energía con canela' },
];

export const MomentsShowcase: React.FC<MomentsShowcaseProps> = ({
  onMomentFlipped,
  onGameComplete,
  exploredMomentIds,
  bestGameScore,
}) => {
  const [mode, setMode] = useState<'stories' | 'game'>('stories');
  const [selectedMoment, setSelectedMoment] = useState<CampaignMoment>(CAMPAIGN_MOMENTS[0]);
  const [isFlipped, setIsFlipped] = useState(false);

  // Mini-game state ("Dale la vuelta en 20s")
  const [gameStatus, setGameStatus] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [timeLeft, setTimeLeft] = useState(20);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [tiles, setTiles] = useState<GameTile[]>(() =>
    TILE_PROMPTS.map((p, idx) => ({
      id: idx,
      routineLabel: p.routineLabel,
      cafuLabel: p.cafuLabel,
      active: false,
      flipped: false,
    }))
  );

  const getRank = (points: number) => {
    if (points >= 120) return 'Maestro de la Sustracción';
    if (points >= 70) return 'Barista del Giro';
    return 'Explorador Cafú';
  };

  const spawnRoundTiles = useCallback(() => {
    setTiles((prev) => {
      const candidateIndices = prev.map((_, i) => i).sort(() => Math.random() - 0.5);
      const chosen = new Set(candidateIndices.slice(0, 3));
      return prev.map((tile, idx) => ({
        ...tile,
        active: chosen.has(idx),
        flipped: false,
      }));
    });
  }, []);

  const startGame = () => {
    setScore(0);
    setStreak(0);
    setTimeLeft(20);
    setGameStatus('playing');
    spawnRoundTiles();
  };

  useEffect(() => {
    if (gameStatus !== 'playing') return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setGameStatus('finished');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const spawner = window.setInterval(() => {
      spawnRoundTiles();
    }, 1500);

    return () => {
      window.clearInterval(timer);
      window.clearInterval(spawner);
    };
  }, [gameStatus, spawnRoundTiles]);

  useEffect(() => {
    if (gameStatus === 'finished') {
      onGameComplete(score, getRank(score));
    }
  }, [gameStatus, score, onGameComplete]);

  const handleTileTap = (tileId: number) => {
    if (gameStatus !== 'playing') return;

    const target = tiles.find((t) => t.id === tileId);
    if (!target || !target.active || target.flipped) {
      setStreak(0);
      return;
    }

    const nextStreak = streak + 1;
    const multiplier = nextStreak >= 5 ? 3 : nextStreak >= 3 ? 2 : 1;
    setStreak(nextStreak);
    setScore((prev) => prev + 10 * multiplier);

    setTiles((prev) =>
      prev.map((t) => (t.id === tileId ? { ...t, flipped: true } : t))
    );
  };

  const handleSelectMoment = (moment: CampaignMoment) => {
    setSelectedMoment(moment);
    setIsFlipped(false);
  };

  const handleFlipMoment = () => {
    const next = !isFlipped;
    setIsFlipped(next);
    if (next) {
      onMomentFlipped(selectedMoment.id);
    }
  };

  return (
    <section id="momentos" className="py-16 md:py-24 border-b border-[#2D1B10]/10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#B66E36] mb-2">
              02. Campaña transversal
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2D1B10] text-balance">
              Dale la vuelta al momento.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Modos de interacción de momentos Cafú"
            className="inline-flex items-center gap-1 p-1 bg-[#F2EBE1] rounded-xl border border-[#2D1B10]/10 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'stories'}
              onClick={() => setMode('stories')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 'stories'
                  ? 'bg-[#2D1B10] text-[#FAF6F0]'
                  : 'text-[#5B3E2B] hover:text-[#2D1B10]'
              }`}
            >
              Momentos por perfil
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'game'}
              onClick={() => setMode('game')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 'game'
                  ? 'bg-[#2D1B10] text-[#FAF6F0]'
                  : 'text-[#5B3E2B] hover:text-[#2D1B10]'
              }`}
            >
              Minijuego 20s
            </button>
          </div>
        </div>

        {mode === 'stories' ? (
          <div className="space-y-8">
            {/* Segment Selector */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {CAMPAIGN_MOMENTS.map((moment) => {
                  const active = moment.id === selectedMoment.id;
                  const seen = exploredMomentIds.includes(moment.id);
                  return (
                    <button
                      key={moment.id}
                      type="button"
                      onClick={() => handleSelectMoment(moment)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36] ${
                        active
                          ? 'bg-[#2D1B10] text-[#FAF6F0]'
                          : 'bg-[#FFFFFF] border border-[#2D1B10]/10 text-[#5B3E2B] hover:border-[#2D1B10]/30'
                      }`}
                    >
                      <span>{moment.tabLabel}</span>
                      {seen && <CheckCircle2 className="w-3.5 h-3.5 text-[#B66E36]" />}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#8A705D] font-mono tabular-nums">
                Momentos girados: {exploredMomentIds.length} / {CAMPAIGN_MOMENTS.length}
              </p>
            </div>

            {/* Interactive Flip Storytelling Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 bg-[#FFFFFF] rounded-2xl border border-[#2D1B10]/10 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#8A705D]">
                    <span>{selectedMoment.segment}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedMoment.cities}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2D1B10] mt-3 text-balance">
                    {selectedMoment.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#5B3E2B] leading-relaxed">
                    {selectedMoment.copy}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#2D1B10]/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleFlipMoment}
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#B66E36] text-[#FAF6F0] text-sm font-medium hover:bg-[#9D5B29] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D1B10]"
                  >
                    <RotateCw className="w-4 h-4" />
                    <span>{isFlipped ? 'Volver a lo cotidiano' : 'Darle la vuelta'}</span>
                  </button>

                  <span className="text-xs font-mono text-[#8A705D]">
                    {isFlipped ? 'Transformado' : 'Lo cotidiano'}
                  </span>
                </div>
              </div>

              {/* Right: 5-Stage Visual Transformation */}
              <div className="lg:col-span-7 bg-[#F2EBE1] rounded-2xl border border-[#2D1B10]/10 p-6 sm:p-8 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {!isFlipped ? (
                    <motion.div
                      key={`routine-${selectedMoment.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="h-full flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-xs font-mono text-[#8A705D]">Momento 1 · Lo cotidiano</p>
                        <h4 className="font-display text-2xl font-semibold text-[#2D1B10] mt-2">
                          {selectedMoment.routineScene}
                        </h4>
                      </div>

                      <div className="my-8 py-6 border-y border-[#2D1B10]/10">
                        <p className="text-sm italic text-[#5B3E2B]">
                          “{selectedMoment.commercialLine}”
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#5B3E2B]">
                        <span>Estado actual: ritual tradicional</span>
                        <button
                          type="button"
                          onClick={handleFlipMoment}
                          className="font-semibold text-[#2D1B10] underline underline-offset-4 cursor-pointer"
                        >
                          Interrumpir con Cafú
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`transformed-${selectedMoment.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="h-full flex flex-col justify-between space-y-5"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-mono text-[#B66E36]">
                          Secuencia de transformación Cafú
                        </p>
                        <span className="text-xs font-medium text-[#2D1B10]">
                          Cafú · Vive el café diferente
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-[#FFFFFF] p-4 rounded-xl border border-[#2D1B10]/10">
                          <p className="text-xs font-mono text-[#8A705D]">02. Interrupción</p>
                          <p className="text-sm text-[#2D1B10] mt-2 leading-relaxed">
                            {selectedMoment.interruptionScene}
                          </p>
                        </div>
                        <div className="bg-[#FFFFFF] p-4 rounded-xl border border-[#2D1B10]/10">
                          <p className="text-xs font-mono text-[#8A705D]">03. Transformación</p>
                          <p className="text-sm text-[#2D1B10] mt-2 leading-relaxed">
                            {selectedMoment.transformationScene}
                          </p>
                        </div>
                        <div className="bg-[#2D1B10] text-[#FAF6F0] p-4 rounded-xl">
                          <p className="text-xs font-mono text-[#D69D6E]">04. Reacción</p>
                          <p className="text-sm mt-2 leading-relaxed">
                            {selectedMoment.reactionScene}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-[#5B3E2B] pt-2 border-t border-[#2D1B10]/10">
                        Cierre de pieza: {selectedMoment.headline} Vive el café diferente.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        ) : (
          /* Interactive 20s Mini-Game */
          <div className="bg-[#F2EBE1] rounded-2xl border border-[#2D1B10]/10 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2D1B10]/10">
              <div>
                <h3 className="font-display text-xl font-bold text-[#2D1B10]">
                  Reto relámpago: Dale la vuelta al día
                </h3>
                <p className="text-sm text-[#5B3E2B] mt-0.5">
                  Toca las rutinas iluminadas antes de que cambien para transformarlas en esferas Cafú.
                </p>
              </div>

              <div className="flex items-center gap-6 font-mono text-sm tabular-nums">
                <div>
                  <span className="text-xs text-[#8A705D] block">Tiempo</span>
                  <span className="font-semibold text-[#2D1B10]">{timeLeft}s</span>
                </div>
                <div>
                  <span className="text-xs text-[#8A705D] block">Racha</span>
                  <span className="font-semibold text-[#B66E36]">x{streak >= 5 ? 3 : streak >= 3 ? 2 : 1}</span>
                </div>
                <div>
                  <span className="text-xs text-[#8A705D] block">Puntos</span>
                  <span className="font-semibold text-[#2D1B10]">{score}</span>
                </div>
              </div>
            </div>

            {gameStatus === 'idle' && (
              <div className="py-12 text-center max-w-md mx-auto">
                <p className="text-sm text-[#5B3E2B] leading-relaxed">
                  Tienes 20 segundos para interrumpir la rutina. Cada giro suma 10 puntos y las
                  rachas consecutivas multiplican tu resultado.
                </p>
                {bestGameScore > 0 && (
                  <p className="mt-2 text-xs font-mono text-[#B66E36] tabular-nums">
                    Tu mejor marca: {bestGameScore} pts · {getRank(bestGameScore)}
                  </p>
                )}
                <button
                  type="button"
                  onClick={startGame}
                  className="mt-6 inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#2D1B10] text-[#FAF6F0] text-sm font-medium hover:bg-[#3B2314] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4" />
                  <span>Empezar reto de 20s</span>
                </button>
              </div>
            )}

            {gameStatus === 'playing' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                {tiles.map((tile) => {
                  const isTarget = tile.active && !tile.flipped;
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => handleTileTap(tile.id)}
                      className={`h-28 rounded-xl border p-4 flex flex-col justify-between text-left transition-transform active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36] ${
                        tile.flipped
                          ? 'bg-[#2D1B10] border-[#2D1B10] text-[#FAF6F0]'
                          : isTarget
                            ? 'bg-[#FFFFFF] border-[#B66E36] text-[#2D1B10] shadow-sm'
                            : 'bg-[#FAF6F0]/60 border-[#2D1B10]/10 text-[#8A705D]'
                      }`}
                    >
                      <span className="text-[11px] font-mono">
                        {tile.flipped ? 'Cafú activo' : isTarget ? 'Toca para girar' : 'En pausa'}
                      </span>
                      <span className="font-display text-base font-semibold">
                        {tile.flipped ? tile.cafuLabel : tile.routineLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {gameStatus === 'finished' && (
              <div className="py-10 text-center max-w-md mx-auto">
                <p className="text-xs font-mono text-[#B66E36]">Tiempo completado</p>
                <h4 className="font-display text-3xl font-bold text-[#2D1B10] mt-1 tabular-nums">
                  {score} puntos
                </h4>
                <p className="text-sm font-medium text-[#5B3E2B] mt-2">
                  Rango desbloqueado: {getRank(score)}
                </p>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={startGame}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2D1B10] text-[#FAF6F0] text-sm font-medium hover:bg-[#3B2314] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Jugar de nuevo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('stories')}
                    className="px-5 py-2.5 rounded-lg border border-[#2D1B10]/20 text-[#2D1B10] text-sm font-medium hover:bg-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Ver momentos
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
