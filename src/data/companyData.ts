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
    | 'cartografia'
    | 'geodesia'
    | 'consultoria'
    | 'georreferenciamento'
    | 'car'
    | 'demarcacao'
    | 'projetos';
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
    id: 'cartografia',
    title: 'Cartografia',
    description:
      'Serviços relacionados à organização, representação e interpretação de informações espaciais e territoriais.',
    detailedText:
      'Transformamos medições de campo e dados territoriais em representações gráficas e mapas estruturados, facilitando a leitura espacial, a tomada de decisão e a documentação técnica do imóvel.',
    focusNote: 'Representação gráfica clara e estruturada de dados do território.',
    approxPrice: 'A partir de R$ 850',
    priceNote: 'Referência inicial estimada conforme volume de informações e detalhamento.',
    highlights: [
      'Representação técnica e leitura visual do território',
      'Organização de camadas e informações espaciais',
      'Suporte cartográfico para projetos e estudos territoriais',
    ],
  },
  {
    number: '03',
    id: 'geodesia',
    title: 'Geodésia',
    description:
      'Parte dos serviços técnicos relacionados à determinação e representação precisa de posições e informações sobre o território.',
    detailedText:
      'Aplicamos critérios geodésicos para determinar posições com rigor técnico e referenciamento espacial consistente, garantindo confiabilidade aos dados coletados sobre propriedades e empreendimentos.',
    focusNote: 'Referenciamento espacial de alta precisão para base territorial.',
    approxPrice: 'A partir de R$ 1.800',
    priceNote: 'Referência inicial estimada conforme extensão da área e pontos levantados.',
    highlights: [
      'Determinação rigorosa de pontos e coordenadas',
      'Referenciamento consistente com bases territoriais',
      'Confiabilidade posicional para registros e projetos',
    ],
  },
  {
    number: '04',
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
    number: '05',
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
    number: '06',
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
    number: '07',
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
    number: '08',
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
      'Cálculos de corte e aterro para terraplenagem e implantação',
      'Base técnica para loteamentos, desmembramentos e projetos de engenharia',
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
      'Visão técnica que conecta dados topográficos, cartográficos e geodésicos às demandas ambientais e agropecuárias.',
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
  'Cartografia',
  'Geodésia',
  'Consultoria Ambiental',
  'Georreferenciamento de Imóveis Rurais e Urbanos',
  'CAR - Cadastro Ambiental Rural',
  'Demarcação de Divisas',
  'Projetos Topográficos',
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
    id: 'topografia-cartografia-geodesia',
    category: 'Cartografia e Geodésia · Conceitos',
    readTime: '4 min de leitura',
    title: 'Topografia, Cartografia e Geodésia: como essas áreas se complementam no seu projeto',
    summary:
      'Entenda o papel de cada disciplina técnica e por que a integração entre medição de campo, posicionamento e representação espacial gera mais segurança.',
    image: cartographyDeskImg,
    imageAlt: 'Plantas topográficas e instrumentos técnicos de cartografia sobre mesa de engenharia',
    paragraphs: [
      'Embora frequentemente citadas em conjunto, topografia, cartografia e geodésia cumprem papéis complementares na representação do território.',
      'A geodésia fornece a referência de posição precisa sobre a superfície terrestre; a topografia realiza o levantamento detalhado das características locais do terreno; e a cartografia organiza e traduz esses dados em mapas e plantas compreensíveis.',
      'Quando essas três frentes atuam de forma integrada, o cliente recebe informações espaciais coerentes, organizadas e prontas para orientar decisões técnicas ou administrativas.',
    ],
    keyTakeaways: [
      'Integração entre precisão de posicionamento e clareza na representação gráfica',
      'Dados organizados para fácil leitura por técnicos e proprietários',
      'Continuidade técnica entre o trabalho de campo e os documentos entregues',
    ],
    relatedService: 'Cartografia',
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
