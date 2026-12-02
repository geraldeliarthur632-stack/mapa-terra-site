import { ArrowRight, Calendar, Check } from 'lucide-react';
import { ASSETS, SERVICE_AREAS, type ServiceArea } from '../data/companyData';
import { SurveyImage } from './SurveyImage';

function ServiceIcon({ id }: { id: ServiceArea['id'] }) {
  switch (id) {
    case 'topografia':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M3 21C7.5 17 10.5 19.5 14.5 14C18.5 8.5 21 11.5 25 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M3 24.5C8 21.5 11.5 23 15.5 18.5C19.5 14 21.5 16 25 12"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="14.5" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14.5 4V7.5M14.5 20.5V24" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'plano-altimetrico':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4" y="4.5" width="20" height="19" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 17.5C8.5 14 12.5 16 16 12C19.5 8 21.5 10.5 24 8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M8.5 4.5V23.5M4 10H24" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
        </svg>
      );
    case 'consultoria':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M5 22.5C5 13 10.5 6.5 22.5 5.5C22.5 16.5 16.5 22.5 5 22.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M5 22.5C9.5 17.5 14 14 19 10.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M3.5 24.5H24.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'georreferenciamento':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M6 9L19 5L23 15L11 23L6 9Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="6" cy="9" r="2" fill="currentColor" />
          <circle cx="19" cy="5" r="2" fill="currentColor" />
          <circle cx="23" cy="15" r="2" fill="currentColor" />
          <circle cx="11" cy="23" r="2" fill="currentColor" />
          <path d="M12.5 12.5L16.5 16.5M16.5 12.5L12.5 16.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'car':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4" y="4.5" width="20" height="19" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M8.5 18.5C8.5 13 12 9 19.5 8.5C19.5 15 15.5 18.5 8.5 18.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M8.5 18.5C11.5 15.5 14 13.5 17 11.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'demarcacao':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M7 7V22M21 6V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7 14.5H21" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2.5" strokeLinecap="round" />
          <path d="M4.5 22H9.5M18.5 21H23.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="7" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="21" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'projetos':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M4.5 22.5L23.5 5.5V22.5H4.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 22.5V16.5H18" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18.5 22.5V20M15 22.5V20.5M9 22.5V20.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'obras':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M5 23.5H23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7.5 23.5V10.5L14 6L20.5 10.5V23.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M11.5 23.5V15.5H16.5V23.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M14 6V3.5M11 11.5H17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'volumetria':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M4.5 9.5L14 4.5L23.5 9.5V18.5L14 23.5L4.5 18.5V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4.5 9.5L14 14.5L23.5 9.5M14 14.5V23.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M7.5 15.5L11 17.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'loteamentos':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="20" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 13.5H24M11 5V13.5M17.5 5V13.5M14 13.5V23" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
}

interface ServicesSectionProps {
  onScheduleService: (serviceTitle: string) => void;
  onInspectService?: (serviceId: ServiceArea['id']) => void;
  focusedServiceId?: ServiceArea['id'];
  expanded?: boolean;
}

