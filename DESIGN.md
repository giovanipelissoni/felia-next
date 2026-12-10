# Design System: FELIA — Medicina Felina & Cat Sitting em Domicílio

## 1. Visual Theme & Atmosphere
Uma interface editorial acolhedora, calma e clinicamente confiável — como uma revista independente de bem-estar felino encontrando o rigor silencioso de uma clínica boutique em casa. Inspirada no calor tátil, respiro e tipografia serifa contemporânea de **stambonilashes.com.br** combinados à disciplina de contraste, linhas estruturais de 1px, micro-rótulos monoespaçados e alternância rítmica de superfícies claras e escuras de **2hagenciadigital.com.br**, sempre preservando a alma visual da marca FELIA.

A página não se comporta como um "template genérico de clínica veterinária" cheio de ícones fofos, caixas coloridas ou ruído promocional. Ela transmite o próprio método *Cat Friendly* (ISFM): ritmo sem pressa, superfícies de papel quente que acolhem o olhar, contraste profundo que comunica segurança médica, e fotografia autoral de gatos relaxados no ambiente doméstico.

- **Densidade:** `4 / 10` — *Editorial Airy / Daily App Balanced* (margens generosas, respiro generoso entre seções, zero aglomeração visual).
- **Variância de Layout:** `7 / 10` — *Offset Asymmetric* (Hero assimétrico, splits editoriais 45/55 e 40/60, depoimento destaque assimétrico, listas com divisórias de 1px no lugar de grades genéricas).
- **Intensidade de Movimento:** `6 / 10` — *Fluid Spring Physics* (transições físicas suaves com curva de mola orgânica, revelações em cascata sutis, zero animações frenéticas ou intrusivas).
- **Idioma da Interface:** Português do Brasil (`pt-BR`).

---

## 2. Color Palette & Roles

Paleta calibrada a partir da identidade oficial da FELIA, refinada para um sistema editorial coeso com **uma única cor de destaque interativa (accent)** de saturação controlada (`46%`, abaixo do teto de `80%`), superfícies neutras quentes de papel e tinta petróleo profunda — **sem preto puro (`#000000`)**, **sem gradientes neon** e **sem mistura incoerente de cinzas frios e quentes**.

### Superfícies & Neutros Calmos
- **Warm Linen Canvas** (`#FAF8F4`) — Superfície principal de fundo da página. Tom de papel fino aquecido que substitui o branco clínico estéril e acolhe a leitura prolongada.
- **Pure Porcelain Surface** (`#FFFFFF`) — Superfície de elevação seletiva, reservada exclusivamente para containers com função clara de foco: a Ficha de Pré-Agendamento, o seletor de cobertura de bairros, o painel "Como é uma visita" e os cards secundários de depoimento.
- **Soft Sand Wash** (`#F2EFE9`) — Superfície alternada de ritmo editorial, usada em faixas de respiro como Dúvidas Frequentes (FAQ) e divisões sutis de contexto.
- **Blush Paper Tint** (`#FAF0F2`) — Lavagem de papel rosado de baixíssima saturação derivada do blush oficial da marca, usada apenas para diferenciar a atmosfera afetiva da seção **Cat Sitting** e do depoimento em destaque.
- **Pale Sea Glass** (`#ECF4F4`) — Lavagem mineral ultra-suave derivada do verde-água oficial da marca, usada exclusivamente na faixa de **Como Agendar & Cobertura** e no retrato clínico da Dra. Gabriella.

### Tintas & Estrutura
- **Deep Petrol Ink** (`#183240`) — Tinta principal para títulos editoriais, textos de maior ênfase e fundo escuro de autoridade nas seções **Veterinária a Domicílio** e **Rodapé**. Substitui totalmente o preto puro.
- **Muted Slate Ink** (`#526774`) — Texto secundário, parágrafos descritivos, legendas e metadados. Mantém contraste WCAG AA sobre `#FAF8F4`, `#FFFFFF` e `#F2EFE9`.
- **Whisper Petrol Line** (`rgba(40, 83, 107, 0.14)`) — Linhas estruturais de `1px` usadas em divisórias horizontais de listas (Serviços, FAQ, Veterinária em Casa) e bordas sutis de containers.
- **Soft Input Border** (`#D5DCE0`) — Borda em repouso para campos de formulário e seletores.

