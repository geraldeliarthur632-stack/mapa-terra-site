import { useState, type ChangeEvent, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl, SERVICE_FORM_OPTIONS } from '../data/companyData';

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

const INITIAL_FORM: FormValues = {
  name: '',
  phone: '',
  email: '',
  service: SERVICE_FORM_OPTIONS[0],
  message: '',
};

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

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo.';
  }

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }

  if (!values.service.trim()) {
    errors.service = 'Selecione o tipo de serviço desejado.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Descreva brevemente sua necessidade (mínimo de 10 caracteres).';
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const nextValue = name === 'phone' ? formatBrazilianPhone(value) : value;

    setValues((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData(values);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setValues(INITIAL_FORM);
    setErrors({});
  };

  const buildSubmittedWhatsAppMessage = (data: FormValues) => {
    return [
      'Olá, gostaria de solicitar um orçamento com a MAPA TERRA.',
      `Nome: ${data.name}`,
      `Telefone: ${data.phone}`,
      `E-mail: ${data.email}`,
      `Serviço: ${data.service}`,
      `Mensagem: ${data.message}`,
    ].join('\n');
  };

  const buildMailtoHref = (data: FormValues) => {
    const subject = encodeURIComponent(`Solicitação de informações — ${data.service}`);
    const body = encodeURIComponent(
      [
        `Nome: ${data.name}`,
        `Telefone: ${data.phone}`,
        `E-mail: ${data.email}`,
        `Tipo de serviço: ${data.service}`,
        '',
        'Mensagem:',
        data.message,
      ].join('\n')
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contato" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tracking-[0.08em] uppercase text-[#186057] mb-3.5">
              Contato
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2220] text-balance">
              Vamos conversar sobre seu projeto?
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#3A4542]">
              Entre em contato com a MAPA TERRA para apresentar sua necessidade e solicitar informações sobre os serviços.
            </p>

            <div className="mt-8">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full h-13 px-6 text-sm sm:text-base font-semibold text-white bg-[#114A43] hover:bg-[#186057] rounded-[4px] transition-colors duration-150"
              >
                <MessageSquare className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Solicitar orçamento pelo WhatsApp</span>
              </a>
            </div>

            <dl className="mt-10 border-t border-[#DCE3DF] divide-y divide-[#DCE3DF]">
              <div className="py-4 flex items-start gap-3.5">
                <Phone className="h-4 w-4 text-[#186057] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#535E59]">Telefone</dt>
                  <dd className="mt-0.5 text-sm sm:text-base font-mono font-medium tabular-nums text-[#1A2220]">
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="hover:text-[#114A43] underline-offset-4 hover:underline"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <MessageSquare className="h-4 w-4 text-[#186057] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#535E59]">WhatsApp</dt>
                  <dd className="mt-0.5 text-sm sm:text-base font-mono font-medium tabular-nums text-[#1A2220]">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#114A43] underline-offset-4 hover:underline"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Mail className="h-4 w-4 text-[#186057] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#535E59]">E-mail</dt>
                  <dd className="mt-0.5 text-sm sm:text-base font-medium text-[#1A2220] break-all">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="hover:text-[#114A43] underline-offset-4 hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <MapPin className="h-4 w-4 text-[#186057] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#535E59]">Endereço</dt>
                  <dd className="mt-0.5 text-sm sm:text-base leading-[1.55] text-[#1A2220]">
                    {COMPANY_INFO.addressLine1}
                    <br />
                    {COMPANY_INFO.addressNeighborhood}, {COMPANY_INFO.addressCityState}
                    <br />
                    <span className="font-mono tabular-nums text-sm text-[#4B5753]">
                      {COMPANY_INFO.addressCep}
                    </span>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F9F8] border border-[#DCE3DF] rounded-[4px] p-7 sm:p-10 lg:p-12">
              {submittedData ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="h-6 w-6 text-[#114A43] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#1A2220]">
                        Solicitação registrada com sucesso
                      </h3>
                      <p className="mt-2 text-sm sm:text-base leading-[1.6] text-[#3A4542]">
                        Seus dados foram validados. Para encaminhar imediatamente sua solicitação à equipe da MAPA TERRA, selecione um dos canais abaixo ou aguarde nosso retorno.
                      </p>
                    </div>
                  </div>

                  <dl className="bg-white border border-[#DCE3DF] rounded-[4px] p-5 space-y-2.5 text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#535E59]">Nome:</dt>
                      <dd className="font-medium text-[#1A2220]">{submittedData.name}</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#535E59]">Telefone:</dt>
                      <dd className="font-mono tabular-nums font-medium text-[#1A2220]">
                        {submittedData.phone}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#535E59]">E-mail:</dt>
                      <dd className="font-medium text-[#1A2220]">{submittedData.email}</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#535E59]">Tipo de serviço:</dt>
                      <dd className="font-medium text-[#1A2220]">{submittedData.service}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={getWhatsAppUrl(buildSubmittedWhatsAppMessage(submittedData))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-white bg-[#114A43] hover:bg-[#186057] rounded-[4px] transition-colors"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Enviar resumo pelo WhatsApp</span>
                    </a>

                    <a
                      href={buildMailtoHref(submittedData)}
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium text-[#114A43] bg-white border border-[#C6D0CC] hover:border-[#114A43] rounded-[4px] transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Abrir no aplicativo de e-mail</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-sm font-medium text-[#186057] hover:text-[#114A43] underline underline-offset-4 cursor-pointer"
                  >
                    Preencher nova solicitação
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#1A2220]">
                      Envie sua solicitação
                    </h3>
                    <p className="mt-1.5 text-sm text-[#535E59]">
                      Preencha os campos abaixo com as informações iniciais do seu projeto ou demanda.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#1A2220] mb-1.5"
                      >
                        Nome
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Seu nome completo"
                        className={`w-full h-11 px-3.5 text-sm bg-white border rounded-[4px] text-[#1A2220] placeholder:text-[#7D8985] transition-colors ${
                          errors.name
                            ? 'border-[#B42318]'
                            : 'border-[#C6D0CC] focus:border-[#114A43]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#1A2220] mb-1.5"
                      >
                        Telefone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        placeholder="(44) 99999-9999"
                        className={`w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-white border rounded-[4px] text-[#1A2220] placeholder:text-[#7D8985] placeholder:font-sans transition-colors ${
                          errors.phone
                            ? 'border-[#B42318]'
                            : 'border-[#C6D0CC] focus:border-[#114A43]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="contact-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#1A2220] mb-1.5"
                      >
                        E-mail
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="seuemail@exemplo.com.br"
                        className={`w-full h-11 px-3.5 text-sm bg-white border rounded-[4px] text-[#1A2220] placeholder:text-[#7D8985] transition-colors ${
                          errors.email
                            ? 'border-[#B42318]'
                            : 'border-[#C6D0CC] focus:border-[#114A43]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-[#1A2220] mb-1.5"
                      >
                        Tipo de serviço
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        required
                        value={values.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'contact-service-error' : undefined}
                        className={`w-full h-11 px-3.5 text-sm bg-white border rounded-[4px] text-[#1A2220] transition-colors ${
                          errors.service
                            ? 'border-[#B42318]'
                            : 'border-[#C6D0CC] focus:border-[#114A43]'
                        }`}
                      >
                        {SERVICE_FORM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="contact-service-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#1A2220] mb-1.5"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Descreva brevemente a localização do imóvel ou a necessidade do projeto."
                      className={`w-full p-3.5 text-sm bg-white border rounded-[4px] text-[#1A2220] placeholder:text-[#7D8985] transition-colors ${
                        errors.message
                          ? 'border-[#B42318]'
                          : 'border-[#C6D0CC] focus:border-[#114A43]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center w-full sm:w-auto h-12 px-8 text-sm sm:text-base font-semibold text-white bg-[#114A43] hover:bg-[#186057] rounded-[4px] transition-colors duration-150 cursor-pointer"
                    >
                      Enviar solicitação
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
