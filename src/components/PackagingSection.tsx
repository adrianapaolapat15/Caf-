import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCw, QrCode, Check, ArrowRight } from 'lucide-react';
import {
  CAFU_FLAVORS,
  CAMPAIGN_MOMENTS,
  PACKAGING_RECIPES,
  CafuFlavor,
} from '../data/cafuData';

interface PackagingSectionProps {
  selectedFlavor: CafuFlavor;
  onSelectFlavor: (flavor: CafuFlavor) => void;
  subtractionCompleted: boolean;
  exploredMomentsCount: number;
  bestGameScore: number;
}

const CITIES = ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Otra ciudad'];

export const PackagingSection: React.FC<PackagingSectionProps> = ({
  selectedFlavor,
  onSelectFlavor,
  subtractionCompleted,
  exploredMomentsCount,
  bestGameScore,
}) => {
  const [boxFlipped, setBoxFlipped] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [selectedRecipeId, setSelectedRecipeId] = useState(PACKAGING_RECIPES[0].id);

  // Reservation form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(CITIES[0]);
  const [momentChoice, setMomentChoice] = useState(CAMPAIGN_MOMENTS[0].tabLabel);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedPass, setSubmittedPass] = useState<{
    code: string;
    name: string;
    city: string;
    flavorName: string;
    momentChoice: string;
  } | null>(null);

  const activeRecipe =
    PACKAGING_RECIPES.find((r) => r.id === selectedRecipeId) || PACKAGING_RECIPES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Ingresa tu nombre para generar tu pase Cafú.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Ingresa un correo electrónico válido.');
      return;
    }

    setErrorMessage('');
    const passNumber = Math.floor(1000 + Math.random() * 9000);
    setSubmittedPass({
      code: `CAFU-${passNumber}`,
      name: trimmedName,
      city,
      flavorName: selectedFlavor.name,
      momentChoice,
    });
  };

  return (
    <section id="empaque" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#B66E36] mb-2">
            03. Empaque y punto de encuentro
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2D1B10] text-balance">
            ¿Listo para darle la vuelta al café?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive 3D Packaging Box + QR Recipes */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="perspective-1200">
              <motion.div
                animate={{ rotateY: boxFlipped ? 180 : 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full min-h-[340px] preserve-3d"
              >
                {/* Front of Packaging */}
                <div className="absolute inset-0 backface-hidden bg-[#FFFFFF] rounded-2xl border border-[#2D1B10]/15 p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-2xl font-bold tracking-tight text-[#2D1B10]">
                        CAFÚ
                      </p>
                      <p className="text-xs text-[#8A705D] mt-0.5">
                        Esferas de café helado colombiano
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#5B3E2B] tabular-nums">
                      6 esferas · 0 vasos
                    </span>
                  </div>

                  <div className="my-6 flex items-center justify-center">
                    <img
                      src="/assets/aistudio/image_c8ceb092.png"
                      alt="Empaque Cafú"
                      referrerPolicy="no-referrer"
                      className="w-36 h-36 object-contain"
                    />
                  </div>

                  <div className="pt-4 border-t border-[#2D1B10]/10 flex items-center justify-between gap-4">
                    <p className="text-sm font-medium text-[#2D1B10]">
                      Vive el café diferente.
                    </p>
                    <button
                      type="button"
                      onClick={() => setBoxFlipped(true)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#B66E36] hover:text-[#2D1B10] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Voltear empaque</span>
                    </button>
                  </div>
                </div>

                {/* Back of Packaging */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#2D1B10] text-[#FAF6F0] rounded-2xl p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div className="max-w-xs">
                      <p className="font-display text-xl font-bold leading-snug">
                        No es solo café. Es una nueva forma de disfrutarlo.
                      </p>
                      <p className="text-xs text-[#D69D6E] mt-2">
                        Dale la vuelta al momento.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setBoxFlipped(false)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#D69D6E] hover:text-[#FAF6F0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Ver frente</span>
                    </button>
                  </div>

                  {/* Interactive QR Code area */}
                  <div className="my-4 p-4 rounded-xl bg-[#3B2314] border border-[#FAF6F0]/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-[#FAF6F0] text-[#2D1B10] flex items-center justify-center shrink-0">
                        <QrCode className="w-11 h-11" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">Escanea o abre recetas</p>
                        <p className="text-xs text-[#E4D5C5] mt-0.5">
                          3 formas de disfrutar tus esferas Cafú en casa o en el break.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setQrOpen(true);
                        document
                          .getElementById('qr-recetas')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                      }}
                      className="px-3.5 py-2 rounded-lg bg-[#B66E36] text-[#FAF6F0] text-xs font-medium hover:bg-[#9D5B29] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {qrOpen ? 'Recetas activas' : 'Abrir QR'}
                    </button>
                  </div>

                  <div className="text-xs text-[#E4D5C5] flex items-center justify-between pt-3 border-t border-[#FAF6F0]/10">
                    <span>Café colombiano · Almendras · Canela · Hielo</span>
                    <span className="font-mono">-4 °C</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Expandable QR Recipes Drawer */}
            <div
              id="qr-recetas"
              className={`bg-[#F2EBE1] rounded-2xl border p-6 transition-colors ${
                qrOpen ? 'border-[#B66E36]' : 'border-[#2D1B10]/10'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <p className="text-xs font-medium text-[#5B3E2B]">
                  Contenido del QR del empaque · Formas de preparación
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PACKAGING_RECIPES.map((recipe) => (
                    <button
                      key={recipe.id}
                      type="button"
                      onClick={() => {
                        setSelectedRecipeId(recipe.id);
                        setQrOpen(true);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeRecipe.id === recipe.id
                          ? 'bg-[#2D1B10] text-[#FAF6F0]'
                          : 'bg-[#FFFFFF] text-[#5B3E2B] hover:text-[#2D1B10]'
                      }`}
                    >
                      {recipe.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#2D1B10]/10">
                <div className="flex items-center gap-2 text-xs text-[#8A705D] font-mono tabular-nums">
                  <span>{activeRecipe.prepTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeRecipe.servingStyle}</span>
                </div>
                <p className="text-sm text-[#2D1B10] mt-2 leading-relaxed">
                  {activeRecipe.description}
                </p>
                <ol className="mt-3 space-y-1.5 text-xs text-[#5B3E2B] list-decimal list-inside">
                  {activeRecipe.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* Right: Interactive Tasting Pass / Early Access Reservation */}
          <div id="reservar" className="lg:col-span-6 bg-[#FFFFFF] rounded-2xl border border-[#2D1B10]/15 p-6 sm:p-8 flex flex-col justify-between">
            {!submittedPass ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5 flex flex-col h-full justify-between">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-medium text-[#B66E36]">Pase de degustación</p>
                    <h3 className="font-display text-2xl font-bold text-[#2D1B10] mt-1">
                      Reserva tu primera caja Cafú
                    </h3>
                    <p className="text-sm text-[#5B3E2B] mt-1">
                      Cuéntanos qué momento quieres cambiar hoy y recibe acceso prioritario al lanzamiento.
                    </p>
                  </div>

                  {/* Moment Selection */}
                  <div>
                    <label className="block text-xs font-medium text-[#2D1B10] mb-2">
                      ¿Qué momento quieres cambiar hoy?
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {CAMPAIGN_MOMENTS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMomentChoice(m.tabLabel)}
                          className={`px-3 py-2 rounded-lg text-xs font-medium border text-left transition-colors cursor-pointer truncate ${
                            momentChoice === m.tabLabel
                              ? 'bg-[#2D1B10] border-[#2D1B10] text-[#FAF6F0]'
                              : 'bg-[#FAF6F0] border-[#2D1B10]/10 text-[#5B3E2B] hover:border-[#2D1B10]/30'
                          }`}
                        >
                          {m.tabLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Flavor Selection */}
                  <div>
                    <label htmlFor="flavor-select" className="block text-xs font-medium text-[#2D1B10] mb-1.5">
                      Esfera preferida
                    </label>
                    <select
                      id="flavor-select"
                      value={selectedFlavor.id}
                      onChange={(e) => {
                        const found = CAFU_FLAVORS.find((f) => f.id === e.target.value);
                        if (found) onSelectFlavor(found);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF6F0] border border-[#2D1B10]/15 text-sm text-[#2D1B10] focus:outline-none focus:ring-2 focus:ring-[#B66E36]"
                    >
                      {CAFU_FLAVORS.map((flavor) => (
                        <option key={flavor.id} value={flavor.id}>
                          {flavor.name} — {flavor.tagline}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cafu-name" className="block text-xs font-medium text-[#2D1B10] mb-1.5">
                        Tu nombre
                      </label>
                      <input
                        id="cafu-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Camila Restrepo"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF6F0] border border-[#2D1B10]/15 text-sm text-[#2D1B10] placeholder:text-[#8A705D]/70 focus:outline-none focus:ring-2 focus:ring-[#B66E36]"
                      />
                    </div>
                    <div>
                      <label htmlFor="cafu-city" className="block text-xs font-medium text-[#2D1B10] mb-1.5">
                        Ciudad
                      </label>
                      <select
                        id="cafu-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF6F0] border border-[#2D1B10]/15 text-sm text-[#2D1B10] focus:outline-none focus:ring-2 focus:ring-[#B66E36]"
                      >
                        {CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cafu-email" className="block text-xs font-medium text-[#2D1B10] mb-1.5">
                      Correo electrónico
                    </label>
                    <input
                      id="cafu-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="camila@ejemplo.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF6F0] border border-[#2D1B10]/15 text-sm text-[#2D1B10] placeholder:text-[#8A705D]/70 focus:outline-none focus:ring-2 focus:ring-[#B66E36]"
                    />
                  </div>

                  {errorMessage && (
                    <p role="alert" className="text-xs font-medium text-[#9B2C2C]">
                      {errorMessage}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-[#2D1B10]/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-[#8A705D] font-mono tabular-nums">
                    Retos: {(subtractionCompleted ? 1 : 0) + (exploredMomentsCount >= 2 ? 1 : 0) + (bestGameScore > 0 ? 1 : 0)} / 3
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2D1B10] text-[#FAF6F0] text-sm font-medium hover:bg-[#3B2314] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36]"
                  >
                    <span>Generar mi pase Cafú</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col justify-between h-full space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#2D1B10]">
                    <Check className="w-4 h-4 text-[#B66E36]" />
                    <span>Pase de lanzamiento confirmado</span>
                  </div>
                  <h3 className="font-display text-3xl font-bold text-[#2D1B10] mt-2">
                    Listo, {submittedPass.name}
                  </h3>
                  <p className="text-sm text-[#5B3E2B] mt-2 leading-relaxed">
                    Tu selección quedó registrada para las primeras entregas en {submittedPass.city}.
                    Pronto recibirás novedades para vivir el café diferente.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F2EBE1] border border-[#2D1B10]/10 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#2D1B10]/10">
                    <span className="font-mono text-xs text-[#8A705D]">Código de pase</span>
                    <span className="font-mono text-sm font-semibold text-[#2D1B10] tabular-nums">
                      {submittedPass.code}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-[#8A705D]">Esfera elegida</p>
                      <p className="font-semibold text-[#2D1B10] mt-0.5">{submittedPass.flavorName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#8A705D]">Tu momento</p>
                      <p className="font-semibold text-[#2D1B10] mt-0.5">{submittedPass.momentChoice}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#8A705D]">Ciudad</p>
                      <p className="font-semibold text-[#2D1B10] mt-0.5">{submittedPass.city}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#8A705D]">Mejor marca juego</p>
                      <p className="font-semibold text-[#2D1B10] mt-0.5 font-mono tabular-nums">
                        {bestGameScore} pts
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#2D1B10]/10">
                  <span className="text-xs text-[#8A705D]">#DaleLaVuelta · Cafú</span>
                  <button
                    type="button"
                    onClick={() => setSubmittedPass(null)}
                    className="text-xs font-semibold text-[#2D1B10] underline underline-offset-4 cursor-pointer"
                  >
                    Editar reserva
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
