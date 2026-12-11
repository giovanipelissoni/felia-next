@AGENTS.md

# FELIA — landing page (Next.js)

Landing page da FELIA: medicina felina em domicílio, em Guarulhos e São Paulo (a FELIA não oferece mais cat sitting).
Profissionais: M.V. Gabriella Paiva (veterinária) e Giovana Madureira (pós-graduanda em medicina felina).
Objetivo da página: levar o tutor a enviar a ficha de pré-agendamento pelo WhatsApp.

## Stack
- Next.js 16 (App Router, Cache Components ligado por padrão), React 19, TypeScript.
- Tailwind CSS v4 (tokens em `src/app/globals.css`) e shadcn/ui com Base UI (`src/components/ui`).
- Comandos: `npm run dev`, `npm run build`, `npx eslint`, `npx tsc --noEmit`.

## Onde editar
- Textos, serviços, bairros, depoimentos, FAQ e contatos: `src/content/site.ts`. Não espalhar copy nos componentes.
- Número do WhatsApp: `WHATSAPP_NUMBER` em `src/content/site.ts` ((11) 94762-6501). Use sempre `whatsappLink()`: o link curto `wa.me/message/...` não leva a ficha preenchida.
- Fotos das profissionais e da dupla: `src/assets/` e o mapa `photos`/`duoPhoto` em `src/components/deploy/team-photo.tsx`. Sobre nós: `src/components/deploy/about.tsx` (polaroid da dupla + cartões com avatar redondo). Não usar `mix-blend-multiply` nas fotos: deixa a pele rosada.
- Página: `src/app/page.tsx` monta `MesclaShell` (`src/components/deploy/mescla-shell.tsx`): abertura petróleo + seções em `src/components/deploy/*`.
- Cabeçalho fixo e barra do celular (WhatsApp + Agendar): `src/components/deploy/site-header.tsx`. Barra editorial sólida adaptativa (`bg-petrol-deep` nas faixas `data-surface="dark"`, `bg-cream` nas claras), navegação desktop com scroll-spy + linha de progresso de `2px`, gaveta lateral `Seções` no mobile/tablet e barra inferior depois da abertura.
- Agendamento (ficha em 3 etapas): `src/components/deploy/booking/*`. Estado compartilhado (serviço e bairro escolhidos): `src/components/booking-context.tsx`.
- Documentação de produto e decisões visuais: `PRODUCT.md`, `DESIGN.md` e `.21st/design.json`. Versões antigas e rascunhos (/poster, /conversa, /visita): branch `backup/mescla`.

## Identidade visual (arquivos oficiais no Canva)
- Cores: petróleo `#28536B`, rosa `#D9829B`, blush `#FFDDE5`, água `#A8DADC`, fundo `#FAF9F6`.
  Use as classes `petrol`, `petrol-deep`, `rose`, `rose-text`, `blush`, `blush-soft`, `aqua`, `aqua-soft`, `cream`, `sand`, `ink`, `ink-soft`.
- Hierarquia de cor (detalhes em `DESIGN.md`): fundos de seção só petróleo `#183240` ou creme, alternando; rosa como destaque da marca (`#A4506A`/`text-rose-text` em fundo claro, `#D9829B`/`text-rose` em fundo petróleo) (cargos, legendas, ícones de serviço, realce em romano dos títulos display); botões em petróleo `#28536B` ou brancos sobre o petróleo. Sem kickers/eyebrows em caixa alta acima dos títulos.
- Fontes (dez/2026): Fraunces em todos os títulos, com `font-display` (peso 300, SOFT 100) nos títulos gigantes da abertura e do fechamento e `font-serif` (peso 500, SOFT 50) nos títulos das seções; Figtree no texto (`font-sans`). Tudo via `next/font` em `src/app/layout.tsx`; os eixos SOFT/WONK ficam em `globals.css`. Detalhes em `DESIGN.md`.
- Sem padrão ilustrado de gatos: ele foi retirado do site inteiro a pedido do dono (dez/2026). Use fundos lisos (blush, água, creme, petróleo).
- Botões em pílula: `buttonVariants({ size: "pill" | "pill-sm" | "pill-lg" })`, variantes `default`, `outline-brand`, `light`, `outline-light`.
- Evitar: emojis como ícones, gradientes decorativos, glassmorphism, cards demais. Ícones: lucide-react.

## Regras
- Não instalar GA4, Meta Pixel ou outras tags no código: o dono do projeto configura tudo pelo GTM.
- Valores instáveis em Server Components (ex.: `new Date()`) precisam de `"use cache"` por causa do Cache Components.
- Conferir no navegador em 1280px e 375px antes de entregar: sem rolagem lateral, menu do celular e formulário funcionando.
- O Tailwind v4 não lê arquivos ignorados pelo git: um padrão amplo no `.gitignore` (ex.: `test*`) faz classes sumirem do CSS e o arquivo não ir para o deploy. Prefira padrões com barra (`/test*`).
- Num clone novo, `npx tsc` sozinho falha com `LayoutProps` não encontrado: rode `npm run build` (ou `npx next typegen`) antes, pois esses tipos são gerados em `.next/`.
