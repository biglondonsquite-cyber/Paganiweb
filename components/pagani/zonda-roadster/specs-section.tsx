'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

type SpecNode = {
  id: string
  label: string
  details: string
  backgroundImage: string
  backgroundAlt: string
  objectPosition?: string
}

const specNodes: SpecNode[] = [
  {
    id: 'engine',
    label: 'ENGINE',
    details:
      'MERCEDES-BENZ M 120 7.3 AMG; 12 CYLINDER V 60°; DISPLACEMENT 7291 CC; MAX. POWER (KW) HP/RPM: (408) 555/5900; MAX. TORQUE NM/RPM: 750/4050',
    backgroundImage: '/images/beauty-signature.png',
    backgroundAlt: 'Carbon-fiber Mercedes-Benz AMG 7.3 V12 engine bay macro',
    objectPosition: 'center center',
  },
  {
    id: 'transmission',
    label: 'TRANSMISSION',
    details:
      'REAR WHEEL DRIVE; SELF-LOCKING DIFFERENTIAL WITH VISCOUS COUPLING; TRACTION CONTROL WITH DEDICATED ELECTRONIC MANAGEMENT',
    backgroundImage: '/images/the-challenge.png',
    backgroundAlt: 'Zonda Roadster rear drivetrain and diffuser',
    objectPosition: 'center center',
  },
  {
    id: 'clutch',
    label: 'CLUTCH',
    details:
      'SINGLE-PLATE DRY CLUTCH; HYDRAULIC CONTROL; LIGHTWEIGHT FLYWHEEL ENGINEERED FOR HIGH-TORQUE RESPONSE',
    backgroundImage: '/images/history/hero-cockpit.png',
    backgroundAlt: 'Zonda Roadster pedal and drivetrain assembly',
    objectPosition: 'left bottom',
  },
  {
    id: 'gearbox',
    label: 'GEARBOX',
    details:
      '6-SPEED MANUAL SYNCHRONIZED + REVERSE; TRANSVERSELY MOUNTED WITH EXPOSED MACHINED ALUMINUM GATE',
    backgroundImage: '/images/history/hero-cockpit.png',
    backgroundAlt: 'Zonda Roadster gated 6-speed manual shifter',
    objectPosition: 'center center',
  },
  {
    id: 'brakes',
    label: 'BRAKES',
    details:
      '4 VENTILATED BREMBO DISCS WITH HYDRAULIC POWER BRAKE; FRONT 355X32 MM 6-PISTON CALIPERS; REAR 335X32 MM 4-PISTON CALIPERS; BOSCH ABS',
    backgroundImage: '/images/perfection.png',
    backgroundAlt: 'Brembo ventilated brake disc and caliper assembly',
    objectPosition: 'left bottom',
  },
  {
    id: 'steering',
    label: 'STEERING',
    details:
      'RACK AND PINION WITH HYDRAULIC POWER ASSIST; 2.4 TURNS LOCK-TO-LOCK; CARBON-FIBER AND LEATHER STEERING WHEEL',
    backgroundImage: '/images/history/hero-cockpit.png',
    backgroundAlt: 'Pagani Zonda Roadster cockpit steering column',
    objectPosition: 'left center',
  },
  {
    id: 'wheels',
    label: 'WHEELS',
    details:
      'FORGED ALUMINUM ALLOY OZ RACING MONOBLOCK WHEELS; FRONT 9.5J X 19" WITH 255/35 R19; REAR 12.5J X 19" WITH 345/35 R19 MICHELIN PILOT SPORT',
    backgroundImage: '/images/perfection.png',
    backgroundAlt: 'Forged alloy wheel and low-profile tire detail',
    objectPosition: 'right bottom',
  },
  {
    id: 'suspensions',
    label: 'SUSPENSIONS',
    details:
      '4 INDEPENDENT WHEELS WITH DOUBLE WISHBONES IN FORGED AVIONAL ALLOY; COIL SPRINGS AND ÖHLINS ADJUSTABLE SHOCK ABSORBERS; ANTI-ROLL BAR',
    backgroundImage: '/images/research-mirror.png',
    backgroundAlt: 'Forged Avional double-wishbone suspension detail',
    objectPosition: 'center center',
  },
  {
    id: 'structure',
    label: 'STRUCTURE',
    details:
      'CENTRAL MONOCOQUE IN CARBON FIBER WITH FRONT AND REAR CR-MO SPACE FRAMES; MD SYSTEM CARBON-FIBER BODYWORK; REMOVABLE CARBON & CLOTH ROOF',
    backgroundImage: '/images/utopia-roadster.png',
    backgroundAlt: 'Autoclave carbon-fiber monocoque structure',
    objectPosition: 'center center',
  },
  {
    id: 'dimensions',
    label: 'DIMENSIONS',
    details:
      'LENGTH 4395 MM; WIDTH 2055 MM; HEIGHT 1151 MM; WHEELBASE 2730 MM; DRY WEIGHT 1280 KG; WEIGHT DISTRIBUTION 46% FRONT / 54% REAR',
    backgroundImage: '/images/huayra-roadster.png',
    backgroundAlt: 'Pagani Zonda Roadster aerodynamic proportions',
    objectPosition: 'center center',
  },
  {
    id: 'performances',
    label: 'PERFORMANCES',
    details:
      '0–100 KM/H IN 3.7 SEC; TOP SPEED OVER 335 KM/H; LATERAL ACCELERATION 1.3 G; 100–0 KM/H BRAKING DISTANCE 32 M',
    backgroundImage: '/images/the-dream-road.png',
    backgroundAlt: 'Pagani Zonda Roadster at speed on open road',
    objectPosition: 'center center',
  },
]

