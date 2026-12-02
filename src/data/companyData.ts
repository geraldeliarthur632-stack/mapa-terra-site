import cartographyDeskImg from '../assets/images/cartografia_plantas_tecnicas_1796224615613.jpg';
import ruralEnvironmentImg from '../assets/images/consultoria_agro_ambiental_1796224616773.jpg';

const fieldSurveyPhoto =
  '/assets/aistudio/WhatsApp_Image_2026-12-02_at_18.25.47_10a191da.jpeg';

export type PageId = 'inicio' | 'empresa' | 'servicos' | 'conteudos' | 'contato';

export const COMPANY_INFO = {
  brandName: 'MAPA TERRA',
  fullName: 'MAPA TERRA Topografia e Consultoria Ambiental',
  legalName: 'Geraldeli & Geraldeli LTDA',
  cnpj: '27.650.842/0001-45',
  activeSince: '04/05/2017',
  phoneDisplay: '(44) 99921-8906',
  phoneHref: 'tel:+5544999218906',
  whatsappNumber: '5544999218906',
  whatsappDefaultMessage:
    'Olá, gostaria de solicitar informações sobre os serviços da MAPA TERRA.',
  email: 'mapaterra@mapaterra.com.br',
  addressLine1: 'Rua Duque de Caxias, 843, Sala 01',
  addressNeighborhood: 'Centro',
  addressCityState: 'Palotina - PR',
  addressCep: '85950-000',
  addressCountry: 'Brasil',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Duque+de+Caxias+843+Centro+Palotina+PR+85950-000',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Rua+Duque+de+Caxias,+843,+Centro,+Palotina+-+PR,+85950-000&output=embed',
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? COMPANY_INFO.whatsappDefaultMessage;
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS: { label: string; page: PageId }[] = [
  { label: 'Início', page: 'inicio' },
  { label: 'Empresa', page: 'empresa' },
  { label: 'Serviços', page: 'servicos' },
  { label: 'Conteúdos', page: 'conteudos' },
  { label: 'Contato', page: 'contato' },
];

export interface ServiceArea {
  number: string;
  id:
    | 'topografia'
    | 'plano-altimetrico'
    | 'consultoria'
    | 'georreferenciamento'
    | 'car'
    | 'demarcacao'
    | 'projetos'
    | 'obras'
    | 'volumetria'
    | 'loteamentos';
  title: string;
  description: string;
  detailedText: string;
  focusNote: string;
  approxPrice: string;
  priceNote: string;
  highlights: string[];
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    number: '01',
    id: 'topografia',
    title: 'Topografia',
    description:
      'Área dedicada a levantamentos e informações técnicas do terreno, conforme a necessidade de cada projeto.',
    detailedText:
      'Realizamos levantamentos voltados à medição e representação fiel das características físicas, limites e desníveis do terreno, oferecendo base segura para planejamento rural, urbano e de engenharia.',
    focusNote: 'Levantamentos de campo e caracterização do relevo e limites.',
    approxPrice: 'A partir de R$ 1.200',
    priceNote: 'Referência inicial estimada; varia conforme área, relevo e escopo técnico.',
    highlights: [
      'Levantamento de informações reais de área e relevo',
      'Apoio técnico para projetos e implantação de obras',
      'Organização de dados do imóvel conforme a necessidade apresentada',
    ],
  },
  {
    number: '02',
    id: 'plano-altimetrico',
    title: 'Trabalho Plano e Altimétrico',
    description:
      'Levantamentos planimétricos e altimétricos para determinação precisa de limites em planta, cotas de nível e desníveis do terreno.',
    detailedText:
      'Executamos trabalhos planos (planimetria) e altimétricos (altimetria) para mapear com rigor contornos horizontais, curvas de nível, perfis e variações de altitude da área, gerando base segura para projetos e obras.',
    focusNote: 'Planimetria (medidas e limites) e altimetria (cotas, relevo e desníveis).',
    approxPrice: 'A partir de R$ 1.300',
    priceNote: 'Referência inicial estimada conforme extensão da área, relevo e nível de detalhamento.',
    highlights: [
      'Medição horizontal precisa de perímetros, edificações e elementos existentes',
      'Levantamento altimétrico com cotas, curvas de nível e declividades do terreno',
      'Base planialtimétrica completa para engenharia, arquitetura e terraplenagem',
    ],
  },
  {
    number: '03',
    id: 'consultoria',
    title: 'Consultoria Ambiental',
    description:
      'Suporte técnico relacionado a demandas ambientais e regularização, alinhado às exigências de cada propriedade ou empreendimento.',
    detailedText:
      'Unimos o olhar técnico sobre o território às demandas ambientais, orientando proprietários e empresas na organização das informações e no atendimento às exigências ambientais da área.',
    focusNote: 'Apoio técnico para demandas ambientais e conformidade da área.',
    approxPrice: 'A partir de R$ 1.100',
    priceNote: 'Referência inicial estimada para análise e orientação técnica conforme o imóvel.',
    highlights: [
      'Suporte em demandas e processos relacionados ao meio ambiente',
      'Orientação técnica para regularidade ambiental de imóveis e empreendimentos',
      'Integração entre planejamento territorial e conservação ambiental',
    ],
  },
  {
    number: '04',
    id: 'georreferenciamento',
    title: 'Georreferenciamento de Imóveis Rurais e Urbanos',
    description:
      'Medição e certificação georreferenciada de limites e áreas de imóveis rurais e urbanos com precisão posicional.',
    detailedText:
      'Executamos levantamentos georreferenciados conforme as normas técnicas vigentes para regularização fundiária, retificação de área, desmembramentos, unificações e atendimento às exigências cartoriais e do INCRA/SIGEF.',
    focusNote: 'Regularização imobiliária, certificação de limites e base cartorial segura.',
    approxPrice: 'A partir de R$ 2.500',
    priceNote: 'Referência inicial estimada; varia conforme área do imóvel, vértices e exigências de certificação.',
    highlights: [
      'Levantamento de precisão para imóveis rurais (SIGEF/INCRA) e urbanos',
      'Elaboração de plantas, memoriais descritivos e peças técnicas para cartório',
      'Suporte em retificação, desmembramento, unificação e usucapião',
    ],
  },
  {
    number: '05',
    id: 'car',
    title: 'CAR - Cadastro Ambiental Rural',
    description:
      'Elaboração, atualização e regularização do Cadastro Ambiental Rural conforme a legislação ambiental vigente.',
    detailedText:
      'Realizamos o mapeamento detalhado dos perímetros da propriedade, Áreas de Preservação Permanente (APP), Reserva Legal e uso consolidado do solo para inscrição ou retificação no sistema oficial do CAR.',
    focusNote: 'Mapeamento ambiental da propriedade rural e conformidade cadastral.',
    approxPrice: 'A partir de R$ 950',
    priceNote: 'Referência inicial estimada conforme dimensão da propriedade e complexidade ambiental.',
    highlights: [
      'Delimitação precisa do perímetro, APP, Reserva Legal e remanescentes',
      'Inscrição, retificação e análise de pendências no CAR',
      'Base técnica integrada para regularidade ambiental e crédito rural',
    ],
  },
  {
    number: '06',
    id: 'demarcacao',
    title: 'Demarcação de Divisas',
    description:
      'Identificação, conferência e materialização em campo dos limites e marcos de confrontação entre propriedades.',
    detailedText:
      'Atuamos na locação e conferência técnica de divisas em imóveis rurais e urbanos com base em matrículas, plantas e coordenadas, instalando marcos físicos que garantem segurança entre confrontantes.',
    focusNote: 'Conferência de limites e implantação de marcos de divisa em campo.',
    approxPrice: 'A partir de R$ 1.100',
    priceNote: 'Referência inicial estimada conforme extensão das divisas, acesso e número de marcos.',
    highlights: [
      'Conferência de confrontações com base na matrícula e documentação',
      'Locação de vértices e implantação de marcos físicos em campo',
      'Prevenção de conflitos de limite para cercamentos, obras e negociações',
    ],
  },
  {
    number: '07',
    id: 'projetos',
    title: 'Projetos Topográficos',
    description:
      'Desenvolvimento de plantas planialtimétricas, perfis, loteamentos e estudos técnicos para obras e empreendimentos.',
    detailedText:
      'Elaboramos projetos e peças técnicas topográficas sob medida para construção civil, terraplenagem, parcelamento do solo, infraestrutura rural e aprovação junto a órgãos competentes.',
    focusNote: 'Plantas técnicas, estudos de relevo e projetos para implantação de obras.',
    approxPrice: 'A partir de R$ 1.500',
    priceNote: 'Referência inicial estimada conforme escopo do projeto, área abrangida e detalhamento.',
    highlights: [
      'Plantas planialtimétricas, curvas de nível, seções e perfis longitudinais',
      'Base técnica para parcelamento do solo, desmembramentos e empreendimentos',
      'Documentação técnica clara para execução e aprovação de projetos',
    ],
  },
  {
    number: '08',
    id: 'obras',
    title: 'Acompanhamento Topográfico de Obras Civis',
    description:
      'Controle geométrico, locação de eixos, níveis e conferência técnica em todas as etapas de execução de obras civis.',
    detailedText:
      'Acompanhamos canteiros de obras civis, galpões, edificações e infraestrutura urbana ou rural, garantindo precisão na locação de fundações, pilares, gabaritos, alinhamentos e conferência de cotas durante a execução.',
    focusNote: 'Locação de eixos, nivelamento e conferência contínua no canteiro de obras.',
    approxPrice: 'A partir de R$ 1.800',
    priceNote: 'Referência inicial estimada conforme porte da obra, frequência de visitas e escopo técnico.',
    highlights: [
      'Locação de eixos, fundações, pilares e gabaritos de obra',
      'Controle de nivelamento, prumo e alinhamento durante a execução',
      'Conferência técnica (as-built) para apoio a engenheiros e construtoras',
    ],
  },
  {
    number: '09',
    id: 'volumetria',
    title: 'Volumetria e Cálculo de Corte e Aterro',
    description:
      'Medição topográfica de volumes de terra, jazidas, estoques e cálculos precisos de corte e aterro para terraplenagem.',
    detailedText:
      'Realizamos levantamentos antes, durante e após a movimentação de solo para calcular volumes exatos de escavação, aterro, compensação de massa, bota-fora e controle de estoques de materiais com base técnica confiável.',
    focusNote: 'Quantificação de volumes de terra, terraplenagem e controle de movimentação.',
    approxPrice: 'A partir de R$ 1.400',
    priceNote: 'Referência inicial estimada conforme área levantada, complexidade do relevo e número de medições.',
    highlights: [
      'Cálculo preciso de volumes de corte, aterro e compensação em terraplenagem',
      'Medições periódicas para conferência de serviços e medição de empreiteiras',
      'Cubagem de pilhas, estoques de materiais, reservatórios e escavações',
    ],
  },
  {
    number: '10',
    id: 'loteamentos',
    title: 'Demarcação de Loteamentos',
    description:
      'Locação e materialização em campo de quadras, lotes, vias e áreas institucionais conforme projeto urbanístico aprovado.',
    detailedText:
      'Executamos a demarcação completa de loteamentos urbanos e rurais, implantando piquetes e marcos nos vértices de cada lote, esquinas, alinhamentos de ruas e áreas públicas para garantir fidelidade total ao projeto aprovado.',
    focusNote: 'Implantação de quadras, lotes e alinhamentos viários com precisão em campo.',
    approxPrice: 'A partir de R$ 2.800',
    priceNote: 'Referência inicial estimada conforme quantidade de lotes, área total e condições do terreno.',
    highlights: [
      'Locação precisa de quadras, lotes individuais, esquinas e alinhamento de vias',
      'Materialização dos vértices em campo com piquetes e marcos de referência',
      'Conferência de áreas e suporte técnico para entrega e regularização do loteamento',
    ],
  },
];

