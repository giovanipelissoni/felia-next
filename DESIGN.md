# DESIGN.md — FELIA · Medicina felina em casa

Guia visual da landing page. Descreve o site **como ele é hoje** (dez/2026) e as regras para
mantê-lo coerente. Decisões de layout de cada seção (e as opções descartadas): `.21st/design.json`.
Onde fica cada coisa no código: `CLAUDE.md`.

---

## 1. Atmosfera

Calma, acolhedora e clinicamente confiável: uma clínica boutique que vai até a casa do gato.
Editorial e com respiro, sem cara de "template de pet shop".

- O petróleo transmite segurança médica. O rosa é a cor de assinatura: o realce da última linha nos títulos display, os cargos, legendas e ícones.
- A página começa e termina igual, como capa e contracapa: a abertura promete, o fechamento convida.
- A página alterna faixas escuras e claras, como capítulos.
- Nada de ruído: poucos elementos por tela, um destaque por vez.

---

## 2. Cores

### 2.1 Paleta (tokens em `src/app/globals.css`)

| Classe | Cor | Papel |
|---|---|---|
| `petrol-deep` | `#183240` | **Fundo escuro único** (abertura, faixas escuras, rodapé) |
| `cream` | `#FAF9F6` | **Fundo claro padrão** das seções |
| `white` | `#FFFFFF` | **Só dentro de cartões** (ficha, recados, serviços, Sobre nós) |
| `rose-text` | `#A4506A` | **Rosa da marca em fundo claro** (creme e branco): cargos, legendas, links, nomes e ícones. Substitui o `#D9829B` nesses fundos (regra de dez/2026) |
| `rose` | `#D9829B` | **Rosa da marca em fundo petróleo**: títulos do rodapé, etapa atual da ficha e o realce dos títulos display (abertura, Por que em casa e fechamento). No petróleo o `#A4506A` some (≈2,4:1), por isso o claro fica só ali |
| `petrol` | `#28536B` | **Destaque em fundo claro**: botões, números da consulta, citação, anel dos avatares |
| `aqua` | `#A8DADC` | Fora de uso como destaque |
| `sand` | `#F3F0EA` | Detalhe neutro dentro de cartões (balões dos recados). Nunca fundo de seção |
| `ink` / `ink-soft` | `#1D3442` / `#536977` | Texto principal e secundário em fundo claro |

`blush`, `blush-soft` e `aqua-soft` continuam no `globals.css` mas estão **fora de uso**.

**Rosa escuro como regra (dez/2026):** em fundo claro, todo rosa passa a ser o `#A4506A` (contraste ≈5,1:1 no creme, contra 2,6:1 do `#D9829B`). Já aplicado no Sobre nós, Por que em casa e Serviços (estado padrão); as demais seções claras (Consulta, Dúvidas e o que estiver dentro de cartões brancos, como os nomes dos recados) mudam quando passarem pelo polimento. Seção nova já nasce com o `#A4506A`.

### 2.2 Regras

1. **Fundo de seção: só petróleo escuro ou creme.** Nada de rosa bebê, azul bebê ou areia como fundo de seção.
2. **Um petróleo escuro só** (`#183240`). Não criar outro tom de petróleo para fundo.
3. **Alternar escuro e claro.** Duas seções vizinhas não repetem o mesmo fundo.
4. **Branco só em cartões**, nunca como fundo de seção.
5. **Rosa = cor de destaque da marca**: rótulos de função (cargos, legendas), ícones de serviço e a linha de destaque dos títulos display. **Em fundo claro, `#A4506A`; em fundo petróleo, `#D9829B`.** Não usar rosa em botões, fundos de seção ou molduras.
6. **Botões e links de ação em petróleo `#28536B`** (fundo claro) ou brancos (fundo petróleo). Rosa bebê (`blush`) fora de uso.
7. Sobre o petróleo: títulos e números em branco, texto em `cream/80`, botão `light`.
8. **Contraste:** texto pequeno precisa de 4,5:1. Por isso o rosa claro `#D9829B` não é usado em fundo claro (2,6:1); lá vale o `#A4506A`.
9. Sem gradientes decorativos, glassmorphism, sombras pesadas ou preto puro.

### 2.3 Ordem das seções

