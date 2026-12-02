import { useEffect } from 'react';
import { X } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white border border-[#DCE2DD] rounded-[4px] p-6 sm:p-8 text-[#1D2421]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4EAE5]">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#215A41]">
              Documento Institucional
            </p>
            <h2 id="privacy-modal-title" className="mt-1 font-display text-2xl font-bold text-[#1D2421]">
              Política de Privacidade
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar política de privacidade"
            className="h-10 w-10 inline-flex items-center justify-center rounded-[4px] border border-[#DCE2DD] text-[#1D2421] hover:bg-[#EEF1EE] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-[1.65] text-[#3A4540]">
          <p>
            A <strong>{COMPANY_INFO.fullName}</strong> ({COMPANY_INFO.legalName}, inscrita no CNPJ sob o nº{' '}
            <span className="font-mono tabular-nums">{COMPANY_INFO.cnpj}</span>), sediada em{' '}
            {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressNeighborhood}, {COMPANY_INFO.addressCityState}, respeita a privacidade dos visitantes deste site e trata as informações fornecidas em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).
          </p>

          <div>
            <h3 className="font-display text-base font-semibold text-[#1D2421]">
              1. Coleta e finalidade dos dados
            </h3>
            <p className="mt-1">
              Os dados informados voluntariamente no formulário de contato (nome, telefone, e-mail, tipo de serviço e mensagem) são utilizados exclusivamente para responder às solicitações de atendimento, análise de demanda e elaboração de orçamento.
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#1D2421]">
              2. Compartilhamento e armazenamento
            </h3>
            <p className="mt-1">
              As informações fornecidas não são comercializadas nem cedidas a terceiros para fins publicitários. O envio direto por WhatsApp ou e-mail utiliza os canais oficiais informados neste site.
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#1D2421]">
              3. Direitos do titular e contato
            </h3>
            <p className="mt-1">
              Para solicitar esclarecimentos, atualização ou exclusão de informações enviadas em atendimento, entre em contato pelo e-mail{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-medium text-[#114A43] underline underline-offset-4"
              >
                {COMPANY_INFO.email}
              </a>{' '}
              ou pelo telefone{' '}
              <span className="font-mono tabular-nums">{COMPANY_INFO.phoneDisplay}</span>.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#E4EAE5] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-5 text-sm font-semibold text-white bg-[#114A43] hover:bg-[#1E4B38] rounded-[4px] transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
