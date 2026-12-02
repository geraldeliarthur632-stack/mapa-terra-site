import { ArrowRight, Check } from 'lucide-react';
import { PROCESS_STEPS, TARGET_AUDIENCES } from '../data/companyData';

interface ProcessAndAudienceSectionProps {
  onOpenSchedule?: () => void;
}

export function ProcessAndAudienceSection({ onOpenSchedule }: ProcessAndAudienceSectionProps) {
  return (
    <section id="atuacao" className="bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E2E8E5]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        {/* Part 1: Como funciona */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-[0.08em] uppercase text-[#186057] mb-3.5">
              Fluxo de Atendimento
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2220] text-balance">
              Como funciona o atendimento
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#4B5753]">
              Um processo estruturado em etapas objetivas, do primeiro contato à entrega técnica prevista para o serviço contratado.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#DCE3DF]">
            {PROCESS_STEPS.map((item) => (
              <li
                key={item.step}
                className="border-r border-b border-[#DCE3DF] bg-white p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block font-mono text-sm font-medium tabular-nums text-[#186057] mb-4">
                    {item.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#1A2220]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#4B5753]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Part 2: Para quem é */}
        <div className="mt-20 pt-20 border-t border-[#E2E8E5]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono tracking-[0.08em] uppercase text-[#186057] mb-3.5">
                Público Atendido
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1A2220] text-balance">
                Para quem os serviços são indicados
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[#4B5753]">
                Nossos serviços atendem diferentes perfis e demandas que requerem levantamento, representação territorial ou suporte técnico no meio rural e urbano.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onOpenSchedule}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#114A43] hover:text-[#186057] transition-colors cursor-pointer"
                >
                  <span>Conversar sobre sua demanda</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 bg-[#F7F9F8] border border-[#DCE3DF] rounded-[4px] p-7 sm:p-9">
                {TARGET_AUDIENCES.map((audience) => (
                  <li key={audience} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[#114A43] text-white"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </span>
                    <span className="text-sm sm:text-base font-medium leading-[1.55] text-[#1A2220]">
                      {audience}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
