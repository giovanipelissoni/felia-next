/**
 * Conteúdo da landing page da FELIA.
 * Para trocar textos, serviços, bairros ou contatos, edite só este arquivo.
 */

// Número real da FELIA (só dígitos, com DDI 55 e DDD). O link wa.me/<número>?text= é o que
// permite levar a ficha preenchida; o link curto wa.me/message/... não aceita texto pronto.
export const WHATSAPP_NUMBER = "5511947626501";
export const WHATSAPP_DISPLAY = "(11) 94762-6501";
export const INSTAGRAM = { handle: "@feliapetcare", url: "https://instagram.com/feliapetcare" };
export const EMAIL = "feliaspetcare@gmail.com";

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export type Who = "vet" | "care" | "both";

export const services = [
  { id: "Consulta Clínica Domiciliar", label: "Consulta clínica", desc: "Avaliação física completa no ambiente dele, com manejo Cat Friendly.", who: "vet" },
  { id: "Medicina Preventiva / Check-up", label: "Medicina preventiva", desc: "Check-ups periódicos para acompanhar cada fase da vida do seu gato.", who: "vet" },
  { id: "Vacinação Domiciliar", label: "Vacinação", desc: "Vacinas importadas com protocolo individualizado.", who: "vet" },
  { id: "Acompanhamento de Paciente Crônico", label: "Pacientes crônicos", desc: "Manejo e tratamentos periódicos para acompanhar seu felino de perto.", who: "vet" },
  { id: "Coleta de Exames Domiciliares", label: "Coleta de exames", desc: "Coleta durante a consulta, analisada por laboratórios parceiros.", who: "vet" },
  { id: "Administração Medicamentosa", label: "Administração de medicamentos", desc: "Via oral, colírios, subcutâneas e fluidoterapia, sem traumas.", who: "both" },
  { id: "Orientação Comportamental / Manejo", label: "Orientação para tutores", desc: "Enriquecimento ambiental, introdução de novos gatos e bem-estar.", who: "both" },
  { id: "Consultoria Online", label: "Consultoria online", desc: "Suporte por videochamada, com flexibilidade e agilidade.", who: "vet" },
] as const satisfies readonly { id: string; label: string; desc: string; who: Who }[];

export type ServiceId = (typeof services)[number]["id"];

/**
 * Textos da seção "Nossos serviços" (src/components/deploy/services.tsx). O primeiro serviço
 * de `services` vira o cartão grande em destaque e o último, a faixa larga.
 */
export const servicesUi = {
  eyebrow: "Nossos serviços",
  title: "Do check-up ao acompanhamento contínuo.",
  lead: "Toque em um serviço para começar o agendamento já com ele selecionado.",
  cta: "Agendar este serviço",
  featuredBadge: "Comece por aqui",
  selectCta: "Selecionar serviço",
  remoteBadge: "Atendimento à distância",
  remoteCta: "Agendar online",
} as const;

export const team = [
  {
    initials: "GP",
    tone: "aqua",
    role: "Medicina veterinária · CRMV ativo",
    name: "M.V. Gabriella Paiva",
    photoNote: "Foto da Dra. Gabriella",
    bio: "Médica veterinária especializada em felinos, com 4 anos de atuação em clínica exclusiva para gatos e formação continuada em pós-graduação, congressos e cursos. Aplica os protocolos da ISFM e conduz cada exame com paciência, priorizando tratamentos minimamente invasivos.",
    points: ["Consultas, vacinas e check-ups preventivos", "Acompanhamento de doenças crônicas", "Prescrições individualizadas"],
  },
  {
    initials: "GM",
    tone: "blush",
    role: "Pós-graduanda em medicina felina",
    name: "Giovana Madureira",
    photoNote: "Foto da Giovana",
    bio: "A Giovana está na reta final da graduação em medicina veterinária, com todos os estágios obrigatórios e complementares já concluídos, e já cursa a pós-graduação em medicina felina. Atua há anos com gatos e traz esse olhar técnico para cada atendimento: percebe mudanças sutis de apetite, comportamento ou postura antes que virem problema.",
    points: ["Medicamentos, colírios e fluidoterapia sem estresse", "Manejo Cat Friendly, sem contenção agressiva", "Orientação sobre enriquecimento ambiental e bem-estar"],
  },
] as const;

