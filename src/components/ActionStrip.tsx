import { Calendar, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/companyData';

interface ActionStripProps {
  onOpenSchedule: () => void;
}

export function ActionStrip({ onOpenSchedule }: ActionStripProps) {
  return (
    <section
      aria-label="Canais diretos de agendamento e atendimento"
      className="bg-[#114A43] text-white py-16 sm:py-20 border-b border-white/15"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#B9CFCB] mb-2.5">
              Atendimento Direto
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
              Escolha como prefere falar com a MAPA TERRA
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#D8E5E2] leading-[1.65]">
              Agende um atendimento técnico, envie uma mensagem pelo WhatsApp ou ligue diretamente para o nosso escritório em Palotina.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenSchedule}
              className="inline-flex items-center justify-center gap-2.5 h-12 px-6 text-sm font-semibold text-[#114A43] bg-white hover:bg-[#EEF2F0] rounded-[4px] transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Agendar atendimento</span>
            </button>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 h-12 px-6 text-sm font-semibold text-white bg-[#186057] hover:bg-[#20786C] border border-white/25 rounded-[4px] transition-colors duration-150 whitespace-nowrap"
            >
              <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 h-12 px-6 text-sm font-semibold text-white bg-transparent hover:bg-white/10 border border-white/40 rounded-[4px] transition-colors duration-150 whitespace-nowrap font-mono tabular-nums"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
