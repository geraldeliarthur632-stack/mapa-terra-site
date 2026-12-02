import { useState } from 'react';
import { ExternalLink, MapPin, Minus, Plus, RotateCcw } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SurveyImage } from './SurveyImage';

type MapLayer = 'cadastral' | 'topografica' | 'google';

export function LocationSection() {
  const [layer, setLayer] = useState<MapLayer>('cadastral');
  const [zoom, setZoom] = useState<number>(1);

  const handleZoomIn = () => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))));
  const handleReset = () => setZoom(1);

  return (
    <section className="bg-[#F7F9F8] py-20 sm:py-24 lg:py-28 border-b border-[#E2E8E5]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono tracking-[0.08em] uppercase text-[#186057] mb-3.5">
            Localização e Escritório
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2220] text-balance">
            Atendimento em Palotina e região
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#3A4542]">
            Com escritório localizado no Centro de Palotina, no Paraná, a MAPA TERRA está posicionada para atender demandas técnicas de topografia, projetos planialtimétricos, acompanhamento topográficos de obras civis e consultoria ambiental.
          </p>
        </div>

        {/* Real Office Facade Photo + Address Card */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Real storefront photo uploaded by the company */}
            <div className="bg-white border border-[#DCE3DF] rounded-[4px] overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF2F0]">
                <SurveyImage
                  src="/assets/aistudio/fachada_b7ba4442.jpg"
                  alt="Fachada do escritório da MAPA TERRA Topografia e Consultoria Ambiental na Rua Duque de Caxias, 843, Centro de Palotina - PR"
                  className="h-full w-full object-cover"
                  fallbackLabel="Fachada MAPA TERRA — Rua Duque de Caxias, 843"
                />
              </div>
              <div className="px-5 py-3.5 border-t border-[#EEF2F0]">
                <p className="text-xs font-medium text-[#4B5753]">
                  Fachada do escritório — {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressNeighborhood}
                </p>
              </div>
            </div>

            {/* Address details and Google Maps button */}
            <div className="bg-white border border-[#DCE3DF] rounded-[4px] p-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#114A43] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#535E59]">
                    Endereço do Escritório
                  </p>
                  <address className="not-italic mt-2 text-sm sm:text-base leading-[1.65] text-[#1A2220] font-medium">
                    {COMPANY_INFO.addressLine1}
                    <br />
                    {COMPANY_INFO.addressNeighborhood} — Palotina/PR
                    <br />
                    <span className="font-mono tabular-nums text-sm text-[#4B5753]">
                      CEP {COMPANY_INFO.addressCep}
                    </span>
                  </address>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EEF2F0]">
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-6 text-sm font-semibold text-white bg-[#114A43] hover:bg-[#186057] rounded-[4px] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Ver localização no Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Interactive Map with Planta Urbana, Malha Cartográfica & Google Maps view */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 min-h-[420px] flex flex-col bg-white border border-[#DCE3DF] rounded-[4px] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#DCE3DF] bg-[#EEF2F0]">
                <div className="flex flex-wrap items-center gap-1 p-0.5 bg-white border border-[#DCE3DF] rounded-[4px]">
                  <button
                    type="button"
                    onClick={() => setLayer('cadastral')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap cursor-pointer ${
                      layer === 'cadastral'
                        ? 'bg-[#114A43] text-white'
                        : 'text-[#3A4542] hover:text-[#1A2220]'
                    }`}
                  >
                    Planta Urbana
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayer('topografica')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap cursor-pointer ${
                      layer === 'topografica'
                        ? 'bg-[#114A43] text-white'
                        : 'text-[#3A4542] hover:text-[#1A2220]'
                    }`}
                  >
                    Malha Cartográfica
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayer('google')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap cursor-pointer ${
                      layer === 'google'
                        ? 'bg-[#114A43] text-white'
                        : 'text-[#3A4542] hover:text-[#1A2220]'
                    }`}
                  >
                    Mapa Interativo
                  </button>
                </div>

                {layer !== 'google' && (
                  <div className="flex items-center gap-1.5" role="group" aria-label="Controles de escala do mapa">
                    <button
                      type="button"
                      onClick={handleZoomOut}
                      aria-label="Reduzir zoom do mapa"
                      className="h-8 w-8 inline-flex items-center justify-center bg-white border border-[#DCE3DF] rounded-[4px] text-[#1A2220] hover:bg-[#F7F9F8] transition-colors cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleZoomIn}
                      aria-label="Ampliar zoom do mapa"
                      className="h-8 w-8 inline-flex items-center justify-center bg-white border border-[#DCE3DF] rounded-[4px] text-[#1A2220] hover:bg-[#F7F9F8] transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label="Restaurar visualização padrão"
                      className="h-8 w-8 inline-flex items-center justify-center bg-white border border-[#DCE3DF] rounded-[4px] text-[#1A2220] hover:bg-[#F7F9F8] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {layer === 'google' ? (
                <div className="relative flex-1 min-h-[360px] bg-[#EEF2F0]">
                  <iframe
                    title="Mapa de localização da MAPA TERRA em Palotina - PR"
                    src={COMPANY_INFO.mapsEmbedUrl}
                    className="h-full w-full min-h-[360px] border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="relative flex-1 min-h-[360px] overflow-hidden bg-[#F4F7F6]">
                  <svg
                    viewBox="0 0 720 420"
                    className="h-full w-full transition-transform duration-200 ease-out"
                    style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                    role="img"
                    aria-label="Mapa esquemático do Centro de Palotina indicando a localização da MAPA TERRA na Rua Duque de Caxias, 843"
                  >
                    <rect width="720" height="420" fill={layer === 'topografica' ? '#EDF3F1' : '#F4F7F6'} />

                    <g stroke={layer === 'topografica' ? '#C4D7D2' : '#E0E8E5'} strokeWidth="0.8">
                      <line x1="90" y1="0" x2="90" y2="420" />
                      <line x1="210" y1="0" x2="210" y2="420" />
                      <line x1="330" y1="0" x2="330" y2="420" />
                      <line x1="450" y1="0" x2="450" y2="420" />
                      <line x1="570" y1="0" x2="570" y2="420" />
                      <line x1="0" y1="70" x2="720" y2="70" />
                      <line x1="0" y1="150" x2="720" y2="150" />
                      <line x1="0" y1="230" x2="720" y2="230" />
                      <line x1="0" y1="310" x2="720" y2="310" />
                      <line x1="0" y1="390" x2="720" y2="390" />
                    </g>

                    {layer === 'topografica' && (
                      <g fill="none" stroke="#80ACA2" strokeWidth="1" opacity="0.75">
                        <path d="M-20 350C120 290 220 320 360 250C500 180 610 210 740 130" />
                        <path d="M-20 300C130 245 230 270 370 200C510 130 620 160 740 85" />
                        <path d="M-20 250C140 195 240 220 380 150C520 80 625 110 740 40" />
                        <path d="M-20 395C110 340 210 365 355 295C495 225 605 255 740 175" />
                      </g>
                    )}

                    <g fill={layer === 'cadastral' ? '#E6ECEA' : '#DDE9E5'} stroke="#CBD7D3" strokeWidth="1">
                      <rect x="115" y="88" width="90" height="58" rx="2" />
                      <rect x="235" y="88" width="90" height="58" rx="2" />
                      <rect x="355" y="88" width="90" height="58" rx="2" />
                      <rect x="475" y="88" width="90" height="58" rx="2" />

                      <rect x="115" y="168" width="90" height="58" rx="2" />
                      <rect x="235" y="168" width="90" height="58" rx="2" fill="#D1E3DD" stroke="#98BDB2" />
                      <rect x="355" y="168" width="90" height="58" rx="2" stroke="#114A43" strokeWidth="1.2" fill="#D9EAE5" />
                      <rect x="475" y="168" width="90" height="58" rx="2" />

                      <rect x="115" y="248" width="90" height="58" rx="2" />
                      <rect x="235" y="248" width="90" height="58" rx="2" />
                      <rect x="355" y="248" width="90" height="58" rx="2" />
                      <rect x="475" y="248" width="90" height="58" rx="2" />
                    </g>

                    <g stroke="#FFFFFF" strokeWidth="14" strokeLinecap="square">
                      <line x1="0" y1="157" x2="720" y2="157" />
                      <line x1="0" y1="237" x2="720" y2="237" />
                      <line x1="340" y1="0" x2="340" y2="420" />
                      <line x1="460" y1="0" x2="460" y2="420" />
                    </g>
                    <g stroke="#C2D0CC" strokeWidth="1.2">
                      <line x1="0" y1="150" x2="720" y2="150" />
                      <line x1="0" y1="164" x2="720" y2="164" />
                      <line x1="0" y1="230" x2="720" y2="230" />
                      <line x1="0" y1="244" x2="720" y2="244" />
                      <line x1="333" y1="0" x2="333" y2="420" />
                      <line x1="347" y1="0" x2="347" y2="420" />
                    </g>

                    <text
                      x="150"
                      y="160"
                      fill="#3A4542"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      fontWeight="500"
                    >
                      RUA DUQUE DE CAXIAS
                    </text>
                    <text
                      x="485"
                      y="240"
                      fill="#4B5753"
                      fontSize="9.5"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      CENTRO · PALOTINA - PR
                    </text>

                    <g transform="translate(382, 168)">
                      <circle cx="0" cy="0" r="18" fill="#114A43" opacity="0.14" />
                      <circle cx="0" cy="0" r="7" fill="#114A43" stroke="#FFFFFF" strokeWidth="2.5" />
                      <rect x="12" y="-17" width="170" height="34" rx="3" fill="#114A43" />
                      <text
                        x="22"
                        y="-3"
                        fill="#FFFFFF"
                        fontSize="10.5"
                        fontFamily="Manrope, sans-serif"
                        fontWeight="700"
                      >
                        MAPA TERRA
                      </text>
                      <text
                        x="22"
                        y="10"
                        fill="#C6DDD9"
                        fontSize="9"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        R. Duque de Caxias, 843
                      </text>
                    </g>

                    <g transform="translate(662, 54)" stroke="#114A43" strokeWidth="1.2">
                      <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#CBD7D3" />
                      <path d="M0 -11L3.5 2L0 -1L-3.5 2Z" fill="#114A43" stroke="none" />
                      <path d="M0 11L3.5 2L0 5L-3.5 2Z" fill="#9BB6B0" stroke="none" />
                      <text
                        x="-3.5"
                        y="-19"
                        fill="#114A43"
                        fontSize="9"
                        fontFamily="IBM Plex Mono, monospace"
                        fontWeight="600"
                        stroke="none"
                      >
                        N
                      </text>
                    </g>
                  </svg>

                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                    <span className="bg-white/95 border border-[#DCE3DF] rounded-[3px] px-2.5 py-1 text-[11px] font-mono tabular-nums text-[#3A4542]">
                      Palotina — PR · CEP 85950-000
                    </span>
                    <span className="bg-white/95 border border-[#DCE3DF] rounded-[3px] px-2.5 py-1 text-[11px] font-mono tabular-nums text-[#3A4542]">
                      Escala {Math.round(zoom * 100)}%
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
