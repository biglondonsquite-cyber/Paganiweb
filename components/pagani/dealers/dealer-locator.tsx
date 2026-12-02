'use client'

import { useMemo, useRef, useState } from 'react'

type Dealer = {
  id: string
  name: string
  italicSuffix?: string
  role: string
  location: string
  address: string
  tel: string
  email?: string
  site?: string
  lat: number
  lon: number
}

const dealers: Dealer[] = [
  {
    id: 'kanoo',
    name: 'KANOO MOTORS',
    role: 'Authorized Service Centre for Bahrain',
    location: 'Tubli, BAHRAIN',
    address: 'Building: 800, Road: 123, Tubli, Block: 701,',
    tel: '+973 1778 0555',
    email: 'trevor.fletcher@kanoomotors.com.bh',
    site: 'https://ekkanoo.com',
    lat: 26.188,
    lon: 50.556,
  },
  {
    id: 'copenhagen',
    name: 'PAGANI',
    italicSuffix: 'of COPENHAGEN',
    role: 'Official Dealer for Denmark, Norway, Sweden and Finland',
    location: 'KONGENS LYNGBY, DENMARK',
    address: 'Lundtoftegaardsvej 10 2800',
    tel: '+45 70 23 09 01',
    email: 'info@formulaauto.dk',
    lat: 55.77,
    lon: 12.503,
  },
  {
    id: 'dallas',
    name: 'PAGANI',
    italicSuffix: 'of DALLAS',
    role: 'Official Dealer for the Dallas Metroplex',
    location: 'RICHARDSON, TEXAS (USA)',
    address: '601 S. Central Expy, Richardson, 75080',
    tel: '+1 972 381 4001',
    email: 'dking@usautotrust.com',
    site: 'https://www.paganidallas.com/',
    lat: 32.948,
    lon: -96.729,
  },
  {
    id: 'dubai',
    name: 'PAGANI',
    italicSuffix: 'of DUBAI',
    role: 'Official Dealer for UAE',
    location: 'Dubai, United Arab Emirates',
    address: 'Al Ittihad Road, Deira, P.O. Box: 19879',
    tel: '+971 800 724 264',
    email: 'info@pagani-uae.com',
    site: 'http://habtoormotors.com',
    lat: 25.276,
    lon: 55.34,
  },
  {
    id: 'hongkong',
    name: 'PAGANI',
    italicSuffix: 'of HONG KONG',
    role: 'Official Dealer for Hong Kong',
    location: 'HONG KONG, CHINA',
    address: 'Showroom: Shops 2-3, Centre Point, 181-185 Gl',
    tel: '+852 3159 6800',
    email: 'Kenneth@sps-automotive.com',
    site: 'http://www.sps-automotive.com',
    lat: 22.279,
    lon: 114.175,
  },
  {
    id: 'riyadh',
    name: 'PAGANI',
    italicSuffix: 'of RIYADH',
    role: 'Official Dealer Of Saudi Arabia',
    location: 'Riyadh, SAUDI ARABIA',
    address: 'Olaya Street, Al Olaya District, Riyadh',
    tel: '+966 11 460 0000',
    email: 'info@pagani-saudi.com',
    lat: 24.713,
    lon: 46.675,
  },
  {
    id: 'modena',
    name: 'PAGANI',
    italicSuffix: 'of MODENA',
    role: 'Automobili Factory Atelier & Showroom',
    location: 'SAN CESARIO SUL PANARO, ITALY',
    address: 'Via dell’Artigianato 5, 41018 Modena',
    tel: '+39 059 4739201',
    email: 'info@pagani.com',
    site: 'https://www.pagani.com',
    lat: 44.568,
    lon: 11.028,
  },
  {
    id: 'london',
    name: 'PAGANI',
    italicSuffix: 'of LONDON',
    role: 'Official Dealer for United Kingdom',
    location: 'LONDON, UNITED KINGDOM',
    address: '15–17 Berkeley Square, Mayfair, London W1J 6EL',
    tel: '+44 20 7499 9888',
    email: 'london@pagani-uk.com',
    lat: 51.509,
    lon: -0.145,
  },
  {
    id: 'beverly-hills',
    name: 'PAGANI',
    italicSuffix: 'of BEVERLY HILLS',
    role: 'Official Dealer for Southern California',
    location: 'BEVERLY HILLS, CALIFORNIA (USA)',
    address: '9022 Wilshire Blvd, Beverly Hills, CA 90211',
    tel: '+1 310 929 5000',
    email: 'info@paganibeverlyhills.com',
    lat: 34.067,
    lon: -118.389,
  },
  {
    id: 'miami',
    name: 'PAGANI',
    italicSuffix: 'of MIAMI',
    role: 'Official Dealer for South Florida',
    location: 'NORTH MIAMI BEACH, FLORIDA (USA)',
    address: '14800 Biscayne Blvd, North Miami Beach, FL 33181',
    tel: '+1 305 947 1000',
    email: 'info@paganimiami.com',
    lat: 25.913,
    lon: -80.155,
  },
  {
    id: 'tokyo',
    name: 'PAGANI',
    italicSuffix: 'of TOKYO',
    role: 'Official Dealer for Japan',
    location: 'MINATO-KU, TOKYO (JAPAN)',
    address: '3-16-36 Higashi-Azabu, Minato-ku, Tokyo',
    tel: '+81 3 5545 5520',
    email: 'info@pagani-tokyo.jp',
    lat: 35.656,
    lon: 139.744,
  },
  {
    id: 'kuala-lumpur',
    name: 'PAGANI',
    italicSuffix: 'of KUALA LUMPUR',
    role: 'Official Dealer for Malaysia & Singapore',
    location: 'KUALA LUMPUR, MALAYSIA',
    address: 'Jalan Sultan Ismail, 50250 Kuala Lumpur',
    tel: '+60 3 2145 8800',
    email: 'info@pagani-my.com',
    lat: 3.149,
    lon: 101.711,
  },
  {
    id: 'sydney',
    name: 'PAGANI',
    italicSuffix: 'of SYDNEY',
    role: 'Official Dealer for Australia & New Zealand',
    location: 'SYDNEY, AUSTRALIA',
    address: '75 O’Riordan Street, Alexandria NSW 2015',
    tel: '+61 2 9317 5500',
    email: 'info@pagani-anz.com',
    lat: -33.908,
    lon: 151.196,
  },
]

