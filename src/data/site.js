// Dados centrais do site.
export const WHATSAPP_NUMBER = '5531992949567' // formato: código do país + DDD + número, sem espaços ou símbolos
export const PHONE_DISPLAY = '+54 (11) 6189-9673'
export const CONTACT_EMAIL = 'infor@travelsantur.com'
export const INSTAGRAM_URL = 'https://www.instagram.com/travelsantur/'
export const FACEBOOK_URL = 'https://www.facebook.com/Travel.Santur'
export const ADDRESS = 'Florida 681, local 25, Buenos Aires, Argentina'
export const BUSINESS_HOURS = 'Segunda a sexta, das 9h às 18h (horário de Buenos Aires)'
export const MAP_EMBED_SRC =
  'https://www.google.com/maps?q=Florida+681,+Buenos+Aires,+Argentina&output=embed'

export function waLink(message) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

// Taxa de transporte para quem está hospedado em Palermo ou fora do centro.
// Cobrada por passageiro (adultos + crianças; bebês de colo não pagam) e só nos
// serviços que incluem transporte. Para mudar o valor, altere aqui.
export const TAXA_FORA_CENTRO = { valor: 15, moeda: 'USD' }

// Catálogo (planilha Google): qual valor da coluna "category" vai para cada seção do site.
// Maiúsculas e acentos não importam. Se a seção não tiver itens PUBLISHED na planilha
// (ou a API estiver fora do ar), o site mostra o conteúdo fixo deste arquivo.
// Itens com categorias que não estão aqui aparecem na seção Passeios.
export const CATEGORIAS_SECOES = {
  passeios: ['Passeios', 'Passeio', 'Tour', 'Tours', 'Excursão', 'Excursões', 'Show de Tango'],
  brasil: ['Brasil', 'Nacional'],
  cruzeiros: ['Cruzeiros', 'Cruzeiro'],
  internacional: ['Internacional', 'Internacionais'],
}

