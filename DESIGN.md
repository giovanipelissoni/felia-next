# DESIGN.md — FELIA · Medicina felina em casa

Guia visual da landing page. Descreve o site **como ele é hoje** (dez/2026) e as regras para
mantê-lo coerente. Decisões de layout de cada seção (e as opções descartadas): `.21st/design.json`.
Onde fica cada coisa no código: `CLAUDE.md`.

---

## 1. Atmosfera

Calma, acolhedora e clinicamente confiável: uma clínica boutique que vai até a casa do gato.
Editorial e com respiro, sem cara de "template de pet shop".

- O petróleo transmite segurança médica. O rosa é a assinatura da abertura e do fechamento, e só aparece ali.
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
| `petrol` | `#28536B` | **Destaque em fundo claro**: botões, links, eyebrows, números, ícones, nomes, citação, anel dos avatares |
| `aqua` | `#A8DADC` | **Destaque em fundo petróleo**: eyebrows, números, etapa atual da ficha, títulos do rodapé |
| `sand` | `#F3F0EA` | Detalhe neutro dentro de cartões (balões dos recados). Nunca fundo de seção |
| `rose` | `#D9829B` | **Só na abertura e no fechamento** (o itálico "*sair de casa.*" e "*do jeito dele.*"). Não usar em nenhuma outra seção |
| `ink` / `ink-soft` | `#1D3442` / `#536977` | Texto principal e secundário em fundo claro |

`blush`, `blush-soft`, `rose-text` e `aqua-soft` continuam no `globals.css` mas estão **fora de uso**.

### 2.2 Regras

1. **Fundo de seção: só petróleo escuro ou creme.** Nada de rosa bebê, azul bebê ou areia como fundo de seção.
2. **Um petróleo escuro só** (`#183240`). Não criar outro tom de petróleo para fundo.
3. **Alternar escuro e claro.** Duas seções vizinhas não repetem o mesmo fundo.
4. **Branco só em cartões**, nunca como fundo de seção.
5. **Uma cor de destaque por tipo de fundo:** abertura e fechamento = rosa (só no itálico do título) · fundo claro = petróleo `#28536B` · fundo petróleo = água `#A8DADC`.
6. **Rosa e rosa bebê só na abertura e no fechamento.** Em nenhuma outra seção, nem em detalhes.
7. Sobre o petróleo: títulos em branco, texto em `white/80`, eyebrow e números em `aqua`, botão `light`.
8. Sem gradientes decorativos, glassmorphism, sombras pesadas ou preto puro.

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

- **Instrument Serif**: só nos dois títulos gigantes, o da abertura ("Seu gato / não precisa / *sair de casa.*") e o do fechamento ("No tempo dele, / no lugar dele, / *do jeito dele.*"). Os dois ficam fora do `DeployTheme`.
- **Cormorant Garamond**: títulos das seções e cartões (`font-serif` dentro de `.felia-deploy`), peso 600.
- **Outfit**: todo o resto (texto, botões, formulário). Corpo 17px no desktop, nunca abaixo de 16px no celular.
- Eyebrows: Outfit 13px, caixa alta, espaçamento 0.14em, em `petrol` (fundo claro) ou `aqua` (fundo petróleo).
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
- **Por que em casa**: título fixo à esquerda, lista numerada (números em água) à direita.
- **Consulta em casa**: foto fixa + etapas que rolam, números em petróleo (validar o texto com a Dra. Gabriella).
- **Depoimentos**: "celular" branco com os recados em balões creme (`sand`), nomes e ícone em petróleo, como chegam pelo WhatsApp.
- **Serviços**: mosaico. Consulta clínica em cartão petróleo grande com foto; demais em cartões brancos com ícone petróleo; consultoria online em faixa larga. Cada cartão abre a ficha com o serviço já marcado.
- **Agendamento**: ficha branca em 3 etapas sobre o petróleo; à esquerda, os passos (etapa atual em água) e o link do WhatsApp. Na ficha, a opção marcada fica em petróleo bem suave.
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

---

## 7. Nunca fazer

- Fundos de seção em rosa bebê, azul bebê, areia ou um segundo tom de petróleo.
- Rosa ou rosa bebê fora da abertura e do fechamento (nem em ícones, números, molduras ou hover).
- Repetir no fechamento a mensagem da abertura: o fechamento convida, não repete.
- Padrão ilustrado de gatos (retirado a pedido do dono, dez/2026).
- Emojis como ícones, gradientes decorativos, glassmorphism, cards demais.
- Números, estatísticas ou depoimentos inventados: só o que está em `src/content/site.ts`.
- Copy espalhada nos componentes: textos ficam em `src/content/site.ts`.
- Tags de análise (GA4, Meta Pixel) no código: tudo pelo GTM.
- Mencionar cat sitting: a FELIA não oferece mais o serviço.
