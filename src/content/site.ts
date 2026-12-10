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
  { href: "#cat-sitting", label: "Cat sitting" },
  { href: "#servicos", label: "Serviços" },
  { href: "#depoimentos", label: "Depoimentos" },
] as const;

export const navMobile = [
  ...nav.slice(0, 4),
  { href: "#agendamento", label: "Como agendar" },
  nav[4],
  { href: "#duvidas", label: "Dúvidas" },
] as const;

export type Who = "vet" | "care" | "both";

export const services = [
  { id: "Consulta Clínica Domiciliar", label: "Consulta clínica", desc: "Avaliação física completa no ambiente dele, com manejo Cat Friendly.", who: "vet" },
  { id: "Medicina Preventiva / Check-up", label: "Medicina preventiva", desc: "Check-ups periódicos para acompanhar cada fase da vida do seu gato.", who: "vet" },
  { id: "Vacinação Domiciliar", label: "Vacinação", desc: "Vacinas importadas com protocolo individualizado.", who: "vet" },
  { id: "Acompanhamento de Paciente Crônico", label: "Pacientes crônicos", desc: "Manejo e tratamentos periódicos para acompanhar seu felino de perto.", who: "vet" },
  { id: "Coleta de Exames Domiciliares", label: "Coleta de exames", desc: "Coleta durante a consulta, analisada por laboratórios parceiros.", who: "vet" },
  { id: "Administração Medicamentosa", label: "Administração de medicamentos", desc: "Via oral, colírios, subcutâneas e fluidoterapia, sem traumas.", who: "both" },
  { id: "Cat Sitting com Olhar Clínico", label: "Cat sitting com olhar clínico", desc: "Visitas diárias enquanto você viaja, com todo o suporte que ele precisar.", who: "care" },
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
    role: "Cat sitting · Auxiliar veterinária",
    name: "Giovana Madureira",
    photoNote: "Foto da Giovana",
    bio: "No último ano de medicina veterinária e com vivência constante em rotinas felinas, a Giovana cuida do seu gato enquanto você viaja ou trabalha. Diferente de um cuidador comum, ela percebe mudanças sutis de apetite, fezes ou postura com olhar técnico.",
    points: ["Medicações e colírios com segurança", "Relatos diários com fotos e vídeos", "Higiene, alimentação e enriquecimento ambiental"],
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
  { value: "Tarde (somente Cat Sitter - 13h às 17h)", label: "Tarde, só cat sitting (13h às 17h)" },
  { value: "Noite (20h)", label: "Noite (20h)" },
] as const;

export const testimonials = [
  { quote: "Amei o atendimento da Dra. Gabriella e da Giovana! Meu gatinho ficou muito mais tranquilo sendo atendido em casa, e as duas foram extremamente carinhosas, pacientes e profissionais.", name: "Julia", detail: "tutora do Mike, Jardim Maia" },
  { quote: "Muito obrigada Giovana, você é incrível. Agradeço por tanto carinho e cuidado com as meninas. Obrigada por nos manter sempre atualizados.", name: "Lucas", detail: "tutor da Kalice e da Lady, Centro" },
  { quote: "Obrigada Dra. Gabi, você sempre foi muito querida e maravilhosa com meus gatinhos! Sempre muito cuidadosa ao interagir com eles.", name: "Julia", detail: "tutora da Bebel e do Marquinhos, Vila Rio" },
] as const;

export const faq = [
  { q: "Como funciona a consulta veterinária em casa?", a: "A Dra. Gabriella vai até o seu endereço no horário marcado e conduz a consulta no ritmo do gato, onde ele se sentir mais confortável, sem contenção inadequada." },
  { q: "E se o meu gato for arisco ou tiver medo de estranhos?", a: "Somos treinadas no manejo Cat Friendly. Não usamos força nem imobilizações agressivas: usamos aproximação progressiva, petiscos e feromônios sintéticos para que ele entenda que está seguro." },
  { q: "Como funciona o cat sitting durante viagens?", a: "A Giovana visita sua casa todos os dias: limpa as caixas de areia, troca a água, serve a ração nos horários habituais, medica se necessário e brinca com ele. A cada visita você recebe fotos e vídeos." },
  { q: "Quais regiões vocês atendem?", a: "Guarulhos é nossa rota prioritária (Bosque Maia, Centro, Vila Augusta, Macedo, Cecap, Vila Galvão, Gopoúva, Picanço e outros). Zona Norte e Zona Leste de São Paulo são atendidas sob consulta de rota pelo WhatsApp." },
  { q: "Quais formas de pagamento vocês aceitam?", a: "Pix, cartões de crédito e débito. Para pacotes de cat sitting prolongado ou acompanhamento contínuo, consulte condições." },
] as const;