### Cor de Destaque Única (Primary Accent)
- **Felia Petrol** (`#28536B`) — **Único accent interativo do sistema** (saturação `46%`). Usado em botões primários (CTAs de agendamento), estados ativos de filtros/bairros, anéis de foco (`focus-visible`), links interativos e faixa de CTA final.
- **Felia Petrol Hover** (`#1E4155`) — Estado de hover/pressão tátil do accent primário.

### Tinta Editorial de Assinatura & Estados Semânticos
- **Dusty Rose Editorial** (`#A4506A`) — Tinta tipográfica secundária (saturação `34%`, contraste WCAG AA). **Nunca usada como botão competidor nem bloco saturado**; reservada exclusivamente para ênfases editoriais em itálico no título principal (*em casa.*), eyebrows sobre fundo claro e numeradores sutis da lista de serviços.
- **Pale Aqua Ink** (`#A8DADC`) — Tinta clara sobre fundo escuro (`#183240`), usada apenas em eyebrows, índices numéricos (`01`–`04`) e títulos de coluna do rodapé.
- **Terracotta Alert** (`#B3261E`) — Mensagens de validação inline nos campos obrigatórios da ficha de pré-agendamento.

---

## 3. Typography Rules

Combinação editorial inspirada diretamente no diálogo entre serifa expressiva contemporânea (`stambonilashes.com.br`), sans geométrica acolhedora (identidade FELIA) e precisão monoespaçada para índices e metadados (`2hagenciadigital.com.br`).

- **Display / Headlines:** `Instrument Serif` (pesos `400` regular e `400` italic).
  - *Caráter:* Elegante, editorial, orgânico e contemporâneo — substitui `Cormorant Garamond`.
  - *Escala controlada (não gritante):*
    - Hero H1: `clamp(2.75rem, 1.8rem + 3.6vw, 4.75rem)`, `line-height: 1.02`, `letter-spacing: -0.02em`.
    - Títulos de Seção (H2): `clamp(2.125rem, 1.5rem + 2.2vw, 3.25rem)`, `line-height: 1.06`, `letter-spacing: -0.015em`.
    - Subtítulos / Nomes / Itens (H3): `1.5rem` a `1.875rem` (`24px`–`30px`), `line-height: 1.15`.
  - *Ênfase:* Uso pontual de *itálico* em `Dusty Rose Editorial` (`#A4506A`) em no máximo 2 a 3 palavras-chave por dobra para criar assinatura poética sem ruído.
- **Body / UI:** `Outfit` (pesos `400`, `500`, `600`).
  - *Leitura:* Base `17px` (`1.0625rem`) em desktop e `16px` (`1rem`) em mobile, `line-height: 1.65`, largura máxima de leitura estritamente limitada a `58ch`–`65ch`.
  - *Cor:* `Muted Slate Ink` (`#526774`) para corpo longo e `Deep Petrol Ink` (`#183240`) para rótulos de formulário, botões e itens escaneáveis.
- **Mono / Metadados & Índices:** `Geist Mono` (pesos `400`, `500`).
  - *Uso:* Eyebrows de seção em caixa alta (`0.72rem`, `letter-spacing: 0.16em`), numeração editorial (`01`, `02`, `03`, `04`), tags sutis de responsabilidade (`VETERINÁRIA`, `CAT SITTER`, `EQUIPE`), indicadores de passo (`PASSO 01`), CRMV e legendas de cobertura.
- **Fontes Banidas:** `Inter`, `Cormorant Garamond`, `Garamond`, `Times New Roman`, `Georgia`, `Palatino` e fontes genéricas padrão do sistema.

---

## 4. Component Stylings

### Hero Editorial (Primeira Dobra)
- **Estrutura Assimétrica:** Grid 2 colunas assimétrico (`1.15fr / 0.85fr` no desktop) com alinhamento à esquerda; nunca centralizado.
- **Inline Image Typography (Assinatura Criativa):** Pequeno recorte fotográfico horizontal em cápsula arredondada (`rounded-full`, altura equivalente à linha tipográfica — `~0.72em`, proporção `16:9` ou `2:1`) inserido inline dentro do título principal (por exemplo, um detalhe acolhedor de um gato tranquilo em casa integrado à linha de *em casa.*). No mobile (`< 768px`), a imagem inline acompanha de forma limpa ou empilha abaixo do título sem quebrar a leitura nem causar overflow.
- **Separação Espacial Estrita (Zero Sobreposição):** O retrato editorial principal à direita (arco superior amplo `rounded-t-[220px] rounded-b-[24px]` com fotografia autoral acolhedora ou emblema em moldura limpa) **nunca recebe badges flutuantes sobrepostos à imagem**. As credenciais das duas profissionais (`M.V. Gabriella Paiva · Medicina felina` e `Giovana Madureira · Cat sitting & auxiliar vet.`) ficam em uma barra de assinatura estrutural abaixo da moldura, separadas por linha fina de `1px`.
- **Contenção de CTA:** Apenas **1 CTA primário** em destaque (`Agendar atendimento`), acompanhado opcionalmente de um link textual discreto (`ou conversar no WhatsApp →`) sem criar dois botões sólidos competindo pela atenção.
- **Zero Texto Filler:** Proibido "Role para explorar", setas pulando ou chevrons animados.