export function ServicesSection({
  onScheduleService,
  onInspectService,
  focusedServiceId,
  expanded = false,
}: ServicesSectionProps) {
  const activeService =
    SERVICE_AREAS.find((item) => item.id === focusedServiceId) || SERVICE_AREAS[0];

  return (
    <section id="servicos" className="bg-[#F7F9F8] py-20 sm:py-24 lg:py-28 border-b border-[#E2E8E5]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono tracking-[0.08em] uppercase text-[#186057] mb-3.5">
            Serviços Realizados · Áreas de Atuação
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2220] text-balance">
            O que a MAPA TERRA faz pelo seu projeto
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#4B5753]">
            Serviços técnicos em topografia, trabalho plano e altimétrico, consultoria ambiental, georreferenciamento, CAR, demarcação de divisas e loteamentos, projetos topográficos, acompanhamento de obras civis e volumetria, com faixas aproximadas de referência inicial.
          </p>
        </div>

        {/* Interactive Focus Panel when viewing dedicated Services page */}
        {expanded && (
          <div className="mt-12 bg-white border border-[#DCE3DF] rounded-[4px] overflow-hidden">
            <div className="flex flex-wrap gap-2 p-2.5 bg-[#EEF2F0] border-b border-[#DCE3DF]">
              {SERVICE_AREAS.map((area) => {
                const isSelected = area.id === activeService.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => onInspectService?.(area.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-[3px] transition-colors cursor-pointer text-left sm:whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#114A43] text-white'
                        : 'text-[#3A4542] hover:text-[#1A2220] hover:bg-white/75'
                    }`}
                  >
                    {area.number} — {area.title}
                  </button>
                );
              })}
            </div>

            <div className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3.5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[4px] bg-[#EEF2F0] text-[#114A43]">
                    <ServiceIcon id={activeService.id} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#1A2220]">
                      {activeService.number} — {activeService.title}
                    </h3>
                    <p className="mt-1 text-sm font-mono tabular-nums font-medium text-[#186057]">
                      Valor aproximado: {activeService.approxPrice}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-base leading-[1.75] text-[#3A4542]">
                  {activeService.detailedText}
                </p>

                <p className="mt-3 text-xs text-[#535E59]">
                  {activeService.priceNote}
                </p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onScheduleService(activeService.title)}
                    className="inline-flex items-center gap-2.5 h-11 px-6 text-sm font-semibold text-white bg-[#114A43] hover:bg-[#186057] rounded-[4px] transition-colors cursor-pointer"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>Agendar atendimento para {activeService.title}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F7F9F8] border border-[#DCE3DF] rounded-[4px] p-6 sm:p-7">
                <p className="text-xs font-mono uppercase tracking-wider text-[#186057] mb-3.5">
                  Escopo de apoio técnico
                </p>
                <ul className="space-y-3">
                  {activeService.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.55] text-[#1A2220]">
                      <Check className="h-4 w-4 text-[#114A43] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Services Grid with Approximate Reference Value */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
          {SERVICE_AREAS.map((area) => (
            <article
              key={area.id}
              className="group bg-white border border-[#DCE3DF] rounded-[4px] p-8 sm:p-10 flex flex-col justify-between transition-colors duration-150 hover:border-[#114A43]"
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#EEF2F0]">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[4px] bg-[#EEF2F0] text-[#114A43]">
                    <ServiceIcon id={area.id} />
                  </div>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#535E59]">
                    {area.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-[#1A2220]">
                  {area.number} — {area.title}
                </h3>

                <p className="mt-3 text-base leading-[1.7] text-[#3A4542]">
                  {area.description}
                </p>

                <p className="mt-2.5 text-sm text-[#535E59] leading-[1.6]">
                  {area.focusNote}
                </p>

                {/* Approximate Reference Pricing Block */}
                <div className="mt-6 pt-5 border-t border-[#EEF2F0]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#535E59]">
                      Valor aproximado de referência
                    </span>
                    <span className="font-mono text-base font-semibold tabular-nums text-[#114A43]">
                      {area.approxPrice}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-[1.5] text-[#535E59]">
                    {area.priceNote}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EEF2F0] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onScheduleService(area.title)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#114A43] hover:text-[#186057] transition-colors cursor-pointer"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Agendar / Solicitar orçamento</span>
                </button>

                {onInspectService && (
                  <button
                    type="button"
                    onClick={() => onInspectService(area.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A4542] hover:text-[#114A43] underline underline-offset-4 cursor-pointer"
                  >
                    <span>Ver detalhes</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs leading-[1.6] text-[#535E59]">
          Observação: os valores apresentados são estimativas iniciais apenas para referência. O orçamento definitivo é informado após análise das características da área, localização e documentação necessária.
        </p>

        {/* Supporting Editorial Visual Strip */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-7 items-stretch">
          <div className="md:col-span-5 flex flex-col">
            <div className="aspect-[4/3] overflow-hidden rounded-[4px] border border-[#DCE3DF] bg-white">
              <SurveyImage
                src={ASSETS.cartographyDesk}
                alt="Plantas topográficas com curvas de nível e instrumentos técnicos sobre mesa de engenharia"
                className="h-full w-full object-cover"
                fallbackLabel="Plantas topográficas e levantamentos planialtimétricos"
              />
            </div>
            <p className="mt-3.5 text-xs leading-[1.5] text-[#535E59]">
              Plantas topográficas, curvas de nível e detalhamento técnico para apoio a obras e projetos.
            </p>
          </div>

          <div className="md:col-span-7 flex flex-col">
            <div className="aspect-[4/3] md:aspect-auto md:h-full min-h-[260px] overflow-hidden rounded-[4px] border border-[#DCE3DF] bg-white">
              <SurveyImage
                src={ASSETS.ruralEnvironment}
                alt="Propriedade rural no Paraná com áreas produtivas conservacionistas e vegetação nativa preservada"
                className="h-full w-full object-cover"
                fallbackLabel="Consultoria ambiental e suporte ao setor agropecuário"
              />
            </div>
            <p className="mt-3.5 text-xs leading-[1.5] text-[#535E59]">
              Atendimento voltado ao planejamento territorial, meio ambiente e atividades agrícolas e pecuárias.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