| # | Seção | Fundo |
|---|---|---|
| 1 | Abertura (`#inicio`) | petróleo |
| 2 | Sobre nós (`#sobre`) | creme |
| 3 | Por que atender em casa (`#veterinaria`) | petróleo |
| 4 | Como é uma consulta em casa (`#consulta`) | creme |
| 5 | Depoimentos (`#depoimentos`) | petróleo |
| 6 | Nossos serviços (`#servicos`) | creme |
| 7 | Agendamento (`#agendamento`): "Atendemos no seu bairro?" + ficha | petróleo |
| 8 | Dúvidas frequentes (`#duvidas`) | creme |
| 9 | Fechamento + rodapé | petróleo (um bloco só, separado por linha fina) |

Seção nova entra respeitando a alternância. Se precisar quebrar a regra, decidir com o dono antes.
Toda faixa petróleo leva `data-surface="dark"`: é assim que o cabeçalho sabe que deve ficar branco sobre ela.

---

## 3. Tipografia (tudo via `next/font`)

Duas famílias, escolhidas em dez/2026 (opção A · Acolhedora, comparada com Newsreader + Source Sans 3
e DM Serif Display + DM Sans). Carregadas em `src/app/layout.tsx`; tokens em `src/app/globals.css`.

- **Fraunces** (variável, com os eixos `SOFT` e `opsz`): todos os títulos. Serifa de livro com curvas
  macias: acolhedora sem ser infantil. O tamanho óptico (`opsz`) se ajusta sozinho: fina no tamanho
  gigante, firme nos títulos pequenos. `WONK 0` sempre (sem as letras "tortas" do itálico).
  - **Títulos gigantes** da abertura ("Seu gato / não precisa / sair de casa.") e do fechamento
    ("No tempo dele, / no lugar dele, / do jeito dele."): classe `font-display`, peso 300 (`font-light`),
    `SOFT 100`, entrelinha 0.95, espaçamento -0.025em, sem itálico (romano puro).
  - **Títulos das seções, cartões, perguntas e números**: classe `font-serif`, peso 500 (`font-medium`),
    `SOFT 50`. Citações e legendas em itálico, peso 400.
  - Os valores de `SOFT`/`WONK` ficam em `globals.css` (`.font-serif` e `.font-display`): não repetir nos componentes.
  - Não usar peso 600 ou mais: a Fraunces fica pesada e perde a calma.
- **Figtree**: todo o resto (texto, botões, formulário). Corpo 17px no desktop, nunca abaixo de 16px no celular.
- Acentos e ç: os dois arquivos usam o subconjunto `latin`, que já cobre o português.
- Sem kickers/eyebrows acima dos títulos de seção: os títulos carregam seu próprio peso sem rótulos em caixa alta acima deles. Na abertura, a localização ("Medicina felina em casa · Guarulhos e SP") aparece abaixo da linha fina, junto ao texto introdutório.
- Realce rosa em romano (`text-rose`, sem itálico): na última linha dos títulos display da abertura, da seção **Por que atendimento em casa?** ("em casa?") e do fechamento.

---

## 4. Componentes

### Cabeçalho fixo (`site-header.tsx`)
- Escondido na abertura (`#inicio`): entra quando o `#sobre` chega ao topo. Só a logo (leva ao `#inicio`) e o botão **Agendar**.
- Barra sólida adaptativa: acompanha a seção logo abaixo dela (`bg-petrol-deep` com logo e **Agendar** brancos sobre as faixas `data-surface="dark"`; `bg-cream` com logo na cor original e botão petróleo nas claras). Linha de progresso de leitura de `2px` na borda inferior.
- Desktop (`>= lg`): trilho lateral de capítulos à direita (`chapter-rail.tsx`), com um traço por seção; o atual fica longo e rosa, e os nomes aparecem ao passar o mouse ou com o foco. Capítulos em `chapters` de `src/content/site.ts`.
- Celular/tablet (`< lg`): pílula com o capítulo atual (ex.: "Serviços ▾") que abre a gaveta (`Sheet`) com os capítulos. Depois da abertura, entra a barra de baixo (`WhatsApp + Agendar`). A abertura no celular mostra no máximo 2 CTAs principais.

### Botões
- Sempre em pílula: `buttonVariants({ size: "pill" | "pill-sm" | "pill-lg" })`.
- Variantes: `default` (petróleo), `outline-brand`, `light` (sobre o escuro), `outline-light`.
- Efeito interativo: preenchimento deslizante de baixo para cima via `::before` em `380ms` (`cubic-bezier(0.22, 1, 0.36, 1)`), respeitando `prefers-reduced-motion`.
- No máximo 1 botão cheio e 1 de contorno por bloco.