// Equirectangular projection onto a 1000x560 world map canvas
const MAP_W = 1000
const MAP_H = 560

function project(lat: number, lon: number) {
  const x = ((lon + 180) / 360) * MAP_W
  const y = ((82 - lat) / 150) * MAP_H
  return { x, y }
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const toRad = (d: number) => (d * Math.PI) / 180
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function DealerLocator() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1.2)
  const [pan, setPan] = useState({ x: -60, y: -15 })
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [geoStatus, setGeoStatus] = useState<string | null>(null)

  const dragRef = useRef<{ active: boolean; startX: number; startY: number; panX: number; panY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    panX: 0,
    panY: 0,
  })
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Record<string, HTMLLIElement | null>>({})

  const filteredDealers = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return dealers
    return dealers.filter((d) =>
      [d.name, d.italicSuffix ?? '', d.role, d.location, d.address].some((field) =>
        field.toLowerCase().includes(q),
      ),
    )
  }, [query])

  const focusDealer = (dealer: Dealer, scrollSidebar = false) => {
    setSelectedId(dealer.id)
    const { x, y } = project(dealer.lat, dealer.lon)
    const targetZoom = Math.max(zoom, 2.3)
    setZoom(targetZoom)
    // Center map viewport around projected point
    setPan({
      x: MAP_W / 2 - x * targetZoom,
      y: MAP_H / 2 - y * targetZoom,
    })
    if (scrollSidebar) {
      cardRefs.current[dealer.id]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  const handleZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.min(4.2, Math.max(1, Number((prev + delta).toFixed(2))))
      return next
    })
  }

  const handleResetView = () => {
    setSelectedId(null)
    setZoom(1.2)
    setPan({ x: -60, y: -15 })
  }

  const handleFindPosition = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoStatus('Geolocation unavailable in this browser.')
      return
    }
    setGeoStatus('Locating...')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords
        let nearest = dealers[0]
        let minDist = Infinity
        for (const d of dealers) {
          const dist = haversineKm(latitude, longitude, d.lat, d.lon)
          if (dist < minDist) {
            minDist = dist
            nearest = d
          }
        }
        setGeoStatus(`Nearest: ${nearest.location}`)
        focusDealer(nearest, true)
      },
      () => {
        setGeoStatus('Location permission denied.')
      },
      { timeout: 6000 },
    )
  }

  const toggleFullscreen = async () => {
    const el = mapContainerRef.current
    if (!el) return
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen()
        setIsFullscreen(true)
      } else {
        await document.exitFullscreen()
        setIsFullscreen(false)
      }
    } catch {
      setIsFullscreen((v) => !v)
    }
  }

  return (
    <section
      id="dealer-locator"
      className="relative flex h-svh min-h-[640px] w-full snap-start flex-col overflow-hidden bg-[#1A1A1A] lg:flex-row"
      aria-label="Pagani Dealer Locator"
    >
      {/* Left (~72%): Monochrome interactive pan/zoom map */}
      <div
        ref={mapContainerRef}
        className={`relative h-[52vh] w-full select-none overflow-hidden bg-[#E5E5E5] lg:h-full lg:w-[72%] ${
          isFullscreen ? 'fixed inset-0 z-50 !h-screen !w-screen' : ''
        }`}
      >
        <div
          className="h-full w-full cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest('button')) return
            dragRef.current = {
              active: true,
              startX: e.clientX,
              startY: e.clientY,
              panX: pan.x,
              panY: pan.y,
            }
          }}
          onPointerMove={(e) => {
            if (!dragRef.current.active) return
            setPan({
              x: dragRef.current.panX + (e.clientX - dragRef.current.startX),
              y: dragRef.current.panY + (e.clientY - dragRef.current.startY),
            })
          }}
          onPointerUp={() => {
            dragRef.current.active = false
          }}
          onPointerLeave={() => {
            dragRef.current.active = false
          }}
          onWheel={(e) => {
            e.preventDefault()
            handleZoom(e.deltaY < 0 ? 0.25 : -0.25)
          }}
        >
          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            className="h-full w-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <g
              transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}
              style={{ transition: dragRef.current.active ? 'none' : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              {/* Ocean background */}
              <rect x="-400" y="-300" width="1800" height="1200" fill="#E3E3E3" />

              {/* Subtle Equator & Tropics dashed lines */}
              <line x1="0" y1={project(0, 0).y} x2={MAP_W} y2={project(0, 0).y} stroke="#C8C8C8" strokeWidth="0.7" strokeDasharray="3 3" />
              <line x1="0" y1={project(23.5, 0).y} x2={MAP_W} y2={project(23.5, 0).y} stroke="#D4D4D4" strokeWidth="0.5" strokeDasharray="2 3" />

              {/* Simplified monochrome continents */}
              <g fill="#FAFAFA" stroke="#CCCCCC" strokeWidth="0.8">
                {/* North America */}
                <path d="M55 68 L225 48 L295 85 L278 135 L252 156 L265 182 L222 225 L196 238 L175 268 L142 248 L112 205 L88 158 L48 118 Z" />
                {/* Greenland */}
                <path d="M312 22 L385 18 L398 58 L345 78 L315 55 Z" />
                {/* South America */}
                <path d="M215 278 L278 286 L325 335 L312 405 L268 468 L242 505 L228 455 L208 365 Z" />
                {/* Europe */}
                <path d="M445 88 L525 68 L568 88 L572 135 L542 162 L492 166 L455 152 L442 122 Z" />
                {/* UK & Ireland */}
                <path d="M432 104 L446 98 L448 124 L434 126 Z" />
                {/* Africa */}
                <path d="M445 178 L535 175 L588 212 L608 265 L582 342 L538 398 L502 385 L478 318 L438 258 L432 212 Z" />
                {/* Madagascar */}
                <path d="M598 338 L614 332 L612 374 L594 378 Z" />
                {/* Asia */}
                <path d="M565 65 L785 52 L895 82 L912 135 L862 185 L818 228 L765 256 L722 238 L688 268 L652 248 L605 225 L575 182 L568 128 Z" />
                {/* Japan */}
                <path d="M874 138 L892 126 L898 156 L876 168 Z" />
                {/* Indonesia / Maritime SE Asia */}
                <path d="M745 278 L815 282 L825 298 L752 296 Z" />
                {/* Australia */}
                <path d="M792 342 L886 334 L916 378 L885 426 L822 418 L785 382 Z" />
                {/* New Zealand */}
                <path d="M936 416 L952 408 L956 436 L938 442 Z" />
                {/* Antarctica */}
                <path d="M0 492 L240 486 L510 495 L790 488 L1000 494 L1000 560 L0 560 Z" />
              </g>

              {/* Subtle cartographic labels */}
              <g fill="#737373" fontSize="8" fontFamily="sans-serif" letterSpacing="0.5" className="pointer-events-none select-none">
                <text x="145" y="138">Canada</text>
                <text x="160" y="182">United States</text>
                <text x="248" y="368">Brazil</text>
                <text x="515" y="255">Africa</text>
                <text x="645" y="110">Russia</text>
                <text x="748" y="175">China</text>
                <text x="690" y="218">India</text>
                <text x="835" y="382">Australia</text>
                <text x="485" y="532" fontStyle="italic" letterSpacing="2">ANTARCTICA</text>
              </g>

              {/* Custom black teardrop "P" pins */}
              {filteredDealers.map((dealer) => {
                const { x, y } = project(dealer.lat, dealer.lon)
                const isSelected = selectedId === dealer.id
                const pinScale = (isSelected ? 1.28 : 1) / Math.pow(zoom, 0.45)

                return (
                  <g
                    key={dealer.id}
                    transform={`translate(${x}, ${y}) scale(${pinScale})`}
                    onClick={(e) => {
                      e.stopPropagation()
                      focusDealer(dealer, true)
                    }}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${dealer.name} ${dealer.italicSuffix ?? ''} — ${dealer.location}`}
                  >
                    {isSelected && (
                      <circle cx="0" cy="-16" r="18" fill="rgba(0,0,0,0.16)" stroke="#111111" strokeWidth="1.2" />
                    )}
                    {/* Teardrop pin */}
                    <path
                      d="M0 0 C-7 -10 -12 -16 -12 -22 A12 12 0 1 1 12 -22 C12 -16 7 -10 0 0 Z"
                      fill="#141414"
                      stroke="#ffffff"
                      strokeWidth="1.2"
                      style={{ filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.35))' }}
                    />
                    {/* Stylized Pagani "P" glyph inside pin */}
                    <path
                      d="M-5 -25 H2 C4.5 -25 5.5 -23.8 5.5 -22 C5.5 -20.2 4.5 -19 2 -19 H-3 V-16 H-5 Z M-3 -23.3 V-20.7 H1.5 C2.8 -20.7 3.4 -21.2 3.4 -22 C3.4 -22.8 2.8 -23.3 1.5 -23.3 Z"
                      fill="#ffffff"
                    />
                  </g>
                )
              })}
            </g>
          </svg>
        </div>

        {/* Top-right fullscreen toggle */}
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen map' : 'Fullscreen map'}
          className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center bg-white text-neutral-700 shadow-md transition-colors hover:bg-neutral-100 hover:text-black"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M2 5.5V2h3.5M10.5 2H14v3.5M14 10.5V14h-3.5M5.5 14H2v-3.5" />
          </svg>
        </button>

        {/* Bottom-right map controls: recenter + zoom (+/-) */}
        <div className="absolute bottom-5 right-4 z-10 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset map view"
            className="flex size-9 items-center justify-center rounded-full bg-white text-neutral-700 shadow-md transition-colors hover:bg-neutral-100 hover:text-black"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M8 2v2M8 12v2M2 8h2M12 8h2" />
              <circle cx="8" cy="8" r="2" />
            </svg>
          </button>

          <div className="flex flex-col overflow-hidden bg-white shadow-md">
            <button
              type="button"
              onClick={() => handleZoom(0.4)}
              aria-label="Zoom in"
              className="flex size-9 items-center justify-center border-b border-neutral-200 text-lg font-light text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-black"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => handleZoom(-0.4)}
              aria-label="Zoom out"
              className="flex size-9 items-center justify-center text-lg font-light text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-black"
            >
              −
            </button>
          </div>
        </div>
      </div>

      {/* Right (~28%): #1A1A1A scrollable dealer sidebar */}
      <aside className="flex h-[48vh] w-full flex-col bg-[#1A1A1A] text-white lg:h-full lg:w-[28%] lg:min-w-[340px]">
        <div className="shrink-0 border-b border-white/10 px-6 pb-4 pt-6">
          <label
            htmlFor="dealer-search-input"
            className="block text-[11px] font-medium uppercase tracking-[0.14em] text-white"
          >
            Country, City:
          </label>

          <div className="relative mt-3 flex items-center bg-white">
            <input
              id="dealer-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Insert Address"
              className="w-full bg-transparent py-3 pl-4 pr-10 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
            />
            <svg
              width="15"
              height="15"
              viewBox="0 0 20 20"
              fill="none"
              stroke="#737373"
              strokeWidth="1.6"
              className="pointer-events-none absolute right-3.5"
              aria-hidden="true"
            >
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4.5 4.5" />
            </svg>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleFindPosition}
              className="flex items-center gap-2 text-[11px] italic text-neutral-400 transition-colors hover:text-white"
            >
              <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M14.5 1.5 1.5 7.2l5.2 1.9 1.9 5.2 5.9-12.8Z" />
              </svg>
              <span>Find my current position</span>
            </button>
            {geoStatus && <span className="text-[10px] text-neutral-400">{geoStatus}</span>}
          </div>
        </div>

        <ul className="min-h-0 flex-1 overflow-y-auto divide-y divide-white/10">
          {filteredDealers.length === 0 ? (
            <li className="px-6 py-10 text-xs tracking-[0.08em] text-neutral-400">
              No dealers found matching &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filteredDealers.map((dealer) => {
              const isSelected = selectedId === dealer.id
              return (
                <li
                  key={dealer.id}
                  ref={(el) => {
                    cardRefs.current[dealer.id] = el
                  }}
                >
                  <button
                    type="button"
                    onClick={() => focusDealer(dealer, false)}
                    className={`block w-full px-6 py-5 text-left transition-colors hover:bg-white/[0.04] ${
                      isSelected ? 'bg-white/[0.08]' : ''
                    }`}
                  >
                    <h3 className="text-sm font-normal tracking-[0.04em] text-white">
                      <span className="uppercase">{dealer.name}</span>
                      {dealer.italicSuffix && (
                        <span className="ml-1.5 font-normal italic">{dealer.italicSuffix}</span>
                      )}
                    </h3>
                    <p className="mt-0.5 text-[11px] italic text-neutral-300">{dealer.role}</p>

                    <p className="mt-4 text-[11px] font-medium tracking-[0.04em] text-white">
                      {dealer.location}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-[1.55] text-neutral-300">{dealer.address}</p>
                    <p className="text-[11px] leading-[1.55] text-neutral-300">tel: {dealer.tel}</p>
                    {dealer.email && (
                      <p className="text-[11px] leading-[1.55] text-neutral-300">email: {dealer.email}</p>
                    )}
                    {dealer.site && (
                      <p className="text-[11px] leading-[1.55] text-neutral-300">Site: {dealer.site}</p>
                    )}
                  </button>
                </li>
              )
            })
          )}
        </ul>
      </aside>
    </section>
  )
}