### Buttons
- **Formato:** Pílula editorial (`rounded-full`), altura mínima de `48px` (`pill`), `44px` (`pill-sm`) ou `56px` (`pill-lg`) para garantir alvo de toque confortável (`>= 44px`).
- **Primário:** Fundo `Felia Petrol` (`#28536B`), texto branco puro (`#FFFFFF`), sem brilho externo neon. Hover suaviza para `#1E4155`; estado ativo aplica deslocamento tátil `translateY(1px)`.
- **Secundário / Outline:** Fundo transparente, borda `1.5px solid #28536B`, texto `#28536B`; hover preenche com `#28536B` e texto branco.
- **Sobre Fundo Escuro (`#183240`):** Botão claro em `Warm Linen Canvas` (`#FAF8F4`) com texto `Deep Petrol Ink` (`#183240`), e link/outline com borda `rgba(250, 248, 244, 0.45)`.
- **Foco de Teclado:** Anel de foco limpo em `Felia Petrol` (`2px` sólido com `3px` de offset) para alta acessibilidade.

### Cards & Editorial Surfaces
- **Filosofia Anti-Card-Spam:** Cards só existem quando elevação comunica hierarquia real (Ficha de Pré-Agendamento, Bloco de Cobertura de Bairros, Painel de Visita Cat Sitting e Depoimentos). Em listas informacionais (**Veterinária em Casa**, **9 Serviços**, **FAQ**), usar **linhas horizontais de `1px` (`Whisper Petrol Line`) e espaço negativo generoso** em vez de caixas repetitivas.
- **Cantos & Sombra:** Quando um container elevado é usado, aplicar cantos generosos (`24px` a `32px` / `1.5rem` a `2rem`) e sombra difusa tingida no matiz petróleo (`0 1px 2px rgba(24, 50, 64, 0.05), 0 18px 40px -18px rgba(24, 50, 64, 0.14)`). Nunca usar sombras pretas pesadas ou neon.

### Interactive Service Rows (Lista de 9 Serviços)
- Grid editorial de 2 colunas no desktop com divisórias finas superior/inferior (`1px`), sem bordas laterais nem caixas fechadas.
- Cada linha é um botão completo (`ChooseServiceButton`) com: índice `01`–`09` em `Geist Mono` (`#A4506A`), nome do serviço em `Instrument Serif`, descrição concisa em `Outfit`, tag discreta em `Geist Mono` (`VETERINÁRIA` / `CAT SITTER` / `EQUIPE`) e seta `lucide-react` que desliza `4px` à direita no hover sobre um wash sutil de `Blush Paper Tint`.
- Clicar pré-seleciona o serviço no formulário `#agendamento-form`, rola suavemente e foca o campo.

### Inputs & Pré-Agendamento Form (`LeadForm`)
- **Estrutura Limpa:** Rótulo sempre acima do campo (`Outfit` 14px medium em `#183240`), zero floating labels.
- **Campos:** Altura `48px` (`min-h-[48px]`), fundo `Warm Linen Canvas` (`#FAF8F4`), borda `1px solid #D5DCE0`, raio `14px`. No foco: fundo muda para `#FFFFFF`, borda muda para `#28536B` com anel sutil `rgba(40, 83, 107, 0.14)`.
- **Erros Inline:** Exibidos logo abaixo do campo em `Terracotta Alert` (`#B3261E`) com `aria-describedby` e borda vermelha limpa.
- **Chips de Cobertura (`Coverage`):** Pílulas de bairro com altura mínima `40px`–`44px`; bairro selecionado assume preenchimento `Felia Petrol` (`#28536B`) com texto branco e atualiza o status ao vivo (`aria-live="polite"`) além de preencher automaticamente o campo "Bairro" da ficha.
- **Estado de Sucesso:** Composição editorial serena confirmando o nome do tutor, do gato e o serviço escolhido, com CTA único e claro para abrir a mensagem pré-formatada no WhatsApp.