### Cartões
- Branco, cantos 24–32px, sombra suave `shadow-soft` (tingida de petróleo) ou anel `ring-petrol/8`.
- Cartões interativos (Serviços, Sobre nós, Depoimentos e etapas/opções do Agendamento) invertem para petróleo escuro `#183240` com texto creme e realce rosa `#D9829B` no hover, foco ou seleção.
- Só quando agrupam algo de verdade (ficha, recados, serviço, profissional). Listas informativas usam linhas finas de 1px.

### Retratos
- Nos cartões do Sobre nós: foto redonda pequena (88px) com anel fino petróleo, ao lado do nome. Sem molduras grossas nem arcos.
- Foto grande das duas só na polaroid do topo da seção.
- Fotos com cores naturais. **Nunca** misturar a foto com a cor (`mix-blend-multiply`): deixa a pele rosada.

### Seções
- **Sobre nós**: polaroid das duas, reta (sem inclinação, dez/2026) + um cartão para cada uma com avatar redondo e assinatura (nome e cargo), bio alinhada à esquerda; citação com linha petróleo.
- **Por que atendimento em casa?** (`#veterinaria`): editorial dividido em 2 colunas — à esquerda (fixa no desktop), título display em Fraunces romano ("Por que atendimento / em casa?" com "em casa?" em rosa `#D9829B`), introdução, foto dos gatos no sofá (`gatos-sofa.jpg`, enquadramento `object-[center_35%]`) e botão `Agendar consulta em casa`; à direita, 4 motivos diretos separados por linhas finas (ícone + título + número `01–04` à direita em rosa + resposta clínica direta), sem subtítulos em aspas e sem repetição ao empilhar no mobile.
- **Consulta em casa**: foto fixa + etapas que rolam, números em petróleo (validar o texto com a Dra. Gabriella).
- **Depoimentos**: "celular" branco com os recados em balões creme (`sand`), nomes e ícone em petróleo, como chegam pelo WhatsApp.
- **Serviços** (`#servicos`): estrutura em 3 andares (Rota D). Consulta clínica no topo (imagem sobreposta com véu petróleo no celular; banner em 2 colunas com foto à direita no desktop), 6 serviços presenciais em grade `3×2` e Consultoria online em faixa cheia. Os cartões brancos mantêm cápsula `sand` + `#A4506A` e invertem para `#183240` com `#D9829B` no hover, foco, clique ou serviço selecionado (`data-selected`). Cada cartão abre a ficha com o serviço já marcado.
- **Agendamento**: abre com **"Atendemos no seu bairro?"** (`booking/coverage-check.tsx`): chips dos bairros da rota prioritária e das regiões sob consulta; o escolhido fica creme cheio e aparece a resposta (rota prioritária, sob consulta ou "conte o bairro na ficha") com o botão **Começar a ficha**. O bairro e a cidade vão pelo contexto da ficha (`booking-context.tsx`) e chegam preenchidos.
  Depois, a ficha branca em 3 etapas, **contato primeiro** (dez/2026): 1. Seus dados (nome e WhatsApp, com o aviso de privacidade), 2. Seu gato (nome e serviço), 3. Onde e quando (cidade, bairro, data, período, observações e um resumo para conferir o telefone). À esquerda, os passos (etapa atual em rosa) e o link do WhatsApp. O serviço escolhido nos cartões de Serviços aparece como "Serviço: X · Alterar" fora da etapa 2.
- **Dúvidas**: acordeão com linhas finas.
- **Fechamento + rodapé** (`site-footer.tsx`): espelho da abertura. Título gigante em 3 linhas com a última em rosa romano (sem kicker nem itálico), linha fina, texto + os dois botões; embaixo, a logo oficial em branco (a mesma do cabeçalho), contatos, horários e créditos.

### Ícones
- Só `lucide-react`, traço 1.5. Nada de emoji como ícone.

---

## 5. Layout e responsivo

- Conteúdo em até 1200px (`Container`), cabeçalho em até 1280px.
- Espaço vertical das seções: `clamp(72px, 8vw, 120px)`.
- Conferir sempre em **1280px e 375px**: sem rolagem lateral, toques de no mínimo 44px, ficha funcionando.
- Respeitar `prefers-reduced-motion`.

---