function ZondaFrontSilhouette() {
  return (
    <svg
      viewBox="0 0 640 240"
      className="h-auto w-[min(78vw,560px)] select-none opacity-85"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="zonda-glow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="65%" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
        <linearGradient id="zonda-body" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#262626" />
          <stop offset="55%" stopColor="#141414" />
          <stop offset="100%" stopColor="#070707" />
        </linearGradient>
      </defs>

      {/* Ambient studio floor reflection */}
      <ellipse cx="320" cy="205" rx="270" ry="26" fill="url(#zonda-glow)" />

      {/* Wing mirrors */}
      <path d="M126 112c-16-4-26-10-28-16 10-4 22-2 32 4" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" fill="#111" />
      <path d="M514 112c16-4 26-10 28-16-10-4-22-2-32 4" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" fill="#111" />

      {/* Roll hoops & open cockpit windshield */}
      <path d="M225 94c10-26 30-42 95-42s85 16 95 42" stroke="rgba(255,255,255,0.3)" strokeWidth="1.3" fill="rgba(255,255,255,0.03)" />
      <path d="M242 92a14 18 0 0 1 28 0M370 92a14 18 0 0 1 28 0" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />

      {/* Sculpted front fenders & central nose */}
      <path
        d="M84 176c4-32 22-56 58-68 38-12 72-12 104-6l34 10h80l34-10c32-6 66-6 104 6 36 12 54 36 58 68l-14 18H98l-14-18Z"
        fill="url(#zonda-body)"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.2"
      />

      {/* Hood crease lines */}
      <path d="M210 104c18 18 32 42 40 72M430 104c-18 18-32 42-40 72" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      <path d="M268 184h104l-10-22h-84l-10 22Z" fill="#060606" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />

      {/* Iconic twin-pair Zonda headlamps */}
      <g stroke="rgba(255,255,255,0.45)" strokeWidth="1.1">
        <circle cx="148" cy="142" r="10" fill="#0d0d0d" />
        <circle cx="174" cy="145" r="9" fill="#0d0d0d" />
        <circle cx="492" cy="142" r="10" fill="#0d0d0d" />
        <circle cx="466" cy="145" r="9" fill="#0d0d0d" />
      </g>
      <circle cx="148" cy="142" r="3" fill="rgba(255,255,255,0.55)" />
      <circle cx="174" cy="145" r="2.5" fill="rgba(255,255,255,0.4)" />
      <circle cx="492" cy="142" r="3" fill="rgba(255,255,255,0.55)" />
      <circle cx="466" cy="145" r="2.5" fill="rgba(255,255,255,0.4)" />

      {/* Front splitter */}
      <path d="M88 192h464" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
    </svg>
  )
}