### Loaders, Empty & Feedback States
- **Loaders:** Skeletons retangulares com shimmer suave na tonalidade `#EAE5DC` correspondendo às dimensões exatas do layout (nunca spinners circulares genéricos).
- **Empty / Initial States:** O feedback de bairro antes da seleção mantém uma linha discreta de orientação em vez de um box vazio quebrado.

---

## 5. Layout Principles

- **Grid-First Containment:** Container centralizado com largura máxima de `1280px` (`max-w-[1280px]`) e respiro lateral fluido (`px-5 sm:px-8 lg:px-12`). CSS Grid para toda estrutura de página — zero gambiarras de `calc()` em flexbox.
- **Ritmo Vertical de Galeria:** Espaçamento entre seções escalando fluidamente com `clamp(4.5rem, 8vw, 7.5rem)` (`72px` a `120px`), alternando superfícies para criar cadência sem cansar a leitura:
  1. `Warm Linen Canvas` (`#FAF8F4`) — Header + Hero + Sobre Nós
  2. `Deep Petrol Ink` (`#183240`) — Veterinária a Domicílio (contraste de autoridade clínica)
  3. `Blush Paper Tint` (`#FAF0F2`) — Cat Sitting (calor e acolhimento doméstico)
  4. `Warm Linen Canvas` (`#FAF8F4`) — Nossos 9 Serviços (clareza de índice editorial)
  5. `Pale Sea Glass` (`#ECF4F4`) — Como Agendar + Cobertura + Ficha de Pré-Agendamento
  6. `Warm Linen Canvas` (`#FAF8F4`) — Depoimentos (grade assimétrica 1 destaque + 2)
  7. `Soft Sand Wash` (`#F2EFE9`) — Dúvidas Frequentes (FAQ)
  8. `Felia Petrol` (`#28536B`) — CTA Final
  9. `Deep Petrol Ink` (`#183240`) — Rodapé
- **Zero Sobreposição:** Todo elemento — fotografia, legenda, badge de profissional, texto ou botão — habita sua própria zona espacial limpa. Proibido empilhamento absoluto de texto sobre fotos ou retratos.
- **Proibição de Grade "3 Cards Iguais":**
  - Na seção **Como Agendar**, os 3 passos (`01 Preencha a ficha`, `02 Confirmamos pelo WhatsApp`, `03 Atendemos na sua casa`) devem ser renderizados como uma **régua editorial contínua conectada por linha fina e índices `Geist Mono`** (sem molduras de card iguais).
  - Na seção **Depoimentos**, manter o layout assimétrico com o depoimento principal ocupando largura expandida no topo e os dois seguintes abaixo com proporção editorial.
- **Responsividade Mobile-First (`< 768px`):**
  - Todo layout multi-coluna colapsa rigorosamente para **1 coluna única**, sem exceções.
  - Zero rolagem horizontal em `375px` e `390px`.
  - Tipografia fluida via `clamp()`, texto de corpo nunca menor que `16px` (`1rem`).
  - Todos os elementos interativos (links de menu, chips de bairro, triggers de FAQ, botões, inputs) com área de toque mínima de `44px`.
  - Navegação desktop colapsa para menu gaveta (`Sheet`) limpo com links editoriais em `Instrument Serif` + barra inferior fixa (`MobileDock`) discreta com as ações de WhatsApp e Agendar (com respiro inferior no rodapé para não cobrir informações).
  - Seções de altura cheia, quando usadas, empregam `min-h-[100dvh]` — nunca `h-screen`.

---

## 6. Motion & Interaction

- **Física de Mola Editorial:** Curva de mola orgânica (`cubic-bezier(0.22, 1, 0.36, 1)`, equivalente a spring `stiffness: 100, damping: 20`). Transições com peso sereno, sem acelerações mecânicas ou `linear`.
- **Orquestração em Cascata:** Itens de lista (4 motivos da veterinária, 5 passos da visita de cat sitting, 9 serviços, 3 passos de agendamento) entram com atrasos escalonados sutis (`50ms`–`70ms`) via `opacity` e `translateY(14px -> 0)`.
- **Micro-Interações Sutis:**
  - Links de navegação com sublinhado fino em `Dusty Rose Editorial` que cresce da esquerda para a direita.
  - Seta de cada serviço desliza suavemente no eixo X (`translateX(4px)`) ao passar o mouse.
  - Indicador de disponibilidade sutil (pulso calmo de baixa amplitude no ponto indicador de rota prioritária em Guarulhos).
  - Transição fluida de altura/opacidade no Acordeão do FAQ e resposta de cobertura de bairros.