export const NAV_LINKS = [
  { label: 'Buenos Aires', href: '#buenos-aires' },
  { label: 'Passeios', href: '#passeios' },
  { label: 'Brasil', href: '#brasil' },
  { label: 'Cruzeiros', href: '#cruzeiros' },
  { label: 'Internacional', href: '#internacional' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#orcamento' },
]

export const TOURS = [
  {
    title: 'City Tour',
    theme: 'obelisco',
    description:
      'Conheça os pontos mais icônicos de Buenos Aires: Casa Rosada, Congresso, La Boca e Recoleta com guia em português.',
  },
  {
    title: 'Tigre Premium',
    theme: 'tigre',
    description:
      'Um dia inteiro no Delta do Tigre com passeio de barco, mercado de frutos e paisagens deslumbrantes.',
  },
  {
    title: 'Delta do Tigre',
    theme: 'tigre',
    description:
      'Navegue pelos rios e canais do Delta conhecendo casas de veraneio e a natureza exuberante da região.',
  },
  {
    title: 'Show de Tango',
    theme: 'tango',
    description:
      'Uma noite inesquecível com jantar, show e toda a paixão do tango argentino em sua essência.',
  },
  {
    title: 'Tango Porteño',
    theme: 'tango',
    description:
      'Um dos shows mais tradicionais da cidade — elegância, técnica e talento em cada movimento.',
  },
  {
    title: 'Palacio Tango',
    theme: 'tango',
    description:
      'Espetáculo intimista em um palacete histórico, com jantar de alta gastronomia portenha.',
  },
  {
    title: 'Madero Tango',
    theme: 'tango',
    description:
      'Show premiado à beira do Puerto Madero, com orquestra ao vivo e bailarinos de elite.',
  },
  {
    title: 'Señor Tango',
    theme: 'tango',
    description:
      'Um dos maiores e mais completos shows da cidade, em um teatro grandioso repleto de efeitos especiais.',
  },
  {
    title: 'Michelangelo',
    theme: 'tango',
    description:
      'Tradição desde 1955 no coração de San Telmo — tango clássico com jantar típico argentino.',
  },
  {
    title: 'Homero Manzi',
    theme: 'tango',
    description:
      'Um café histórico e boêmio, palco de grandes nomes do tango em uma atmosfera única.',
  },
  {
    title: 'La Ventana',
    theme: 'tango',
    description:
      'Show vibrante em San Telmo, com folclore, tango e toda a energia da cultura argentina.',
  },
  {
    title: 'Campanópolis',
    theme: 'campanopolis',
    description:
      'Vila medieval cenográfica nos arredores de Buenos Aires — cenário perfeito para um passeio diferente.',
  },
  {
    title: 'Colonia del Sacramento',
    theme: 'colonia',
    description:
      'Cidade histórica no Uruguai, Patrimônio da Humanidade, a poucas horas de barco de Buenos Aires.',
  },
  {
    title: 'Montevidéu',
    theme: 'montevideo',
    description:
      'Conheça a capital uruguaia: praias urbanas, gastronomia de primeira e um charme tranquilo.',
  },
  {
    title: 'Vinícolas',
    theme: 'vinicolas',
    description:
      'Um dia dedicado aos grandes vinhos argentinos, com degustações em vinícolas de tradição.',
  },
]

export const BRASIL_DESTINOS = [
  { title: 'Rio de Janeiro', theme: 'rio', description: 'Cristo Redentor, Copacabana e a energia da Cidade Maravilhosa.' },
  { title: 'Búzios', theme: 'buzios', description: 'Charme, praias paradisíacas e o glamour da península mais famosa do RJ.' },
  { title: 'Maragogi', theme: 'maragogi', description: 'As piscinas naturais mais azuis do Brasil, o Caribe brasileiro.' },
  { title: 'Maceió', theme: 'maceio', description: 'Águas cristalinas e falésias deslumbrantes no litoral alagoano.' },
  { title: 'Porto de Galinhas', theme: 'porto-de-galinhas', description: 'Piscinas naturais, jangadas e o melhor do litoral pernambucano.' },
  { title: 'Morro de São Paulo', theme: 'morro-sp', description: 'Sem carros, sem pressa — só natureza e praias intocadas na Bahia.' },
  { title: 'Balneário Camboriú', theme: 'balneario', description: 'A "Dubai brasileira": praia urbana, vida noturna e muito conforto.' },
  { title: 'Florianópolis', theme: 'floripa', description: 'A Ilha da Magia — mais de 40 praias entre dunas e lagoas.' },
]

export const CRUZEIROS = [
  { title: 'Costa Favolosa', description: 'Elegância italiana no mar: estrutura completa, entretenimento e gastronomia premiada.' },
  { title: 'Costa Pacífica', description: 'Conforto e sofisticação navegando por destinos incríveis com toda a família.' },
  { title: 'Cruzeiros pelo Brasil', description: 'Rotas pelo litoral brasileiro com paradas em Santos, Ilhabela, Búzios e mais.' },
  { title: 'Cruzeiros Internacionais', description: 'Caribe, Mediterrâneo e outros roteiros dos sonhos a bordo dos melhores navios.' },
]

export const INTERNACIONAL = [
  { title: 'Disney', description: 'A magia de Orlando para toda a família, com roteiros sob medida.' },
  { title: 'Miami', description: 'Praias, compras e muita diversão na cidade mais vibrante da Flórida.' },
  { title: 'Caribe', description: 'Águas turquesa e resorts all-inclusive para relaxar sem preocupação.' },
  { title: 'Chile', description: 'Dos vinhedos aos Andes nevados — natureza e sofisticação lado a lado.' },
  { title: 'Uruguai', description: 'Punta del Este, Montevidéu e Colonia a poucas horas de distância.' },
  { title: 'Outros Destinos', description: 'Quer conhecer outro lugar? Montamos o roteiro perfeito para você.' },
]

export const DIFERENCIAIS = [
  { title: 'Atendimento personalizado', description: 'Cada roteiro é montado sob medida para o seu perfil de viagem.' },
  { title: 'Especialistas em Buenos Aires', description: 'Conhecemos a cidade como poucos — dicas e experiências reais.' },
  { title: 'Atendimento em Português', description: 'Do primeiro contato ao pós-viagem, tudo no seu idioma.' },
  { title: 'Suporte antes, durante e depois', description: 'Você nunca está sozinho — estamos com você em cada etapa.' },
  { title: 'Pacotes completos', description: 'Aéreo, hotel, traslados e passeios organizados em um só lugar.' },
  { title: 'Passeios exclusivos', description: 'Experiências selecionadas que fogem do óbvio turístico.' },
  { title: 'Formas de pagamento facilitadas', description: 'Parcelamos sua viagem para caber no seu bolso.' },
  { title: 'Segurança e confiança', description: 'Anos de experiência cuidando de viagens inesquecíveis.' },
]

export const POR_QUE_ESCOLHER = [
  { title: 'Experiência', description: 'Anos de estrada organizando viagens memoráveis pela Argentina, Brasil e o mundo.' },
  { title: 'Atendimento Humano', description: 'Pessoas reais cuidando da sua viagem — nada de robôs ou respostas automáticas.' },
  { title: 'Preços Competitivos', description: 'Parcerias estratégicas que garantem o melhor custo-benefício para você.' },
  { title: 'Viagens Personalizadas', description: 'Cada roteiro é único, pensado para o seu estilo e para o seu orçamento.' },
  { title: 'Suporte Rápido', description: 'Dúvidas resolvidas em minutos, direto no WhatsApp, sem burocracia.' },
  { title: 'Especialistas Locais', description: 'Equipe presente em Buenos Aires, com conhecimento de quem vive a cidade.' },
]

export const DEPOIMENTOS = [
  {
    name: 'Fernanda Alves',
    location: 'São Paulo, SP',
    rating: 5,
    text: 'Viagem perfeita para Buenos Aires! A Travel Santur cuidou de cada detalhe, do traslado ao show de tango. Atendimento em português fez toda a diferença.',
  },
  {
    name: 'Rodrigo e Camila',
    location: 'Lua de mel • Belo Horizonte, MG',
    rating: 5,
    text: 'Nossa lua de mel foi impecável. Roteiro personalizado, hotel maravilhoso e suporte 24h durante toda a viagem. Recomendamos de olhos fechados.',
  },
  {
    name: 'Marcos Pereira',
    location: 'Curitiba, PR',
    rating: 5,
    text: 'Fizemos o pacote Buenos Aires Completa com a família toda. Passeio ao Tigre e o city tour foram os pontos altos. Equipe super atenciosa do início ao fim.',
  },
  {
    name: 'Juliana Costa',
    location: 'Rio de Janeiro, RJ',
    rating: 5,
    text: 'Já viajei com várias agências, mas o atendimento da Travel Santur é diferenciado. Respondem rápido no WhatsApp e realmente se importam com a experiência.',
  },
  {
    name: 'Grupo de Amigas',
    location: 'Porto Alegre, RS',
    rating: 5,
    text: 'Fomos um grupo de 6 amigas para Buenos Aires e foi incrível! Passeios exclusivos, ótimas dicas de gastronomia e zero preocupação com logística.',
  },
  {
    name: 'André Santos',
    location: 'Florianópolis, SC',
    rating: 5,
    text: 'Contratamos o cruzeiro pela Costa Favolosa e foi uma experiência sensacional. Preço justo e atendimento atencioso do orçamento até o embarque.',
  },
]

export const DESTINOS_FORM = [
  'Buenos Aires',
  'Rio de Janeiro',
  'Búzios',
  'Cruzeiro',
  'Disney / Miami',
  'Caribe',
  'Chile',
  'Uruguai',
  'Outro destino',
]