/** Seção "Sobre nós" (src/components/deploy/about.tsx). */
export const aboutUi = {
  eyebrow: "Sobre nós",
  title: "Duas profissionais, um só cuidado.",
  lead: "A FELIA leva a medicina felina até a sua casa, com duas profissionais dedicadas só a gatos: uma médica veterinária especializada e uma pós-graduanda em medicina felina.",
  quote: "Seu gato atendido por quem realmente entende de saúde felina, no lugar onde ele se sente seguro.",
  duoCaption: "Dra. Gabriella e Giovana",
  /** Faixa curta de credenciais abaixo da citação: só fatos que já estão em `team`. */
  credentials: ["CRMV ativo", "Protocolos da ISFM", "Manejo Cat Friendly", "4 anos em clínica só de gatos"],
  credentialsLabel: "Credenciais da equipe",
} as const;

/** Seção "Por que atendimento em casa?" (src/components/deploy/vet-at-home.tsx). */
export const vetAtHomeUi = {
  titleLead: "Por que atendimento",
  titleAccent: "em casa?",
  lead: "Cada detalhe da visita existe para proteger o bem-estar do seu gato e tornar o exame mais tranquilo e fiel.",
  photoAlt: "Dois gatos, um escaminha e um laranja, dormindo abraçados no sofá de casa",
  cta: "Agendar consulta em casa",
} as const;

export const vetObjections = [
  {
    id: "caixa",
    answerTitle: "Sem caixa, sem carro e sem trauma",
    answerText:
      "Não precisa forçar seu gato para dentro da caixa nem enfrentar trânsito. A consulta acontece no sofá, na cama ou onde ele escolher ficar.",
  },
  {
    id: "latidos",
    answerTitle: "Ambiente calmo e 100% dele",
    answerText:
      "Sem sala de espera, sem cães e sem cheiros estranhos. No território dele, o manejo Cat Friendly começa com o felino relaxado.",
  },
  {
    id: "diagnostico",
    answerTitle: "Diagnóstico até mais fiel",
    answerText:
      "O estresse altera exames e faz o gato esconder dor. Tranquilo, ele mostra como realmente está, com avaliação física completa, vacinas e coleta na própria visita.",
  },
  {
    id: "rotina",
    answerTitle: "Tempo sem pressa e olhar para a casa",
    answerText:
      "Observamos comedouro, caixa de areia, esconderijos e comportamento no ambiente real, detalhes decisivos que a mesa clínica não vê.",
  },
] as const;

/**
 * Seção "Como é uma consulta em casa" (src/components/deploy/consult-scroll.tsx).
 * RASCUNHO: validar as etapas com a Dra. Gabriella antes de publicar.
 */
export const consultation = {
  eyebrow: "Como é uma consulta em casa",
  title: "Do toque da campainha ao plano de cuidados.",
  lead: "Cada etapa respeita o ritmo do seu gato. É assim que a Dra. Gabriella conduz a consulta na sua casa.",
  cta: "Agendar consulta em casa",
  /** Fotos que se alternam ao lado das etapas (a segunda é decorativa na troca). */
  photoAlts: ["Gato tranquilo numa poltrona clara, em casa", "Gato laranja e branco descansando numa manta perto da janela"],
  steps: [
    {
      short: "Chegada",
      title: "Chegamos sem pressa",
      text: "A Dra. Gabriella chega no horário combinado e conversa primeiro com você, enquanto o gato observa de longe, no tempo dele.",
    },
    {
      short: "Aproximação",
      title: "Aproximação Cat Friendly",
      text: "Nada de contenção à força: petiscos, feromônios sintéticos e aproximação progressiva até ele aceitar o toque.",
    },
    {
      short: "Exame",
      title: "Exame onde ele estiver",
      text: "No sofá, na cama ou embaixo da mesa: o exame físico completo acontece no lugar em que ele se sente seguro.",
    },
    {
      short: "Vacina e coleta",
      title: "Vacina e coleta, se precisar",
      text: "Vacinas importadas com protocolo individualizado e coleta de exames na própria consulta, analisados por laboratórios parceiros.",
    },
    {
      short: "Orientações",
      title: "Orientações e próximos passos",
      text: "Você recebe as orientações na hora, com o plano de cuidados, a prescrição quando necessária e a data do próximo retorno.",
    },
  ],
} as const;

