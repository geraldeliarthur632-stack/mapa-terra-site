import { ASSETS, COMPANY_INFO } from '../data/companyData';
import { SurveyImage } from './SurveyImage';

export function AboutSection() {
  return (
    <section id="empresa" className="bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E2E8E5]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left column: Institutional text & factual registration table */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono tracking-[0.08em] uppercase text-[#186057] mb-3.5">
                Apresentação Institucional
              </p>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2220] text-balance">
                MAPA TERRA
              </h2>

              <div className="mt-6 space-y-5 text-base leading-[1.75] text-[#3A4542]">
                <p>
                  Atuando em Palotina e região, a MAPA TERRA Topografia e Consultoria Ambiental oferece serviços técnicos em topografia, projetos planialtimétricos, acompanhamento topográficos de obras civis, volumetria, demarcações e consultoria ambiental.
                </p>
                <p>
                  Nosso trabalho está voltado à obtenção, organização e representação de informações do território, contribuindo para projetos que necessitam de dados técnicos confiáveis e atendimento profissional.
                </p>
              </div>
            </div>

            {/* Clean factual company registry grid */}
            <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 border-t border-[#DCE3DF]">
              <div className="py-5 sm:pr-6 border-b border-[#DCE3DF]">
                <dt className="text-xs font-medium text-[#535E59]">Razão social</dt>
                <dd className="mt-1 text-sm font-semibold text-[#1A2220]">
                  {COMPANY_INFO.legalName}
                </dd>
              </div>

              <div className="py-5 sm:pl-6 border-b border-[#DCE3DF] sm:border-l">
                <dt className="text-xs font-medium text-[#535E59]">CNPJ</dt>
                <dd className="mt-1 text-sm font-mono font-medium tabular-nums text-[#1A2220]">
                  {COMPANY_INFO.cnpj}
                </dd>
              </div>

              <div className="py-5 sm:pr-6 border-b sm:border-b-0 border-[#DCE3DF]">
                <dt className="text-xs font-medium text-[#535E59]">Empresa ativa desde</dt>
                <dd className="mt-1 text-sm font-mono font-medium tabular-nums text-[#1A2220]">
                  {COMPANY_INFO.activeSince}
                </dd>
              </div>

              <div className="py-5 sm:pl-6 sm:border-l border-[#DCE3DF]">
                <dt className="text-xs font-medium text-[#535E59]">Localização</dt>
                <dd className="mt-1 text-sm font-semibold text-[#1A2220]">
                  {COMPANY_INFO.addressCityState}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Field surveying photography */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-full overflow-hidden rounded-[4px] border border-[#DCE3DF] bg-[#EEF2F0]">
              <SurveyImage
                src={ASSETS.fieldGnss}
                alt="Receptor GNSS em tripé durante levantamento topográfico de campo em propriedade rural"
                className="h-full w-full object-cover object-[center_30%]"
                fallbackLabel="Levantamento topográfico em campo"
              />
            </div>
            <p className="mt-3.5 text-xs leading-[1.5] text-[#535E59]">
              Levantamento de informações territoriais e apoio técnico para demandas rurais e urbanas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
