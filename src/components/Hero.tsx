import { ArrowRight, Calendar, ChevronDown, Phone } from 'lucide-react';
import { ASSETS, COMPANY_INFO, getWhatsAppUrl } from '../data/companyData';
import { SurveyImage } from './SurveyImage';

interface HeroProps {
  onOpenSchedule: () => void;
  onOpenServices: () => void;
}

export function Hero({ onOpenSchedule, onOpenServices }: HeroProps) {
  return (
    <section id="hero-section" className="relative overflow-hidden bg-[#0C3530] text-white">
      {/* Background landscape photography with measured contrast scrim */}
      <div className="absolute inset-0">
        <SurveyImage
          src={ASSETS.heroParana}
          alt="Receptor GNSS instalado em tripé durante levantamento topográfico em propriedade rural"
          eager
          className="h-full w-full object-cover object-[center_30%]"
          fallbackLabel="Levantamento topográfico em área rural no Paraná"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A2B27]/94 via-[#0C3530]/82 to-[#0C3530]/48"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A2B27]/85 via-transparent to-[#0A2B27]/35"
        />
      </div>

      {/* Subtle architectural contour coordinate linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        className="pointer-events-none absolute -right-24 bottom-0 h-[440px] w-[440px] opacity-[0.09] text-white hidden lg:block"
      >
        <path d="M50 520C140 430 210 470 310 360C410 250 470 290 570 160" stroke="currentColor" strokeWidth="1.2" />
        <path d="M90 560C180 470 250 510 350 400C450 290 510 330 590 210" stroke="currentColor" strokeWidth="1" />
        <path d="M10 470C110 380 180 420 280 310C380 200 440 240 540 110" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12 pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-mono tracking-[0.06em] uppercase text-[#B9CFCB] mb-5">
            {COMPANY_INFO.fullName} · {COMPANY_INFO.addressCityState}
          </p>

          <h1 className="font-display text-[clamp(2.2rem,4.3vw,3.75rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white text-balance">
            Topografia e Consultoria Ambiental com precisão e profissionalismo
          </h1>

          <p className="mt-7 max-w-2xl text-base sm:text-lg leading-[1.7] text-[#E6EFED]">
            Serviços técnicos em topografia, projetos planialtimétricos, acompanhamento topográficos de obras civis, volumetria, demarcações e consultoria ambiental para propriedades e projetos.
          </p>

          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-[1.65] text-[#C8DCD8]">
            Da medição em campo à entrega dos documentos técnicos, apoiamos proprietários, produtores e empresas com clareza em cada etapa. Role para baixo para conhecer os serviços que realizamos, opções de agendamento e guias práticos.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={onOpenSchedule}
              className="inline-flex items-center justify-center gap-2.5 h-12 px-7 text-sm sm:text-base font-semibold text-[#114A43] bg-white hover:bg-[#EEF2F0] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Solicitar orçamento</span>
            </button>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 h-12 px-7 text-sm sm:text-base font-medium text-white border border-white/45 bg-[#0C3530]/55 hover:bg-[#114A43] hover:border-white/75 rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Falar pelo WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onOpenServices}
              className="inline-flex items-center justify-center gap-2 h-12 px-4 text-sm font-medium text-[#E6EFED] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Abrir página de serviços</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Guidance Banner */}
      <div className="relative border-t border-white/20 bg-[#0A2B27]/95 backdrop-blur-[2px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12 py-4">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-xs sm:text-sm">
            <button
              type="button"
              onClick={() => {
                const heroEl = document.getElementById('hero-section');
                const next = heroEl?.nextElementSibling as HTMLElement | null;
                next?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-[4px] bg-white text-[#114A43] font-semibold shadow-sm hover:bg-[#EEF2F0] transition-colors cursor-pointer text-left"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px] bg-[#114A43] text-white">
                <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
              </span>
              <span>Role para baixo para ver os serviços realizados e opções de atendimento</span>
            </button>
            <span className="font-mono tabular-nums text-[#DCEAE7]">
              Telefone / WhatsApp: {COMPANY_INFO.phoneDisplay}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