/** Textos da seção de agendamento do /mescla: ficha em 3 etapas (src/components/deploy/booking). */
export const bookingUi = {
  eyebrow: "Como agendar",
  title: "Três passos até a visita.",
  lead: "Preencha a ficha, a gente confirma pelo WhatsApp e atende na sua casa.",
  required: "Campos com * são obrigatórios.",
  privacy: "Seus dados são usados somente para este atendimento.",
  submit: "Enviar pré-agendamento",
  whatsappTitle: "Prefere conversar direto?",
  whatsappCta: "Falar no WhatsApp",
  whatsappHello: "Olá! Gostaria de agendar um atendimento para o meu gato.",
  priorityLabel: "Rota prioritária em Guarulhos",
  onRequestLabel: "Sob consulta de rota",
  wizardSteps: [
    { title: "Seus dados", text: "Para a gente falar com você pelo WhatsApp." },
    { title: "Seu gato", text: "Quem vamos atender e do que ele precisa." },
    { title: "Onde e quando", text: "Bairro, data e o melhor período." },
  ],
} as const;

/** Bloco "Atendemos no seu bairro?", no topo do agendamento (booking/coverage-check.tsx). */
export const coverageUi = {
  title: "Atendemos no seu bairro?",
  lead: "Toque no seu bairro e confira antes de preencher a ficha.",
  priority: (n: string) => `${n}: sim, está na nossa rota prioritária em Guarulhos.`,
  priorityNote: "O bairro já vai preenchido na ficha.",
  onRequest: (region: string) => `${region}: atendemos sob consulta de rota.`,
  onRequestNote: "Na ficha, informe o seu bairro e a gente confirma pelo WhatsApp.",
  other: "Conte o seu bairro na ficha: a gente avalia a rota e responde pelo WhatsApp.",
  cta: "Começar a ficha",
} as const;

/** Bairros com rota prioritária em Guarulhos. */
export const priorityNeighborhoods = [
  "Bosque Maia", "Centro", "Vila Augusta", "Macedo", "Vila Galvão",
  "Gopoúva", "Picanço", "Cecap", "Jardim Maia",
] as const;

/** Regiões atendidas sob consulta de rota. */
export const onRequestRegions = [
  { id: "Zona Norte SP", label: "Zona Norte SP", long: "Zona Norte de São Paulo" },
  { id: "Zona Leste SP", label: "Zona Leste SP", long: "Zona Leste de São Paulo" },
  { id: "Outro Bairro", label: "Outro bairro", long: "Outro bairro ou região" },
] as const;

export const cities = [
  "Guarulhos",
  "São Paulo - Zona Norte",
  "São Paulo - Zona Leste",
  "São Paulo - Centro",
  "Outra cidade / região",
] as const;

export const shifts = [
  { value: "Manhã (08h às 11h)", label: "Manhã (08h às 11h)" },
  { value: "Noite (20h)", label: "Noite (20h)" },
] as const;

export const testimonials = [
  { quote: "Amei o atendimento da Dra. Gabriella e da Giovana! Meu gatinho ficou muito mais tranquilo sendo atendido em casa, e as duas foram extremamente carinhosas, pacientes e profissionais.", name: "Julia", detail: "tutora do Mike, Jardim Maia" },
  { quote: "Muito obrigada Giovana, você é incrível. Agradeço por tanto carinho e cuidado com as meninas. Obrigada por nos manter sempre atualizados.", name: "Lucas", detail: "tutor da Kalice e da Lady, Centro" },
  { quote: "Obrigada Dra. Gabi, você sempre foi muito querida e maravilhosa com meus gatinhos! Sempre muito cuidadosa ao interagir com eles.", name: "Julia", detail: "tutora da Bebel e do Marquinhos, Vila Rio" },
] as const;

/** Textos da seção de Depoimentos (as mensagens aparecem como uma conversa). */
export const testimonialsCopy = {
  eyebrow: "O que dizem sobre nós",
  title: "Mensagens que recebemos depois das visitas.",
  lead: "Recados que os tutores mandaram pelo WhatsApp depois das visitas, do jeito que chegaram.",
  chatHeader: "Recados dos tutores",
  cta: "Agendar uma visita",
} as const;

/**
 * Capítulos da página, na ordem em que aparecem. Alimentam o trilho lateral (desktop),
 * a pílula do topo e a gaveta de capítulos (celular). `short` é o nome curto da pílula.
 */
