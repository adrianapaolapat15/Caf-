import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CafuFlavor } from '../data/cafuData';

interface SphereVisualProps {
  flavor: CafuFlavor;
  cupSubtracted?: boolean;
  flipped?: boolean;
  size?: 'md' | 'lg';
  onInteract?: () => void;
}

export const SphereVisual: React.FC<SphereVisualProps> = ({
  flavor,
  cupSubtracted = true,
  flipped = false,
  size = 'lg',
  onInteract,
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -14, y: nx * 14 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const dimensionClass =
    size === 'lg' ? 'w-64 h-64 sm:w-72 sm:h-72' : 'w-48 h-48 sm:w-56 sm:h-56';

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onInteract}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInteract?.();
        }
      }}
      aria-label={`Esfera Cafú sabor ${flavor.name}. Haz clic para girar`}
      className="relative flex items-center justify-center cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66E36] rounded-full p-4"
    >
      {/* Subtle ground shadow */}
      <motion.div
        animate={{
          scaleX: flipped ? 0.85 : 1,
          opacity: cupSubtracted ? 0.25 : 0.14,
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-2 w-40 h-5 rounded-full bg-[#2D1B10] blur-md pointer-events-none"
      />

      {/* Traditional Cup Silhouette (fades out when subtracted) */}
      <motion.div
        initial={false}
        animate={{
          opacity: cupSubtracted ? 0 : 0.88,
          scale: cupSubtracted ? 1.12 : 1,
          y: cupSubtracted ? 16 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <svg viewBox="0 0 240 240" className="w-60 h-60 sm:w-64 sm:h-64" aria-hidden="true">
          {/* Minimalist disposable cup outline */}
          <path
            d="M72 68 L168 68 L154 202 C153 208 147 212 141 212 L99 212 C93 212 87 208 86 202 Z"
            fill="none"
            stroke="#8A705D"
            strokeWidth="2.5"
            strokeDasharray="6 5"
          />
          <path
            d="M66 56 L174 56 L170 68 L70 68 Z"
            fill="none"
            stroke="#8A705D"
            strokeWidth="2.5"
            strokeDasharray="6 5"
          />
        </svg>
      </motion.div>

      {/* Main Cafú Sphere */}
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: (flipped ? 180 : 0) + tilt.y,
          scale: cupSubtracted ? 1 : 0.72,
          y: cupSubtracted ? 0 : 12,
        }}
        transition={{ type: 'spring', stiffness: 210, damping: 22 }}
        className={`${dimensionClass} relative preserve-3d`}
      >
        {/* Front Face: Iconic Cafú Iced Coffee Sphere */}
        <div className="absolute inset-0 backface-hidden">
          <svg viewBox="0 0 260 260" className="w-full h-full drop-shadow-sm">
            <defs>
              <radialGradient id={`sphereShell-${flavor.id}`} cx="36%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.95" />
                <stop offset="58%" stopColor={flavor.highlightColor} stopOpacity="0.45" />
                <stop offset="100%" stopColor={flavor.secondaryColor} stopOpacity="0.35" />
              </radialGradient>
              <linearGradient id={`coffeeSwirl-${flavor.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={flavor.secondaryColor} />
                <stop offset="55%" stopColor={flavor.primaryColor} />
                <stop offset="100%" stopColor="#1E1109" />
              </linearGradient>
              <clipPath id={`sphereClip-${flavor.id}`}>
                <circle cx="130" cy="130" r="108" />
              </clipPath>
            </defs>

            {/* Outer shell backdrop */}
            <circle
              cx="130"
              cy="130"
              r="110"
              fill={`url(#sphereShell-${flavor.id})`}
              stroke="#2D1B10"
              strokeWidth="4"
            />

            {/* Swirling Coffee & Plant Milk inside sphere */}
            <g clipPath={`url(#sphereClip-${flavor.id})`}>
              <motion.path
                animate={{
                  d: [
                    'M 18 135 Q 72 110 130 132 T 242 126 L 242 250 L 18 250 Z',
                    'M 18 128 Q 76 146 132 124 T 242 134 L 242 250 L 18 250 Z',
                    'M 18 135 Q 72 110 130 132 T 242 126 L 242 250 L 18 250 Z',
                  ],
                }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                fill={`url(#coffeeSwirl-${flavor.id})`}
              />

              {/* Creamy milk ribbon */}
              <motion.path
                animate={{
                  d: [
                    'M 22 148 Q 88 126 136 148 T 238 142 L 238 164 Q 180 176 130 156 T 22 162 Z',
                    'M 22 142 Q 82 162 138 138 T 238 150 L 238 172 Q 176 158 130 170 T 22 158 Z',
                    'M 22 148 Q 88 126 136 148 T 238 142 L 238 164 Q 180 176 130 156 T 22 162 Z',
                  ],
                }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                fill={flavor.highlightColor}
                opacity="0.55"
              />

              {/* Three Suspended Ice Cubes matching the Cafú logo */}
              <motion.g
                animate={{ y: [-2, 3, -2], rotate: [-2, 2, -2] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ originX: '100px', originY: '115px' }}
              >
                <rect
                  x="76"
                  y="94"
                  width="34"
                  height="32"
                  rx="7"
                  transform="rotate(-14 93 110)"
                  fill={flavor.primaryColor}
                  stroke="#FAF6F0"
                  strokeWidth="2.5"
                />
                <path
                  d="M80 100 L102 96"
                  stroke="#FAF6F0"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              </motion.g>

              <motion.g
                animate={{ y: [2, -3, 2], rotate: [2, -2, 2] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ originX: '146px', originY: '104px' }}
              >
                <rect
                  x="132"
                  y="88"
                  width="24"
                  height="24"
                  rx="5"
                  transform="rotate(18 144 100)"
                  fill={flavor.primaryColor}
                  stroke="#FAF6F0"
                  strokeWidth="2"
                />
              </motion.g>

              <motion.g
                animate={{ y: [-1, 4, -1], rotate: [1, -3, 1] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                style={{ originX: '165px', originY: '140px' }}
              >
                <rect
                  x="146"
                  y="122"
                  width="32"
                  height="30"
                  rx="6"
                  transform="rotate(24 162 137)"
                  fill={flavor.primaryColor}
                  stroke="#FAF6F0"
                  strokeWidth="2.5"
                />
              </motion.g>

              {/* Micro cinnamon / roasted coffee specks */}
              <circle cx="82" cy="182" r="3" fill={flavor.highlightColor} opacity="0.7" />
              <circle cx="94" cy="192" r="2" fill={flavor.highlightColor} opacity="0.6" />
              <circle cx="176" cy="186" r="2.5" fill={flavor.highlightColor} opacity="0.65" />
            </g>

            {/* Glass reflection highlight */}
            <path
              d="M 62 72 C 78 52 104 44 128 44 C 110 56 84 68 68 86 Z"
              fill="#FFFFFF"
              opacity="0.75"
            />
            <path
              d="M 212 84 C 224 108 226 142 214 170"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>
        </div>

        {/* Back Face: Sensory X-Ray / Tasting Notes on Flip */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 flex items-center justify-center">
          <div className="w-[216px] h-[216px] sm:w-[236px] sm:h-[236px] rounded-full bg-[#2D1B10] text-[#FAF6F0] border-2 border-[#B66E36]/40 flex flex-col items-center justify-center text-center p-6 shadow-md">
            <span className="font-mono text-xs tracking-wider text-[#D69D6E] tabular-nums">
              {flavor.temperature} · 0 VASOS
            </span>
            <h4 className="font-display text-lg font-semibold mt-1.5 leading-tight text-balance">
              {flavor.name}
            </h4>
            <p className="text-xs text-[#E4D5C5] mt-2 leading-relaxed line-clamp-3">
              {flavor.tastingNotes}
            </p>
            <div className="mt-3 pt-2.5 border-t border-[#FAF6F0]/15 w-32 text-[11px] text-[#D69D6E]">
              {flavor.essence}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