export const DIFFERENTIALS = [
  {
    number: '01',
    title: 'Atendimento profissional',
    description:
      'Comunicação direta e objetiva desde o primeiro contato, com clareza sobre escopo e informações necessárias.',
  },
  {
    number: '02',
    title: 'Precisão técnica',
    description:
      'Condução criteriosa dos levantamentos, cálculos e representações para oferecer dados territoriais consistentes.',
  },
  {
    number: '03',
    title: 'Conhecimento do território',
    description:
      'Atuação sediada em Palotina, com compreensão prática das características rurais e urbanas do oeste paranaense.',
  },
  {
    number: '04',
    title: 'Atuação integrada entre topografia e consultoria',
    description:
      'Visão técnica que conecta dados topográficos, levantamentos planos e altimétricos, acompanhamento de obras e demandas ambientais.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Entre em contato',
    description:
      'O cliente apresenta sua necessidade e as informações disponíveis sobre o imóvel ou projeto.',
  },
  {
    step: '02',
    title: 'Análise da demanda',
    description:
      'A empresa avalia a necessidade e orienta sobre o serviço adequado.',
  },
  {
    step: '03',
    title: 'Planejamento',
    description:
      'São definidos os próximos passos, informações necessárias e condições do serviço.',
  },
  {
    step: '04',
    title: 'Execução',
    description:
      'Realização do trabalho técnico conforme o escopo combinado.',
  },
  {
    step: '05',
    title: 'Entrega',
    description:
      'Entrega dos resultados e documentos previstos para o serviço contratado.',
  },
] as const;