export const chapters = [
  { id: "inicio", label: "Início", short: "Início" },
  { id: "sobre", label: "Sobre nós", short: "Sobre nós" },
  { id: "veterinaria", label: "Por que em casa", short: "Em casa" },
  { id: "consulta", label: "Como é a consulta", short: "Consulta" },
  { id: "depoimentos", label: "Depoimentos", short: "Depoimentos" },
  { id: "servicos", label: "Nossos serviços", short: "Serviços" },
  { id: "agendamento", label: "Agendamento", short: "Agendamento" },
  { id: "duvidas", label: "Dúvidas frequentes", short: "Dúvidas" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];

export const chaptersUi = {
  railLabel: "Capítulos da página",
  drawerTitle: "Capítulos",
  drawerText: "Escolha um capítulo para ir direto até ele.",
  pillLabel: "Abrir capítulos. Capítulo atual:",
  bookCta: "Agendar",
  bookCtaFull: "Agendar atendimento",
} as const;

/** Paisagem em parallax acima da abertura: a logo no alto da montanha e um gatinho curioso espiando. */
export const horizon = {
  label: "FELIA Medicina Felina: um gatinho curioso espiando, com a logo da FELIA no alto da montanha",
} as const;

/** Variante da paisagem (rota /parallax): o gatinho na janela de casa, com o skyline de SP ao fundo. */
export const windowScene = {
  label: "FELIA Medicina Felina: um gatinho curioso na janela de casa, com a cidade de São Paulo ao fundo",
} as const;

/** Variante C da paisagem (rota /parallax/sofa): o gato no encosto do sofá, olhando a janela. */
export const sofaScene = {
  label: "FELIA Medicina Felina: um gato no encosto do sofá olhando pela janela, com a luz do fim da tarde entrando",
} as const;

/** Abertura da página (no estilo "pôster"): petróleo em tela cheia com o título gigante. */
export const poster = {
  heroKicker: "Medicina felina em casa · Guarulhos e SP",
  heroLines: ["Seu gato", "não precisa", "sair de casa."],
  heroText:
    "Consultas, vacinas, exames e acompanhamento com olhar clínico, feitos por uma médica veterinária especializada em felinos e uma pós-graduanda em medicina felina.",
  heroCta: "Agendar atendimento",
  heroWhatsapp: "Falar no WhatsApp",
  /** Mensagem que já vem escrita no WhatsApp ao tocar em "Falar no WhatsApp" da abertura. */
  heroWhatsappHello: "Olá! Vim pelo site da FELIA e gostaria de tirar algumas dúvidas.",
  /** Link escondido para quem navega pelo teclado (aparece ao apertar Tab). */
  skipLink: "Pular para o conteúdo",
} as const;

/**
 * Fechamento + rodapé (no estilo da abertura). A abertura promete ("não precisa sair de
 * casa"); o fechamento convida, sem repetir. A última linha do título vai em itálico rosa.
 */
export const closingUi = {
  kicker: "Pronto para agendar?",
  titleLines: ["No tempo dele,", "no lugar dele,", "do jeito dele."],
  text: "Preencha a ficha, a gente confirma pelo WhatsApp e atende na sua casa.",
  tagline: "Medicina felina em casa, em Guarulhos e São Paulo.",
  hours: ["Consultas: segunda a sexta", "Mediante disponibilidade"],
  credits: "M.V. Gabriella Paiva · Giovana Madureira",
  whatsappHello: "Olá! Gostaria de agendar um atendimento para o meu gato.",
  contactTitle: "Contato",
  hoursTitle: "Horários",
  /** Vem antes do número no link de contato: "WhatsApp (11) 94762-6501". */
  whatsappLabel: "WhatsApp",
  /** Nome no © e descrição da logo para leitores de tela. */
  brand: "FELIA Medicina Felina",
} as const;

/** Textos da seção "Dúvidas frequentes" (src/components/deploy/faq.tsx). As perguntas ficam em `faq`. */
export const faqUi = {
  eyebrow: "Dúvidas frequentes",
  title: "Dúvidas antes de agendar.",
  leadQuestion: "Não encontrou sua pergunta?",
  whatsappCta: "Chame no WhatsApp",
} as const;

export const faq = [
  { q: "Como funciona a consulta veterinária em casa?", a: "A Dra. Gabriella vai até o seu endereço no horário marcado e conduz a consulta no ritmo do gato, onde ele se sentir mais confortável, sem contenção inadequada." },
  { q: "E se o meu gato for arisco ou tiver medo de estranhos?", a: "Somos treinadas no manejo Cat Friendly. Não usamos força nem imobilizações agressivas: usamos aproximação progressiva, petiscos e feromônios sintéticos para que ele entenda que está seguro." },
  { q: "Quais regiões vocês atendem?", a: "Guarulhos é nossa rota prioritária (Bosque Maia, Centro, Vila Augusta, Macedo, Cecap, Vila Galvão, Gopoúva, Picanço e outros). Zona Norte e Zona Leste de São Paulo são atendidas sob consulta de rota pelo WhatsApp." },
  { q: "Quais formas de pagamento vocês aceitam?", a: "Pix, cartões de crédito e débito. Para acompanhamento contínuo, consulte condições." },
] as const;
