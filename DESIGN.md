# DESIGN.md — FELIA · Medicina felina em casa

Guia visual da landing page. Descreve o site **como ele é hoje** (dez/2026) e as regras para
mantê-lo coerente. Decisões de layout de cada seção (e as opções descartadas): `.21st/design.json`.
Onde fica cada coisa no código: `CLAUDE.md`.

---

## 1. Atmosfera

Calma, acolhedora e clinicamente confiável: uma clínica boutique que vai até a casa do gato.
Editorial e com respiro, sem cara de "template de pet shop".

- O petróleo transmite segurança médica. O rosa é a cor de assinatura: o itálico dos títulos da abertura e do fechamento e os rótulos pequenos de todas as seções.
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
| `rose-text` | `#A4506A` | **Rosa da marca em fundo claro** (creme e branco): eyebrows, cargos, legendas, links, nomes e ícones. Substitui o `#D9829B` nesses fundos (regra de dez/2026) |
| `rose` | `#D9829B` | **Rosa da marca em fundo petróleo**: eyebrows das faixas escuras, títulos do rodapé, etapa atual da ficha, o itálico dos títulos da abertura e do fechamento. No petróleo o `#A4506A` some (≈2,4:1), por isso o claro fica só ali |
| `petrol` | `#28536B` | **Destaque em fundo claro**: botões, números da consulta, citação, anel dos avatares |
| `aqua` | `#A8DADC` | Fora de uso como destaque |
| `sand` | `#F3F0EA` | Detalhe neutro dentro de cartões (balões dos recados). Nunca fundo de seção |
| `ink` / `ink-soft` | `#1D3442` / `#536977` | Texto principal e secundário em fundo claro |

`blush`, `blush-soft` e `aqua-soft` continuam no `globals.css` mas estão **fora de uso**.

**Rosa escuro como regra (dez/2026):** em fundo claro, todo rosa passa a ser o `#A4506A` (contraste ≈5,1:1 no creme, contra 2,6:1 do `#D9829B`). Já aplicado no Sobre nós; as demais seções claras (Consulta, Serviços, Dúvidas e o que estiver dentro de cartões brancos, como os nomes dos recados) mudam quando passarem pelo polimento. Seção nova já nasce com o `#A4506A`.

### 2.2 Regras

1. **Fundo de seção: só petróleo escuro ou creme.** Nada de rosa bebê, azul bebê ou areia como fundo de seção.
2. **Um petróleo escuro só** (`#183240`). Não criar outro tom de petróleo para fundo.
3. **Alternar escuro e claro.** Duas seções vizinhas não repetem o mesmo fundo.
4. **Branco só em cartões**, nunca como fundo de seção.
5. **Rosa = cor de destaque da marca**: rótulos (títulos pequenos, cargos, legendas), ícones de serviço e o itálico dos títulos gigantes. **Em fundo claro, `#A4506A`; em fundo petróleo, `#D9829B`.** Não usar rosa em botões, fundos de seção ou molduras.
6. **Botões e links de ação em petróleo `#28536B`** (fundo claro) ou brancos (fundo petróleo). Rosa bebê (`blush`) fora de uso.
7. Sobre o petróleo: títulos e números em branco, texto em `white/80`, eyebrow em rosa, botão `light`.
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
| 7 | Agendamento (`#agendamento`) | petróleo |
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
  - **Títulos gigantes** da abertura ("Seu gato / não precisa / *sair de casa.*") e do fechamento
    ("No tempo dele, / no lugar dele, / *do jeito dele.*"): classe `font-display`, peso 300 (`font-light`),
    `SOFT 100`, entrelinha 0.95, espaçamento -0.025em.
  - **Títulos das seções, cartões, perguntas e números**: classe `font-serif`, peso 500 (`font-medium`),
    `SOFT 50`. Citações e legendas em itálico, peso 400.
  - Os valores de `SOFT`/`WONK` ficam em `globals.css` (`.font-serif` e `.font-display`): não repetir nos componentes.
  - Não usar peso 600 ou mais: a Fraunces fica pesada e perde a calma.
- **Figtree**: todo o resto (texto, botões, formulário). Corpo 17px no desktop, nunca abaixo de 16px no celular.
- Acentos e ç: os dois arquivos usam o subconjunto `latin`, que já cobre o português.
- Eyebrows: Figtree 13px, caixa alta, espaçamento 0.14em, sempre em rosa `#D9829B` (componente `Eyebrow`).
- Itálico em rosa: só na última linha dos títulos da abertura e do fechamento.