export function SpecsSection() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const activeSpec = specNodes.find((s) => s.id === activeId) ?? null

  // Semi-circular SVG geometry (bottom-anchored arc)
  const svgWidth = 860
  const svgHeight = 310
  const cx = svgWidth / 2
  const cy = 285
  const radius = 240

  return (
    <section
      id="section-04"
      data-step="4"
      className="relative flex h-svh min-h-[680px] w-full snap-start flex-col items-center justify-between overflow-hidden bg-[#050505]"
      aria-labelledby="specs-heading"
    >
      {/* Background: default dark radial studio or crossfaded macro photo */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 62%, rgba(45,45,45,0.38) 0%, rgba(5,5,5,0.96) 62%, #000 100%)',
          }}
        />
        <AnimatePresence mode="wait">
          {activeSpec && (
            <motion.div
              key={activeSpec.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={activeSpec.backgroundImage}
                alt={activeSpec.backgroundAlt}
                fill
                sizes="100vw"
                style={{ objectPosition: activeSpec.objectPosition ?? 'center' }}
                className="object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-black/45" />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 52%, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.78) 68%, rgba(0,0,0,0.96) 100%)',
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Centered readout / default silhouette */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-16 text-center">
        <AnimatePresence mode="wait">
          {!activeSpec ? (
            <motion.div
              key="specs-default"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center"
            >
              <h2
                id="specs-heading"
                className="mb-8 text-lg font-normal uppercase tracking-[0.28em] text-white md:text-xl"
              >
                Specifications
              </h2>
              <ZondaFrontSilhouette />
            </motion.div>
          ) : (
            <motion.div
              key={activeSpec.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl"
            >
              <h2
                id="specs-heading"
                className="text-sm font-medium uppercase tracking-[0.26em] text-white md:text-base"
              >
                {activeSpec.label}
              </h2>
              <p className="mt-5 text-[11px] font-light uppercase leading-[2] tracking-[0.16em] text-white/85 md:text-xs">
                {activeSpec.details}
              </p>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="mt-6 text-[10px] uppercase tracking-[0.24em] text-white/45 transition-colors hover:text-white"
              >
                Reset view
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom-anchored semi-circular interactive dial */}
      <div className="relative z-10 w-full max-w-[900px] px-4 pb-2">
        {/* Desktop & tablet radial SVG arc */}
        <div className="hidden sm:block">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="mx-auto h-auto w-full max-w-[860px] overflow-visible"
            role="tablist"
            aria-label="Zonda Roadster specification categories"
          >
            {/* Semi-circular thin arc */}
            <path
              d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1"
            />

            {specNodes.map((node, index) => {
              // 11 nodes evenly spaced from 180° (left) to 0° (right)
              const angle = Math.PI - (index / (specNodes.length - 1)) * Math.PI
              const x = cx + radius * Math.cos(angle)
              const y = cy - radius * Math.sin(angle)
              const isSelected = activeId === node.id

              // Position labels cleanly outside the arc
              const isTop = index === 5
              const isLeft = index < 5
              const labelX = isTop ? x : isLeft ? x - 14 : x + 14
              const labelY = isTop ? y - 16 : y + 3
              const textAnchor = isTop ? 'middle' : isLeft ? 'end' : 'start'

              return (
                <g
                  key={node.id}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isSelected}
                  aria-label={node.label}
                  onClick={() => setActiveId((prev) => (prev === node.id ? null : node.id))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActiveId((prev) => (prev === node.id ? null : node.id))
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  {/* Larger invisible hit area */}
                  <circle cx={x} cy={y} r="18" fill="transparent" />

                  {/* Glowing outer ring on active */}
                  {isSelected && (
                    <circle
                      cx={x}
                      cy={y}
                      r="9"
                      fill="rgba(255,255,255,0.14)"
                      stroke="rgba(255,255,255,0.9)"
                      strokeWidth="1.2"
                      style={{ filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.85))' }}
                    />
                  )}

                  {/* Center dot */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 4 : 3}
                    fill={isSelected ? '#ffffff' : 'rgba(255,255,255,0.85)'}
                  />

                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor={textAnchor}
                    className="select-none text-[10px] uppercase tracking-[0.16em] transition-colors"
                    fill={isSelected ? '#ffffff' : 'rgba(255,255,255,0.65)'}
                  >
                    {node.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Mobile compact pill selector */}
        <div className="mb-10 flex flex-wrap justify-center gap-2 sm:hidden">
          {specNodes.map((node) => {
            const isSelected = activeId === node.id
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId((prev) => (prev === node.id ? null : node.id))}
                className={`border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  isSelected
                    ? 'border-white bg-white/15 text-white'
                    : 'border-white/20 text-white/65 hover:border-white/50 hover:text-white'
                }`}
              >
                {node.label}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