export const TARGET_AUDIENCES = [
  'Proprietários rurais',
  'Produtores rurais',
  'Empresas',
  'Profissionais de engenharia e arquitetura',
  'Projetos relacionados ao território',
  'Empreendimentos que necessitem de serviços de topografia',
  'Demandas relacionadas ao meio ambiente e ao setor agropecuário',
] as const;

export const SERVICE_FORM_OPTIONS = [
  'Topografia',
  'Trabalho Plano e Altimétrico',
  'Consultoria Ambiental',
  'Georreferenciamento de Imóveis Rurais e Urbanos',
  'CAR - Cadastro Ambiental Rural',
  'Demarcação de Divisas',
  'Projetos Topográficos',
  'Acompanhamento Topográfico de Obras Civis',
  'Volumetria e Cálculo de Corte e Aterro',
  'Demarcação de Loteamentos',
  'Outro / Análise de demanda',
] as const;

export interface BlogArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  keyTakeaways: string[];
  relatedService: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'importancia-levantamento-topografico',
    category: 'Topografia · Guia Técnico',
    readTime: '3 min de leitura',
    title: 'Por que o levantamento topográfico evita imprevistos antes de construir ou investir',
    summary:
      'Conhecer com precisão as medidas, limites e desníveis do terreno permite tomar decisões seguras e planejar cada etapa sem suposições.',
    image: fieldSurveyPhoto,
    imageAlt: 'Receptor GNSS montado em tripé durante levantamento topográfico em área rural com açude',
    paragraphs: [
      'Antes de iniciar uma obra, organizar divisas ou planejar o uso de uma área rural ou urbana, depender apenas de estimativas visuais ou medidas antigas pode gerar retrabalho e divergências no projeto.',
      'O levantamento topográfico reúne dados reais sobre a superfície do terreno, identificando relevo, limites e características existentes. Com essas informações organizadas, proprietários, engenheiros e arquitetos trabalham sobre uma base confiável desde o início.',
      'Na prática, contar com um serviço técnico especializado traz previsibilidade, segurança documental e base objetiva para definir próximos passos com tranquilidade.',
    ],
    keyTakeaways: [
      'Reduz riscos de erros de posicionamento e medidas em projetos',
      'Oferece base técnica confiável para profissionais de engenharia e arquitetura',
      'Auxilia proprietários e empresas a planejar o uso adequado da área',
    ],
    relatedService: 'Topografia',
  },
  {
    id: 'levantamento-plano-e-altimetrico',
    category: 'Planimetria e Altimetria · Conceitos',
    readTime: '4 min de leitura',
    title: 'Trabalho plano e altimétrico: como medidas horizontais e desníveis orientam seu projeto',
    summary:
      'Entenda como a combinação entre planimetria e altimetria oferece base técnica precisa para obras, terraplenagem, loteamentos e cálculo de volumes.',
    image: cartographyDeskImg,
    imageAlt: 'Plantas topográficas com curvas de nível e instrumentos técnicos sobre mesa de engenharia',
    paragraphs: [
      'Para planejar uma construção, movimentação de terra ou parcelamento de área com segurança, não basta conhecer apenas as dimensões laterais do terreno: também é fundamental mapear as variações de altura e declividade.',
      'O trabalho plano (planimétrico) registra os limites, divisas, edificações e elementos existentes no plano horizontal, enquanto o trabalho altimétrico determina cotas, curvas de nível e desníveis em todo o terreno.',
      'Com esses dados integrados, engenheiros e construtores conseguem calcular volumes de corte e aterro com precisão, projetar drenagem adequada e acompanhar a obra sem surpresas.',
    ],
    keyTakeaways: [
      'Integração entre medidas horizontais exatas e mapeamento de desníveis',
      'Base indispensável para cálculo de corte e aterro e projetos topográficos',
      'Reduz retrabalho em canteiros de obras civis e demarcação de loteamentos',
    ],
    relatedService: 'Trabalho Plano e Altimétrico',
  },
  {
    id: 'planejamento-agro-e-ambiental',
    category: 'Consultoria Ambiental · Campo',
    readTime: '3 min de leitura',
    title: 'Informação territorial aplicada ao setor agropecuário e às demandas ambientais',
    summary:
      'Como o alinhamento entre dados precisos da propriedade e consultoria técnica contribui para a gestão organizada do imóvel rural.',
    image: ruralEnvironmentImg,
    imageAlt: 'Propriedade rural no Paraná com áreas agrícolas manejadas e reserva florestal preservada',
    paragraphs: [
      'No oeste do Paraná, propriedades rurais e empreendimentos ligados ao agronegócio lidam diariamente com decisões que dependem de boa leitura do espaço físico e das características ambientais da área.',
      'Aliar levantamentos territoriais à consultoria voltada às atividades agrícolas, pecuárias e ambientais permite enxergar a propriedade de forma completa, apoiando o planejamento produtivo e o atendimento às demandas técnicas do imóvel.',
      'Com acompanhamento profissional próximo da realidade regional de Palotina e região, cada atendimento parte da necessidade concreta do produtor ou da empresa.',
    ],
    keyTakeaways: [
      'Visão integrada entre área produtiva, relevo e aspectos ambientais',
      'Atendimento adaptado à realidade de produtores e propriedades da região',
      'Orientação clara sobre documentos e etapas necessárias em cada caso',
    ],
    relatedService: 'Consultoria Ambiental',
  },
];

export const ASSETS = {
  heroParana: fieldSurveyPhoto,
  fieldGnss: fieldSurveyPhoto,
  cartographyDesk: cartographyDeskImg,
  ruralEnvironment: ruralEnvironmentImg,
} as const;
