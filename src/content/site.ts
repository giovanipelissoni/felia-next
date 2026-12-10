/**
 * Conteúdo da landing page da FELIA.
 * Para trocar textos, serviços, bairros ou contatos, edite só este arquivo.
 */

// TODO: trocar pelo número real (só dígitos, com DDI 55 e DDD).
export const WHATSAPP_NUMBER = "5511999999999";
export const WHATSAPP_DISPLAY = "(11) 99999-9999";
export const INSTAGRAM = { handle: "@feliapetcare", url: "https://instagram.com/feliapetcare" };
export const EMAIL = "feliaspetcare@gmail.com";

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const nav = [
  { href: "#sobre", label: "Sobre nós" },
  { href: "#veterinaria", label: "Veterinária em casa" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#servicos", label: "Serviços" },
  { href: "#duvidas", label: "Dúvidas" },
] as const;

export const navMobile = [
  ...nav.slice(0, 4),
  { href: "#agendamento", label: "Como agendar" },
  nav[4],
] as const;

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

export const reasons = [
  { title: "Sem caixa de transporte", text: "Nada de trânsito nem caixa. A consulta acontece no território dele, onde ele dita o ritmo." },
  { title: "Sem latidos nem cheiros de cães", text: "A sala de espera de uma clínica eleva o estresse do felino. Em casa, o ambiente segue calmo." },
  { title: "Diagnóstico mais fiel", text: "O estresse altera exames e comportamento. Tranquilo, o gato mostra como realmente está." },
  { title: "Tempo e atenção sem pressa", text: "Observamos comedouro, caixa de areia e a rotina da casa, detalhes que a clínica não vê." },
] as const;

export const visitSteps = [
  { title: "Caixa de areia", text: "Limpeza minuciosa a cada visita." },
  { title: "Água e ração", text: "Água fresca e refeições nos horários habituais." },
  { title: "Medicação, se houver", text: "Comprimidos, colírios e aplicações prescritas." },
  { title: "Companhia e brincadeira", text: "Tempo de qualidade e enriquecimento ambiental." },
  { title: "Notícias para você", text: "Fotos e vídeos da rotina dele, todos os dias." },
] as const;

export const bookingSteps = [
  { title: "Preencha a ficha", text: "Leva menos de 1 minuto. Conte sobre seu gato e o serviço que precisa." },
  { title: "Confirmamos pelo WhatsApp", text: "Em poucas horas, com o horário alinhado na agenda da Dra. Gabriella e da Giovana." },
  { title: "Atendemos na sua casa", text: "Com a ficha prévia em mãos, já sabemos o temperamento e o histórico do seu gato." },
] as const;

/**
 * Seção "Como é uma consulta em casa" do /mescla (src/components/deploy/consult-scroll.tsx).
 * RASCUNHO: validar as etapas com a Dra. Gabriella antes de publicar.
 */
export const consultation = {
  eyebrow: "Como é uma consulta em casa",
  title: "Do toque da campainha ao plano de cuidados.",
  lead: "Cada etapa respeita o ritmo do seu gato. É assim que a Dra. Gabriella conduz a consulta na sua casa.",
  cta: "Agendar consulta em casa",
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
    { title: "Seu gato", text: "Quem vamos atender e do que ele precisa." },
    { title: "Onde e quando", text: "Bairro, data e o melhor período." },
    { title: "Seus dados", text: "Para confirmarmos pelo WhatsApp." },
  ],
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

/**
 * Versão "conversa" da landing page (/conversa): a página é um chat em grupo
 * entre o tutor, a Dra. Gabriella e a Giovana. As listas acima são reaproveitadas.
 */
export const chat = {
  title: "FELIA",
  members: "Dra. Gabriella, Giovana e você",
  status: "online · responde em poucas horas",
  tagline: "Medicina felina e cat sitting em casa",
  region: "Guarulhos e São Paulo",
  facts: ["Manejo Cat Friendly", "Protocolos ISFM", "Fotos e relatos a cada visita"],
  hours: ["Consultas: segunda a sexta", "Cat sitting: domingo a domingo"],
  greeting: "Oi! Aqui é a FELIA.",
  headline: { lead: "Cuidado felino no lugar onde seu gato se sente seguro:", accent: "em casa." },
  intro:
    "Consultas, vacinas, exames e cat sitting com olhar clínico, feitos por uma médica veterinária especializada em felinos e uma pós-graduanda em medicina felina, no ritmo do seu gato.",
  heroPhotoCaption: "Consultório de hoje: o sofá da sala.",
  heroCta: "Agendar atendimento",
  heroWhatsapp: "Prefiro conversar no WhatsApp",
  whatsappHello: "Olá! Vim pelo site da FELIA e gostaria de tirar algumas dúvidas.",
  vet: {
    question: "Meu gato fica muito estressado na clínica.",
    reply: "Por isso eu vou até ele. Em casa, a consulta muda:",
  },
  team: {
    question: "E quem vai cuidar dele?",
    reply: "Somos duas, e cada uma cuida de uma parte:",
    quote:
      "Se o seu gato precisar de acompanhamento médico durante as suas férias, ele estará com quem realmente entende de saúde felina.",
  },
  sitting: {
    question: "E quando eu viajar?",
    reply: "Aí entro eu. Visito todos os dias e, em cada visita:",
    reportLabel: "Exemplo de relato do dia",
    report: "Mingau comeu tudo, usou a caixinha e já está na soneca da tarde. Amanhã eu volto às 9h.",
    reportTime: "18:42",
  },
  services: {
    question: "O que vocês atendem?",
    reply: "Toque em um serviço para ele já entrar na sua ficha:",
    who: { vet: "Dra. Gabriella", care: "Giovana", both: "As duas" },
    pick: "Escolher",
  },
  coverage: {
    question: "Vocês atendem no meu bairro?",
    priority: "Guarulhos é a nossa rota prioritária:",
    onRequest: "Zona Norte e Zona Leste de SP, sob consulta de rota:",
    hint: "Toque no seu bairro para preencher a ficha.",
  },
  testimonials: { divider: "Mensagens de tutores", forwarded: "Encaminhada" },
  faq: {
    question: "Tenho mais algumas dúvidas.",
    reply: "Estas são as que mais recebemos. Toque para abrir:",
  },
  booking: {
    question: "Quero agendar!",
    reply: "Que bom! Funciona assim:",
  },
  typing: "FELIA está esperando a sua mensagem",
  composer: "Escreva para nós no WhatsApp…",
  composerCta: "Agendar",
  outro: "A conversa continua no WhatsApp",
  quickReplies: [
    { href: "#veterinaria", label: "Veterinária em casa" },
    { href: "#sobre", label: "Quem são vocês?" },
    { href: "#cat-sitting", label: "Cat sitting" },
    { href: "#servicos", label: "Serviços" },
    { href: "#bairros", label: "Meu bairro" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#duvidas", label: "Dúvidas" },
  ],
} as const;

/** Versão "pôster" da landing page (/poster): painéis de cor em tela cheia. */
export const poster = {
  heroKicker: "Medicina felina em casa · Guarulhos e SP",
  heroLines: ["Seu gato", "não precisa", "sair de casa."],
  heroText:
    "Consultas, vacinas, exames e acompanhamento com olhar clínico, feitos por uma médica veterinária especializada em felinos e uma pós-graduanda em medicina felina.",
  heroCta: "Agendar atendimento",
  heroWhatsapp: "Falar no WhatsApp",
  vetKicker: "Veterinária em casa",
  vetTitle: "Sem caixa. Sem trânsito. Sem latidos.",
  teamKicker: "Quem cuida",
  teamTitle: "Duas pessoas. Um olhar felino.",
  sittingKicker: "Cat sitting",
  sittingTitle: "Você viaja. Ele fica em casa.",
  sittingNote: "Fotos e vídeos todos os dias.",
  servicesKicker: "Serviços",
  servicesTitle: "Tudo o que ele precisa, no sofá dele.",
  servicesPick: "Agendar",
  coverageKicker: "Onde atendemos",
  coverageTitle: "Guarulhos todo dia. São Paulo sob consulta.",
  testimonialsKicker: "Tutores",
  faqKicker: "Dúvidas",
  faqTitle: "Perguntas que sempre recebemos.",
  bookingKicker: "Agendamento",
  bookingTitle: "Vamos marcar?",
} as const;

/** Versão "um dia de visita" (/visita): a página é a linha do tempo de um dia. */
export const visit = {
  heroKicker: "Medicina felina & cat sitting · Guarulhos e SP",
  heroTitle: "Um dia de cuidado,",
  heroAccent: "sem sair de casa.",
  heroText:
    "Acompanhe, hora a hora, como é um dia de atendimento da FELIA: a consulta no sofá, a visita de cat sitting e o relato no fim da tarde.",
  heroCta: "Agendar atendimento",
  heroScroll: "Começar o dia",
  stops: {
    arrival: {
      time: "09:00",
      title: "Chegada. Nada de caixa de transporte.",
      text: "A campainha toca devagar. Quem se desloca somos nós, e o gato continua no território dele.",
    },
    consult: {
      time: "09:20",
      title: "A consulta acontece no sofá.",
      text: "A Dra. Gabriella examina no ritmo dele, onde ele escolher ficar.",
    },
    services: {
      time: "10:30",
      title: "Exames, vacinas e próximos passos.",
      text: "Tudo o que dá para fazer em casa. Toque em um serviço para já deixá-lo na ficha.",
      pick: "Escolher",
    },
    sitting: {
      time: "13:00",
      title: "Enquanto você viaja, a Giovana chega.",
      text: "Uma visita por dia, com olhar técnico para mudanças de apetite, fezes ou postura.",
    },
    report: {
      time: "18:00",
      title: "O relato chega no seu celular.",
      text: "Mingau comeu tudo, usou a caixinha e já está na soneca da tarde. Amanhã eu volto às 9h.",
      from: "Giovana · cat sitting",
      testimonialsLabel: "O que os tutores respondem",
    },
    coverage: {
      time: "19:00",
      title: "A rota do dia.",
      text: "Guarulhos todos os dias. Zona Norte e Zona Leste de SP sob consulta.",
    },
    faq: { time: "20:00", title: "As perguntas de sempre." },
    booking: { time: "Amanhã", title: "O próximo dia pode ser o do seu gato." },
  },
} as const;

export const faq = [
  { q: "Como funciona a consulta veterinária em casa?", a: "A Dra. Gabriella vai até o seu endereço no horário marcado e conduz a consulta no ritmo do gato, onde ele se sentir mais confortável, sem contenção inadequada." },
  { q: "E se o meu gato for arisco ou tiver medo de estranhos?", a: "Somos treinadas no manejo Cat Friendly. Não usamos força nem imobilizações agressivas: usamos aproximação progressiva, petiscos e feromônios sintéticos para que ele entenda que está seguro." },
  { q: "Quais regiões vocês atendem?", a: "Guarulhos é nossa rota prioritária (Bosque Maia, Centro, Vila Augusta, Macedo, Cecap, Vila Galvão, Gopoúva, Picanço e outros). Zona Norte e Zona Leste de São Paulo são atendidas sob consulta de rota pelo WhatsApp." },
  { q: "Quais formas de pagamento vocês aceitam?", a: "Pix, cartões de crédito e débito. Para acompanhamento contínuo, consulte condições." },
] as const;
