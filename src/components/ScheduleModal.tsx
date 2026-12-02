import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl, SERVICE_FORM_OPTIONS } from '../data/companyData';

interface ScheduleModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

interface ScheduleValues {
  name: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredPeriod: 'Manhã' | 'Tarde' | 'A combinar';
  notes: string;
}

interface ScheduleErrors {
  name?: string;
  phone?: string;
  service?: string;
}

function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ScheduleModal({
  isOpen,
  initialService,
  onClose,
}: ScheduleModalProps) {
  const [values, setValues] = useState<ScheduleValues>({
    name: '',
    phone: '',
    service: initialService || SERVICE_FORM_OPTIONS[0],
    preferredDate: '',
    preferredPeriod: 'A combinar',
    notes: '',
  });
  const [errors, setErrors] = useState<ScheduleErrors>({});
  const [confirmed, setConfirmed] = useState<ScheduleValues | null>(null);

  useEffect(() => {
    if (isOpen) {
      setValues((prev) => ({
        ...prev,
        service: initialService || prev.service || SERVICE_FORM_OPTIONS[0],
      }));
      setConfirmed(null);
      setErrors({});
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const nextValue = name === 'phone' ? formatBrazilianPhone(value) : value;
    setValues((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name as keyof ScheduleErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: ScheduleErrors = {};

    if (values.name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 11) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
    }
    if (!values.service) {
      nextErrors.service = 'Selecione o tipo de serviço.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setConfirmed(values);
  };

  const buildWhatsAppSummary = (data: ScheduleValues) => {
    return [
      'Olá, gostaria de agendar um atendimento / solicitar orçamento com a MAPA TERRA.',
      `Nome: ${data.name}`,
      `Telefone: ${data.phone}`,
      `Serviço de interesse: ${data.service}`,
      data.preferredDate ? `Data preferencial: ${data.preferredDate}` : null,
      `Período preferencial: ${data.preferredPeriod}`,
      data.notes.trim() ? `Observações: ${data.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildMailtoHref = (data: ScheduleValues) => {
    const subject = encodeURIComponent(`Agendamento / Orçamento — ${data.service}`);
    const body = encodeURIComponent(buildWhatsAppSummary(data));
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white border border-[#DCE2DD] rounded-[4px] p-6 sm:p-8 text-[#1D2421]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4EAE5]">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#215A41]">
              Atendimento MAPA TERRA
            </p>
            <h2
              id="schedule-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#1D2421]"
            >
              Agendar atendimento ou orçamento
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de agendamento"
            className="h-10 w-10 inline-flex items-center justify-center rounded-[4px] border border-[#DCE2DD] text-[#1D2421] hover:bg-[#EEF1EE] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {confirmed ? (
          <div className="mt-6 space-y-5" role="status" aria-live="polite">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-[#114A43] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-display text-lg font-bold text-[#1D2421]">
                  Solicitação de agendamento pronta para envio
                </h3>
                <p className="mt-1 text-sm text-[#3A4540] leading-[1.6]">
                  Seus dados foram validados. Escolha o canal abaixo para enviar imediatamente à nossa equipe em Palotina:
                </p>
              </div>
            </div>

            <dl className="bg-[#F8F9F7] border border-[#DCE2DD] rounded-[4px] p-4 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-[#535E59]">Nome:</dt>
                <dd className="font-medium text-[#1D2421]">{confirmed.name}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#535E59]">Telefone:</dt>
                <dd className="font-mono tabular-nums font-medium text-[#1D2421]">
                  {confirmed.phone}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#535E59]">Serviço:</dt>
                <dd className="font-medium text-[#1D2421]">{confirmed.service}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#535E59]">Preferência:</dt>
                <dd className="font-medium text-[#1D2421]">
                  {confirmed.preferredDate ? `${confirmed.preferredDate} · ` : ''}
                  {confirmed.preferredPeriod}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={getWhatsAppUrl(buildWhatsAppSummary(confirmed))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 flex-1 h-11 px-5 text-sm font-semibold text-white bg-[#114A43] hover:bg-[#1E4B38] rounded-[4px] transition-colors"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Confirmar via WhatsApp</span>
              </a>

              <a
                href={buildMailtoHref(confirmed)}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium text-[#114A43] bg-white border border-[#C6D0C9] hover:border-[#114A43] rounded-[4px] transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Enviar por e-mail</span>
              </a>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-[#E4EAE5] text-xs text-[#535E59]">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-[#114A43] hover:underline"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ligar: {COMPANY_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => setConfirmed(null)}
                className="font-medium text-[#215A41] hover:underline cursor-pointer"
              >
                Editar dados
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="schedule-name"
                  className="block text-sm font-medium text-[#1D2421] mb-1.5"
                >
                  Nome
                </label>
                <input
                  id="schedule-name"
                  name="name"
                  type="text"
                  required
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full h-11 px-3.5 text-sm bg-white border rounded-[4px] ${
                    errors.name ? 'border-[#B42318]' : 'border-[#C6D0C9] focus:border-[#114A43]'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-[#B42318]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="schedule-phone"
                  className="block text-sm font-medium text-[#1D2421] mb-1.5"
                >
                  Telefone / WhatsApp
                </label>
                <input
                  id="schedule-phone"
                  name="phone"
                  type="tel"
                  required
                  value={values.phone}
                  onChange={handleChange}
                  placeholder="(44) 99999-9999"
                  aria-invalid={Boolean(errors.phone)}
                  className={`w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-white border rounded-[4px] placeholder:font-sans ${
                    errors.phone ? 'border-[#B42318]' : 'border-[#C6D0C9] focus:border-[#114A43]'
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-[#B42318]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="schedule-service"
                className="block text-sm font-medium text-[#1D2421] mb-1.5"
              >
                Serviço de interesse
              </label>
              <select
                id="schedule-service"
                name="service"
                value={values.service}
                onChange={handleChange}
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#C6D0C9] focus:border-[#114A43] rounded-[4px]"
              >
                {SERVICE_FORM_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="schedule-date"
                  className="block text-sm font-medium text-[#1D2421] mb-1.5"
                >
                  Data sugerida (opcional)
                </label>
                <div className="relative">
                  <input
                    id="schedule-date"
                    name="preferredDate"
                    type="date"
                    value={values.preferredDate}
                    onChange={handleChange}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#C6D0C9] focus:border-[#114A43] rounded-[4px]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-[#1D2421] mb-1.5">
                  Período preferencial
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EEF1EE] rounded-[4px]">
                  {(['Manhã', 'Tarde', 'A combinar'] as const).map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() =>
                        setValues((prev) => ({ ...prev, preferredPeriod: period }))
                      }
                      className={`h-9 text-xs font-medium rounded-[3px] transition-colors cursor-pointer whitespace-nowrap ${
                        values.preferredPeriod === period
                          ? 'bg-[#114A43] text-white'
                          : 'text-[#3A4540] hover:text-[#1D2421]'
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="schedule-notes"
                className="block text-sm font-medium text-[#1D2421] mb-1.5"
              >
                Localização ou detalhes da demanda (opcional)
              </label>
              <textarea
                id="schedule-notes"
                name="notes"
                rows={3}
                value={values.notes}
                onChange={handleChange}
                placeholder="Ex.: Município, propriedade rural ou urbana, objetivo do levantamento."
                className="w-full p-3 text-sm bg-white border border-[#C6D0C9] focus:border-[#114A43] rounded-[4px]"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-[#E4EAE5]">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-white bg-[#114A43] hover:bg-[#1E4B38] rounded-[4px] transition-colors cursor-pointer"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Confirmar solicitação</span>
              </button>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-4 text-sm font-medium text-[#114A43] hover:bg-[#EEF1EE] rounded-[4px] transition-colors"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Falar direto no WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