- **Performance & Acessibilidade:** Animar exclusivamente propriedades aceleradas por GPU (`transform` e `opacity`). Nunca animar `top`, `left`, `width` ou `height`. Respeitar integralmente `prefers-reduced-motion: reduce`, desativando animações e rolagem suave quando solicitado pelo sistema do usuário.

---

## 7. Anti-Patterns (Banned — NEVER DO)

- **ZERO emojis** na interface visual (ícones devem ser exclusivamente `lucide-react` com traço fino `1.5px` consistente).
- **ZERO fonte `Inter`** e **ZERO serifas genéricas** (`Cormorant Garamond`, `Garamond`, `Times New Roman`, `Georgia`, `Palatino`).
- **ZERO preto puro (`#000000`)** em fundos, textos ou sombras.
- **ZERO sombras neon, glows externos, gradientes decorativos artificiais ou glassmorphism exagerado**.
- **ZERO cores saturadas competindo entre si** (máximo 1 accent interativo: `#28536B`).
- **ZERO sobreposição de texto ou badges flutuantes em cima de fotos/retratos** (eliminar completamente `PersonTag` absoluto sobre a arte do Hero e badges absolutos sobre as fotos da equipe).
- **ZERO Hero centralizado** em desktop.
- **ZERO fileira genérica de 3 cards iguais** lado a lado.
- **ZERO dados, estatísticas ou métricas inventadas** (nunca criar blocos falsos como "99% de aprovação", "+500 gatos atendidos" ou "4.9 estrelas" que não constam em `src/content/site.ts`).
- **ZERO formatação clichê de IA** como `FELIA // 2026` ou `SERVIÇOS // 01`.
- **ZERO copywriting genérico de IA** ("Eleve o bem-estar", "Experiência seamless", "Cuidado next-gen", "Transforme a jornada"). Manter o tom humano, calmo e direto já escrito em `src/content/site.ts`.
- **ZERO texto filler de navegação** ("Role para descobrir", "Arraste para baixo", setas quicando).
- **ZERO nomes fictícios genéricos** — usar sempre os nomes reais das profissionais (`M.V. Gabriella Paiva`, `Giovana Madureira`), serviços, bairros de Guarulhos/SP e depoimentos reais presentes em `src/content/site.ts`.
- **ZERO cursor customizado** e **ZERO links de imagem quebrados**.

---

## 8. Page Architecture & Screen Blueprints (Referência para Stitch)

Estrutura completa da landing page a ser gerada em **Desktop (1440px)** e **Mobile (390px)**, preservando 100% do conteúdo real de `src/content/site.ts` e o fluxo interativo de `booking-context.tsx`:

1. **Header Sticky (`72px`):** Logotipo FELIA à esquerda, 5 links limpos (`Sobre nós`, `Veterinária em casa`, `Cat sitting`, `Serviços`, `Depoimentos`) ao centro-direita e botão pill compacto `Agendar` em `#28536B`. No mobile: logo + botão de menu gaveta (`44x44px`).
2. **Hero Assimétrico (`#inicio`):**
   - *Coluna Esquerda:* Eyebrow mono (`MEDICINA FELINA & CAT SITTING · GUARULHOS E SP`), título em `Instrument Serif` com fotografia inline em cápsula arredondada (*"Cuidado felino no lugar onde seu gato se sente seguro: [foto inline] em casa."*), subtítulo curto (`Outfit`), **1 CTA primário** (`Agendar atendimento →`) + link textual discreto (`Falar no WhatsApp`), e faixa limpa de 3 fatos reais (`Manejo Cat Friendly`, `Protocolos ISFM`, `Fotos e relatos a cada visita`).
   - *Coluna Direita:* Moldura editorial em arco suave (`4:5`) com fotografia acolhedora de gato em ambiente doméstico claro + emblema sutil da FELIA, **sem elementos sobrepostos**. Logo abaixo da moldura, em faixa estrutural dedicada dividida por linha `1px`, a assinatura das duas responsáveis: `M.V. Gabriella Paiva · Medicina felina` e `Giovana Madureira · Cat sitting & auxiliar vet.`.
