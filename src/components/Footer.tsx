import { COMPANY_INFO, NAV_ITEMS, type PageId } from '../data/companyData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenPrivacy: () => void;
}

export function Footer({ onNavigate, onOpenPrivacy }: FooterProps) {
  return (
    <footer className="bg-[#114A43] text-[#D8E5E2] border-t border-white/15">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/15">
          {/* Official Logo & Legal Entity */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="text-left cursor-pointer"
              aria-label="Voltar ao início da MAPA TERRA"
            >
              <BrandLogo size="footer" />
            </button>
            <p className="mt-5 text-xs leading-[1.7] text-[#B9CFCB]">
              {COMPANY_INFO.legalName}
              <br />
              CNPJ: <span className="font-mono tabular-nums">{COMPANY_INFO.cnpj}</span>
              <br />
              Em atividade desde{' '}
              <span className="font-mono tabular-nums">{COMPANY_INFO.activeSince}</span>
            </p>
          </div>

          {/* Address & Contact */}
          <div className="md:col-span-4 text-sm leading-[1.75]">
            <p className="text-xs font-mono uppercase tracking-wider text-[#B9CFCB] mb-3.5">
              Escritório e Contato
            </p>
            <p className="text-white">
              {COMPANY_INFO.addressLine1}
              <br />
              {COMPANY_INFO.addressNeighborhood} — Palotina/PR
            </p>
            <p className="mt-3.5">
              Telefone:{' '}
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-mono tabular-nums text-white hover:underline underline-offset-4"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </p>
            <p>
              E-mail:{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-white hover:underline underline-offset-4 break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[#B9CFCB] mb-3.5">
              Navegação
            </p>
            <nav aria-label="Links do rodapé" className="flex flex-col items-start space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => onNavigate(item.page)}
                  className="text-[#D8E5E2] hover:text-white transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="text-left text-[#D8E5E2] hover:text-white transition-colors cursor-pointer"
              >
                Política de Privacidade
              </button>
            </nav>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B9CFCB]">
          <p>© 2026 MAPA TERRA Topografia e Consultoria Ambiental. Todos os direitos reservados.</p>
          <p className="font-mono tabular-nums">CEP {COMPANY_INFO.addressCep} · Palotina - PR</p>
        </div>
      </div>
    </footer>
  );
}
