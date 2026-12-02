import heroParanaImg from '../assets/images/hero_topografia_parana_1796224615061.jpg';
import fieldGnssImg from '../assets/images/campo_levantamento_terreno_1796224615527.jpg';
import cartographyDeskImg from '../assets/images/cartografia_plantas_tecnicas_1796224615613.jpg';
import ruralEnvironmentImg from '../assets/images/consultoria_agro_ambiental_1796224616773.jpg';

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
  id: 'topografia' | 'cartografia' | 'geodesia' | 'consultoria';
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
    title: 'Consultoria Ambiental e Agro',
    description:
      'Suporte técnico relacionado a demandas ambientais e atividades agrícolas e pecuárias, alinhado às exigências de cada propriedade.',
    detailedText:
      'Unimos o olhar técnico sobre o território às demandas do meio ambiente e da produção agropecuária, orientando produtores, proprietários e empresas na organização das informações da propriedade.',
    focusNote: 'Apoio técnico para atividades do campo e demandas ambientais.',
    approxPrice: 'A partir de R$ 1.100',
    priceNote: 'Referência inicial estimada para análise e orientação técnica conforme o imóvel.',
    highlights: [
      'Orientação técnica voltada a atividades agrícolas e pecuárias',
      'Suporte em demandas relacionadas ao meio ambiente',
      'Integração entre planejamento territorial e uso do solo',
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
  'Consultoria Ambiental e Agro',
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
    image: fieldGnssImg,
    imageAlt: 'Equipamento GNSS de precisão utilizado em levantamento topográfico de campo',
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
    category: 'Consultoria Ambiental e Agro · Campo',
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
    relatedService: 'Consultoria Ambiental e Agro',
  },
];

export const ASSETS = {
  heroParana: heroParanaImg,
  fieldGnss: fieldGnssImg,
  cartographyDesk: cartographyDeskImg,
  ruralEnvironment: ruralEnvironmentImg,
} as const;
