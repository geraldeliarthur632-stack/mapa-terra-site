import { useEffect } from 'react';
import { Calendar, Check, MessageSquare, X } from 'lucide-react';
import { getWhatsAppUrl, type BlogArticle } from '../data/companyData';
import { SurveyImage } from './SurveyImage';

interface ArticleModalProps {
  article: BlogArticle | null;
  onClose: () => void;
  onScheduleService: (serviceName: string) => void;
}

export function ArticleModal({
  article,
  onClose,
  onScheduleService,
}: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#DCE2DD] rounded-[4px] text-[#1D2421]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-white/95 backdrop-blur-sm px-6 py-4 border-b border-[#E4EAE5]">
          <span className="text-xs font-mono text-[#215A41]">
            {article.category} · {article.readTime}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar artigo"
            className="h-9 w-9 inline-flex items-center justify-center rounded-[4px] border border-[#DCE2DD] text-[#1D2421] hover:bg-[#EEF1EE] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="aspect-[16/9] max-h-[280px] w-full overflow-hidden bg-[#EEF1EE] border-b border-[#E4EAE5]">
          <SurveyImage
            src={article.image}
            alt={article.imageAlt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2
              id="article-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1D2421] text-balance"
            >
              {article.title}
            </h2>
            <p className="mt-3 text-base font-medium leading-[1.6] text-[#4B5752]">
              {article.summary}
            </p>
          </div>

          <div className="space-y-4 text-base leading-[1.7] text-[#2F3A35]">
            {article.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="bg-[#F8F9F7] border border-[#DCE2DD] rounded-[4px] p-5">
            <h3 className="font-display text-base font-bold text-[#1D2421]">
              Pontos principais para seu projeto
            </h3>
            <ul className="mt-3 space-y-2.5">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#3A4540]">
                  <Check className="h-4 w-4 text-[#114A43] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E4EAE5] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onScheduleService(article.relatedService);
              }}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-white bg-[#114A43] hover:bg-[#1E4B38] rounded-[4px] transition-colors cursor-pointer"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Agendar sobre {article.relatedService}</span>
            </button>

            <a
              href={getWhatsAppUrl(
                `Olá, li o artigo "${article.title}" no site da MAPA TERRA e gostaria de mais informações.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium text-[#114A43] border border-[#C6D0C9] hover:border-[#114A43] rounded-[4px] transition-colors"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Tirar dúvida pelo WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
