import { DIFFERENTIALS } from '../data/companyData';

export function DifferentialsSection() {
  return (
    <section id="sobre" className="bg-[#114A43] text-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono tracking-[0.08em] uppercase text-[#B9CFCB] mb-3.5">
              Compromisso Técnico
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Por que escolher a MAPA TERRA
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#D8E5E2]">
              Conduzimos cada atendimento com foco em clareza técnica, responsabilidade profissional e adequação à realidade de cada demanda.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-white/15">
            {DIFFERENTIALS.map((item, idx) => (
              <div
                key={item.number}
                className={`py-8 sm:py-10 border-b border-white/15 ${
                  idx % 2 === 0 ? 'sm:pr-9' : 'sm:pl-9 sm:border-l sm:border-white/15'
                }`}
              >
                <span className="block font-mono text-xs tabular-nums text-[#B9CFCB] mb-3">
                  {item.number}
                </span>
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-[1.7] text-[#D8E5E2]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
