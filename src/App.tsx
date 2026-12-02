import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ActionStrip } from './components/ActionStrip';
import { ArticleModal } from './components/ArticleModal';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { PrivacyModal } from './components/PrivacyModal';
import { ProcessAndAudienceSection } from './components/ProcessAndAudienceSection';
import { RevealSection } from './components/RevealSection';
import { ScheduleModal } from './components/ScheduleModal';
import { ServicesSection } from './components/ServicesSection';
import type { BlogArticle, PageId, ServiceArea } from './data/companyData';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('inicio');
  const [focusedServiceId, setFocusedServiceId] = useState<ServiceArea['id']>('topografia');
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [scheduleInitialService, setScheduleInitialService] = useState<string | undefined>(
    undefined
  );
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openSchedule = (serviceName?: string) => {
    setScheduleInitialService(serviceName);
    setScheduleOpen(true);
  };

  const inspectService = (serviceId: ServiceArea['id']) => {
    setFocusedServiceId(serviceId);
    navigateTo('servicos');
  };

  useEffect(() => {
    const titles: Record<PageId, string> = {
      inicio: 'MAPA TERRA | Topografia e Consultoria Ambiental em Palotina',
      empresa: 'Empresa | MAPA TERRA Topografia e Consultoria Ambiental',
      servicos: 'Serviços | MAPA TERRA Topografia, Cartografia, Geodésia e Consultoria',
      conteudos: 'Conteúdos e Guias | MAPA TERRA Palotina',
      contato: 'Contato | MAPA TERRA Topografia e Consultoria Ambiental',
    };
    document.title = titles[activePage];
  }, [activePage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F8] text-[#1D2421]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#114A43] focus:text-white focus:rounded-[4px] focus:text-sm"
      >
        Ir para o conteúdo principal
      </a>

      <Header
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenSchedule={() => openSchedule()}
      />

      <main id="conteudo-principal" className="flex-1">
        {activePage === 'inicio' && (
          <>
            {/* 1. Frase de abertura + orientação para descer */}
            <Hero
              onOpenSchedule={() => openSchedule()}
              onOpenServices={() => navigateTo('servicos')}
            />

            {/* 2. Serviços que a empresa faz (animação ao rolar + convite para descer) */}
            <RevealSection
              scrollHint="Role para baixo para ver os botões de agendamento, WhatsApp e telefone"
              className="bg-[#F7F9F8]"
            >
              <ServicesSection
                onScheduleService={(serviceName) => openSchedule(serviceName)}
                onInspectService={inspectService}
              />
            </RevealSection>

            {/* 3. Botões diretos: Agendar, WhatsApp e Telefone */}
            <RevealSection
              variant="dark"
              scrollHint="Role para baixo para ver artigos, orientações e conteúdos técnicos"
              className="bg-[#114A43]"
            >
              <ActionStrip onOpenSchedule={() => openSchedule()} />
            </RevealSection>

            {/* 4. Conteúdos, Guias & Blog Técnico */}
            <RevealSection
              scrollHint="Role para baixo para conhecer a MAPA TERRA e seus diferenciais"
              className="bg-[#F7F9F8]"
            >
              <BlogSection
                onSelectArticle={(article) => setSelectedArticle(article)}
                onOpenAllArticles={() => navigateTo('conteudos')}
              />
            </RevealSection>

            {/* 5. Apresentação da empresa */}
            <RevealSection
              scrollHint="Role para baixo para conferir nossos diferenciais técnicos"
              className="bg-white"
            >
              <AboutSection />
            </RevealSection>

            {/* 6. Por que escolher a MAPA TERRA */}
            <RevealSection
              variant="dark"
              scrollHint="Role para baixo para acompanhar como funciona o atendimento"
              className="bg-[#114A43]"
            >
              <DifferentialsSection />
            </RevealSection>

            {/* 7. Como funciona e Para quem é */}
            <RevealSection
              scrollHint="Role para baixo para ver nossa localização em Palotina e região"
              className="bg-white"
            >
              <ProcessAndAudienceSection onOpenSchedule={() => openSchedule()} />
            </RevealSection>

            {/* 8. Localização em Palotina e Região */}
            <RevealSection
              scrollHint="Role para baixo para enviar sua solicitação ou falar com nossa equipe"
              className="bg-[#F7F9F8]"
            >
              <LocationSection />
            </RevealSection>

            {/* 9. Contato final */}
            <RevealSection
              scrollHint="Role para baixo para ver os dados da empresa e links no rodapé"
              className="bg-white"
            >
              <ContactSection />
            </RevealSection>
          </>
        )}

        {activePage === 'empresa' && (
          <>
            <RevealSection scrollHint="Role para baixo para ver nossos diferenciais">
              <AboutSection />
            </RevealSection>
            <RevealSection variant="dark" scrollHint="Role para baixo para acompanhar o fluxo de atendimento" className="bg-[#114A43]">
              <DifferentialsSection />
            </RevealSection>
            <RevealSection scrollHint="Role para baixo para conferir nossa localização em Palotina">
              <ProcessAndAudienceSection onOpenSchedule={() => openSchedule()} />
            </RevealSection>
            <RevealSection scrollHint="Role para baixo para ver os dados da empresa e links no rodapé">
              <LocationSection />
            </RevealSection>
          </>
        )}

        {activePage === 'servicos' && (
          <>
            <RevealSection scrollHint="Role para baixo para agendar ou falar diretamente com a equipe">
              <ServicesSection
                expanded
                focusedServiceId={focusedServiceId}
                onInspectService={(id) => setFocusedServiceId(id)}
                onScheduleService={(serviceName) => openSchedule(serviceName)}
              />
            </RevealSection>
            <RevealSection variant="dark" scrollHint="Role para baixo para entender como funciona o processo" className="bg-[#114A43]">
              <ActionStrip onOpenSchedule={() => openSchedule()} />
            </RevealSection>
            <RevealSection scrollHint="Role para baixo para ver os dados da empresa e links no rodapé">
              <ProcessAndAudienceSection onOpenSchedule={() => openSchedule()} />
            </RevealSection>
          </>
        )}

        {activePage === 'conteudos' && (
          <>
            <RevealSection scrollHint="Role para baixo para agendar uma conversa ou falar por WhatsApp">
              <BlogSection
                showAllHeaderAction={false}
                onSelectArticle={(article) => setSelectedArticle(article)}
              />
            </RevealSection>
            <RevealSection variant="dark" scrollHint="Role para baixo para ver os dados da empresa e links no rodapé" className="bg-[#114A43]">
              <ActionStrip onOpenSchedule={() => openSchedule()} />
            </RevealSection>
          </>
        )}

        {activePage === 'contato' && (
          <>
            <RevealSection scrollHint="Role para baixo para conferir o mapa de atendimento em Palotina">
              <ContactSection />
            </RevealSection>
            <RevealSection scrollHint="Role para baixo para ver os dados da empresa e links no rodapé">
              <LocationSection />
            </RevealSection>
          </>
        )}
      </main>

      <Footer onNavigate={navigateTo} onOpenPrivacy={() => setPrivacyOpen(true)} />
      <FloatingWhatsApp />

      <ScheduleModal
        isOpen={scheduleOpen}
        initialService={scheduleInitialService}
        onClose={() => setScheduleOpen(false)}
      />
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onScheduleService={(serviceName) => openSchedule(serviceName)}
      />
      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
