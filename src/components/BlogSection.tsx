import { ArrowRight, BookOpen } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/companyData';
import { SurveyImage } from './SurveyImage';

interface BlogSectionProps {
  onSelectArticle: (article: BlogArticle) => void;
  onOpenAllArticles?: () => void;
  showAllHeaderAction?: boolean;
}

export function BlogSection({
  onSelectArticle,
  onOpenAllArticles,
  showAllHeaderAction = true,
}: BlogSectionProps) {
  return (
    <section className="bg-[#F7F9F8] py-20 sm:py-24 lg:py-28 border-b border-[#E2E8E5]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-[0.08em] uppercase text-[#186057] mb-3.5">
              Conteúdos & Orientações Técnicas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2220] text-balance">
              Entenda por que investir em informação técnica segura
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#4B5753]">
              Artigos e guias informativos preparados para esclarecer dúvidas comuns de proprietários rurais, produtores, empresas e profissionais antes de contratar serviços de topografia e consultoria.
            </p>
          </div>

          {showAllHeaderAction && onOpenAllArticles && (
            <button
              type="button"
              onClick={onOpenAllArticles}
              className="inline-flex items-center gap-2 h-11 px-5 text-sm font-semibold text-[#114A43] bg-white border border-[#C6D0CC] hover:border-[#114A43] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Abrir biblioteca completa</span>
            </button>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-[#DCE3DF] rounded-[4px] flex flex-col justify-between overflow-hidden transition-colors duration-150 hover:border-[#114A43]"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#EEF2F0] border-b border-[#EEF2F0]">
                  <SurveyImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="h-full w-full object-cover object-[center_30%] transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                <div className="p-7 sm:p-8">
                  <div className="flex items-center gap-2 text-xs text-[#535E59]">
                    <span className="font-medium text-[#186057]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg font-bold leading-[1.35] text-[#1A2220]">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.65] text-[#4B5753]">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-[#EEF2F0]">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#114A43] hover:text-[#186057] transition-colors cursor-pointer"
                >
                  <span>Ler orientação completa</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