## 6. Movimento

- Suave e curto (200–700ms), curva `cubic-bezier(0.22, 1, 0.36, 1)`.
- Animar só `transform`, `opacity`, `clip-path`, cor e filtro.
- Motor: GSAP + ScrollTrigger, com a rolagem suave do Lenis (`smooth-scroll.tsx`, uma vez para a página). As peças ficam em `src/components/motion/`.

### Regras de conversão (valem para tudo abaixo)
- O movimento nunca atrasa um CTA: botões e ficha aparecem prontos ou entram em no máximo ~0,6s.
- Nada de pin nem scrub dentro do Agendamento (`steady` na lâmina): a ficha fica parada e nítida.
- Um momento assinatura por seção, ligado à função dela. Sem números ou selos inventados.
- Com `prefers-reduced-motion`: sem lâmina, sem scrub e sem Lenis; tudo aparece pronto.

### Transição entre seções: a Lâmina (`section-blade.tsx`)
- Cada seção sobe por cima da anterior com o topo arredondado (`--blade-overlap`: 24px no celular, 40px a partir de `sm`), e o raio se aplaina até 0 enquanto o topo vai da base ao alto da tela (scrub).
- O conteúdo da seção de cima recua de leve (`scale 1 → 0.97`, `opacity 1 → 0.55`). O recuo vai nos filhos, nunca no `<section>`: o fundo e o `position: sticky` das colunas fixas continuam intactos.
- Na abertura, as 3 linhas do título derivam em velocidades diferentes (`HeroDrift`, atributo `data-hero-line`).

### Entradas ao rolar
- `<Reveal />` dentro da seção + `data-reveal` nos blocos: fade + subida de 24px em 0,7s quando entram na tela; atraso opcional com `--reveal-delay`. O que já está visível ao carregar não anima; nunca pôr transição de hover no mesmo elemento de `data-reveal`.
- `SplitLines` (`split-lines.tsx`): as palavras do título sobem de uma máscara, como na abertura. O título leva `data-split`; se tiver `data-reveal` próprio, entra sozinho; senão, entra com o bloco `data-reveal` em volta.
- `ImageReveal` (`image-reveal.tsx`): a foto abre por recorte (`clip-path`) com um leve zoom de 1,08 para 1.
- `Scrub` (`scrub.tsx`): valores ligados à rolagem (a polaroid do Sobre nós que "pousa", a linha de progresso da Consulta).
- `CenterSpy` (`center-spy.tsx`): marca com `data-active` o item que passa pelo centro da tela (motivos do Por que em casa).

### Momentos por seção
- **Sobre nós**: a polaroid reta "pousa" com a rolagem (sobe, sem girar); credenciais em faixa curta.
- **Por que em casa**: cada motivo acende ao passar pelo centro; foto abre com `ImageReveal`.
- **Consulta**: linha de progresso vertical ao lado das etapas; troca de foto em cortina.
- **Depoimentos**: os recados chegam como no WhatsApp ("digitando…" e depois o balão).
- **Serviços**: foto do destaque abre com `ImageReveal`.
- **Fechamento**: título gigante com `SplitLines`, espelhando a abertura.
- Pequenos: preenchimento deslizante dos botões, inversão para `#183240` nos cartões interativos, seta do serviço desliza 4px, troca de superfície do cabeçalho conforme a seção.

---

## 7. Nunca fazer

- Fundos de seção em rosa bebê, azul bebê, areia ou um segundo tom de petróleo.
- Rosa como preenchimento de botões, fundo de seção ou moldura de retrato. Rosa bebê em qualquer lugar. (Em cartões escuros ou invertidos para `#183240` no hover/seleção, `#D9829B` entra apenas em ícones, setas e numeração.)
- Repetir no fechamento a mensagem da abertura: o fechamento convida, não repete.
- Padrão ilustrado de gatos (retirado a pedido do dono, dez/2026).
- Emojis como ícones, gradientes decorativos, glassmorphism, cards demais.
- Números, estatísticas ou depoimentos inventados: só o que está em `src/content/site.ts`.
- Copy espalhada nos componentes: textos ficam em `src/content/site.ts`.
- Tags de análise (GA4, Meta Pixel) no código: tudo pelo GTM. Os CTAs levam só o atributo `data-cta` (e `data-cta-value`) para os acionadores do GTM.
- Mencionar cat sitting: a FELIA não oferece mais o serviço.