3. **Sobre Nós (`#sobre`):** Cabeçalho editorial (*"Duas profissionais, um só cuidado."*), apresentação lado a lado (2 colunas no desktop, 1 no mobile) da **M.V. Gabriella Paiva** (CRMV ativo, protocolos ISFM) e **Giovana Madureira** (Cat sitting & auxiliar veterinária) com retratos em arco limpo (sem etiqueta flutuante sobre a foto), bio concisa e 3 pontos de atuação cada. Fechamento com citação editorial em `Instrument Serif` itálico separada por linha fina superior.
4. **Veterinária a Domicílio (`#veterinaria` — Fundo Escuro `#183240`):** Split `0.9fr / 1.1fr`. Coluna esquerda sticky com eyebrow em `#A8DADC`, título *"Por que atender o seu gato em casa?"*, lead e botão claro `Agendar consulta em casa`. Coluna direita com lista numerada (`01` a `04` em `Geist Mono`) separada por linhas de `1px`: *Sem caixa de transporte*, *Sem latidos nem cheiros de cães*, *Diagnóstico mais fiel*, *Tempo e atenção sem pressa*.
5. **Cat Sitting (`#cat-sitting` — Fundo `Blush Paper Tint` `#FAF0F2`):** Split `1fr / 1fr`. Esquerda com título *"Você viaja tranquilo. Ele fica em casa, bem cuidado."*, disponibilidade (`De domingo a domingo, mediante disponibilidade`) e botão `Reservar datas de viagem`. Direita em superfície porcelana (`#FFFFFF`) com a jornada vertical conectada das 5 etapas de uma visita (*Caixa de areia*, *Água e ração*, *Medicação, se houver*, *Companhia e brincadeira*, *Notícias para você*).
6. **Nossos Serviços (`#servicos` — Fundo `#FAF8F4`):** Cabeçalho em split horizontal (*"Do check-up à rotina de viagem."* + instrução curta *"Toque em um serviço para começar o agendamento já com ele selecionado."*). Índice editorial em 2 colunas (1 no mobile) com divisórias de `1px` listando os **9 serviços reais**, cada um com índice `01`–`09`, título, resumo, tag mono discreta (`VETERINÁRIA`, `CAT SITTER`, `EQUIPE`) e seta de ação.
7. **Como Agendar, Cobertura & Ficha (`#agendamento` — Fundo `Pale Sea Glass` `#ECF4F4`):**
   - Régua editorial horizontal (vertical no mobile) com os **3 passos** numerados (`01 Preencha a ficha`, `02 Confirmamos pelo WhatsApp`, `03 Atendemos na sua casa`) conectados por linha pontilhada fina — sem caixas de card repetitivas.
   - Split assimétrico `0.85fr / 1.15fr`: à esquerda, painel `Atendemos o seu bairro?` com chips interativos dos 9 bairros prioritários de Guarulhos (`Bosque Maia`, `Centro`, `Vila Augusta`, `Macedo`, `Vila Galvão`, `Gopoúva`, `Picanço`, `Cecap`, `Jardim Maia`) + 3 regiões sob consulta (`Zona Norte SP`, `Zona Leste SP`, `Outro bairro`) e cartão secundário *"Prefere conversar direto?"*; à direita, **Ficha de pré-agendamento** completa (Seu nome, WhatsApp, Cidade, Bairro, Nome do(s) gato(s), Serviço, Data de preferência, Melhor período, Conte mais sobre seu gato, botão `Enviar pré-agendamento`).
8. **Depoimentos (`#depoimentos` — Fundo `#FAF8F4`):** Grade editorial assimétrica com o relato principal da **Julia (tutora do Mike, Jardim Maia)** em destaque expandido (`Blush Paper Tint`), seguido pelos relatos de **Lucas (tutor da Kalice e da Lady, Centro)** e **Julia (tutora da Bebel e do Marquinhos, Vila Rio)** lado a lado em porcelana com borda `1px`.
9. **Dúvidas Frequentes (`#duvidas` — Fundo `Soft Sand Wash` `#F2EFE9`):** Split `0.8fr / 1.2fr` com cabeçalho à esquerda + link direto para WhatsApp e acordeão minimalista de 5 perguntas reais com divisórias de `1px` à direita.
10. **CTA Final (`#28536B`) + Rodapé (`#183240`):** Faixa de fechamento *"Seu gato merece ser cuidado sem sair de casa."* com CTA principal claro e ação secundária em contorno, seguido pelo rodapé limpo com emblema FELIA, contatos (`WhatsApp`, `@feliapetcare`, `feliaspetcare@gmail.com`), horários e créditos das profissionais. No mobile, barra fixa inferior discreta (`MobileDock`) com `WhatsApp` e `Agendar`.