---

## 4. Componentes

### Cabeçalho fixo (`site-header.tsx`)
- Sobre a abertura: faixa petróleo, logo oficial (`logo-medicina-felina.png`) em branco e botão **Agendar** branco.
- Depois da abertura: fundo transparente, logo na cor original e botão petróleo. Sobre as outras faixas
  petróleo (`data-surface="dark"`), logo e botão voltam a ficar brancos.
- Celular: o botão do cabeçalho não aparece; a barra de baixo (WhatsApp + Agendar) só entra depois da abertura.
  A abertura no celular mostra no máximo 2 botões.

### Botões
- Sempre em pílula: `buttonVariants({ size: "pill" | "pill-sm" | "pill-lg" })`.
- Variantes: `default` (petróleo), `outline-brand`, `light` (sobre o escuro), `outline-light`.
- No máximo 1 botão cheio e 1 de contorno por bloco.

### Cartões
- Branco, cantos 24–32px, sombra suave `shadow-soft` (tingida de petróleo) ou anel `ring-petrol/8`.
- Só quando agrupam algo de verdade (ficha, recados, serviço, profissional). Listas informativas usam linhas finas de 1px.

### Retratos
- Nos cartões do Sobre nós: foto redonda pequena (88px) com anel fino petróleo, ao lado do nome. Sem molduras grossas nem arcos.
- Foto grande das duas só na polaroid do topo da seção.
- Fotos com cores naturais. **Nunca** misturar a foto com a cor (`mix-blend-multiply`): deixa a pele rosada.

### Seções
- **Sobre nós**: polaroid das duas + um cartão para cada uma com avatar redondo e assinatura (nome e cargo), bio alinhada à esquerda; citação com linha petróleo.
- **Por que em casa**: foto grande de um gato tranquilo em casa de um lado; do outro, título, os 4 motivos com ícone rosa e o botão branco.
- **Consulta em casa**: foto fixa + etapas que rolam, números em petróleo (validar o texto com a Dra. Gabriella).
- **Depoimentos**: "celular" branco com os recados em balões creme (`sand`), nomes e ícone em petróleo, como chegam pelo WhatsApp.
- **Serviços**: mosaico. Consulta clínica em cartão petróleo grande com foto; demais em cartões brancos com ícone petróleo; consultoria online em faixa larga. Cada cartão abre a ficha com o serviço já marcado.
- **Agendamento**: ficha branca em 3 etapas sobre o petróleo; à esquerda, os passos (etapa atual em rosa) e o link do WhatsApp. Na ficha, a opção marcada fica em petróleo bem suave.
- **Dúvidas**: acordeão com linhas finas.
- **Fechamento + rodapé** (`site-footer.tsx`): espelho da abertura. Título pequeno "Pronto para agendar?", título gigante em 3 linhas com a última em itálico rosa, linha fina, texto + os dois botões; embaixo, a logo oficial em branco (a mesma do cabeçalho), contatos, horários e créditos.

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
- Animar só `transform`, `opacity`, cor e filtro.
- Exemplos: seta do serviço desliza 4px, polaroid desentorta no hover, cabeçalho troca de cor ao sair da abertura.
- Entrada ao rolar: `<Reveal />` dentro da seção + atributo `data-reveal` nos blocos (fade + subida de 24px em 0,7s quando entram na tela; atraso opcional com `--reveal-delay`). O que já está visível ao carregar não anima; sem JS ou com `prefers-reduced-motion`, tudo aparece pronto. Hoje só no Sobre nós.

---

## 7. Nunca fazer

- Fundos de seção em rosa bebê, azul bebê, areia ou um segundo tom de petróleo.
- Rosa em botões, fundos de seção, molduras ou hover. Rosa bebê em qualquer lugar.
- Repetir no fechamento a mensagem da abertura: o fechamento convida, não repete.
- Padrão ilustrado de gatos (retirado a pedido do dono, dez/2026).
- Emojis como ícones, gradientes decorativos, glassmorphism, cards demais.
- Números, estatísticas ou depoimentos inventados: só o que está em `src/content/site.ts`.
- Copy espalhada nos componentes: textos ficam em `src/content/site.ts`.
- Tags de análise (GA4, Meta Pixel) no código: tudo pelo GTM.
- Mencionar cat sitting: a FELIA não oferece mais o serviço.
