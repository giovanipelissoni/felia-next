# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Tutores de gatos em Guarulhos e São Paulo (Zona Norte e Zona Leste):** pessoas responsáveis por felinos — inclusive gatos ariscos, sensíveis a deslocamento, filhotes, adultos em check-up ou pacientes crônicos — que precisam de atendimento veterinário confiável sem submeter o animal ao estresse da caixa de transporte, do trânsito e da sala de espera de uma clínica convencional.
- **Job principal:** entender rapidamente quem atende, como funciona a consulta domiciliar especializada em felinos, quais serviços estão disponíveis, se o bairro está na rota e iniciar o pré-agendamento sem atrito.

## Product Purpose

Apresentar a **FELIA Medicina Felina** como serviço veterinário domiciliar dedicado exclusivamente a gatos, construir confiança clínica e emocional junto aos tutores e converter visitas em pré-agendamentos qualificados pelo WhatsApp `(11) 94762-6501` por meio da ficha em 3 etapas (`Seu gato → Onde e quando → Seus dados`) ou contato direto.

## Positioning

Atendimento veterinário domiciliar **100% focado em medicina felina** em Guarulhos e São Paulo, conduzido por duas profissionais dedicadas exclusivamente a gatos — **M.V. Gabriella Paiva** (médica veterinária especializada em felinos, com CRMV ativo e 4 anos em clínica exclusiva de gatos, aplicando protocolos ISFM) e **Giovana Madureira** (pós-graduanda em medicina felina) — levando manejo Cat Friendly, sem contenção agressiva, diretamente ao território onde o gato se sente seguro.

## Operating Context

- **Jornada do tutor:** chega à landing page pelo celular (canal predominante via Instagram `@feliapetcare` ou indicação) ou desktop, valida a equipe, compara clínica comum × atendimento em casa, confere serviços/depoimentos/dúvidas e envia o pré-agendamento estruturado no WhatsApp.
- **Atendimento real:** consultas de segunda a sexta mediante disponibilidade, nos períodos manhã (`08h às 11h`) e noite (`20h`). Pagamento via Pix, crédito e débito.
- **Cobertura geográfica:**
  - *Rota prioritária em Guarulhos:* Bosque Maia, Centro, Vila Augusta, Macedo, Vila Galvão, Gopoúva, Picanço, Cecap e Jardim Maia.
  - *Sob consulta de rota:* Zona Norte de São Paulo, Zona Leste de São Paulo e outros bairros/regiões.

## Capabilities and Constraints

- **Sem backend de agendamento:** o fluxo de pré-agendamento funciona integralmente no cliente e abre `https://wa.me/5511947626501?text=...` com a ficha preenchida para confirmação humana pela equipe.
- **Fonte única de conteúdo:** todos os textos, lista de serviços (`8` serviços), bairros, turnos, depoimentos, FAQ e contatos ficam centralizados em `src/content/site.ts`.
- **Serviços ofertados:** Consulta Clínica Domiciliar, Medicina Preventiva / Check-up, Vacinação Domiciliar, Acompanhamento de Paciente Crônico, Coleta de Exames Domiciliares, Administração Medicamentosa, Orientação Comportamental / Manejo e Consultoria Online.
- **Decisões em aberto / pendentes de validação clínica:**
  - As 5 etapas da seção `#consulta` (`consultation.steps` em `src/content/site.ts`) estão em rascunho e precisam de validação final da Dra. Gabriella antes da publicação definitiva.
  - As fotos individuais da equipe (`src/assets/dra-gabriella.jpg`, `src/assets/giovana.jpg`, `src/assets/felia-duo.jpg`) aguardam eventual substituição por versões tratadas com o mesmo nome de arquivo; a seção `#consulta` atualmente reutiliza 2 fotos de gatos até haver fotos reais das consultas.

## Brand Commitments

- **Nome oficial:** FELIA Medicina Felina (`@feliapetcare`, `feliaspetcare@gmail.com`).
- **Tom de voz:** acolhedor, calmo, direto e clinicamente seguro — fala com respeito ao ritmo do gato e à preocupação do tutor, sem sensacionalismo, sem jargão excessivo e sem promessas irreais.
- **Restrições de identidade:** sem padrões ilustrados ou caricatos de gatos; sem emojis como ícones funcionais; comunicação sempre centrada em bem-estar felino e manejo Cat Friendly.

## Evidence on Hand

- **Identidade e fotografia real em `src/assets/`:**
  - `src/assets/logo-medicina-felina.png` e `src/assets/logo-felia-emblem.png`
  - `src/assets/felia-duo.jpg`, `src/assets/dra-gabriella.jpg`, `src/assets/giovana.jpg`
  - `src/assets/gatos-sofa.jpg`, `src/assets/hero-cat-home.jpg`, `src/assets/hero-cat-pill.jpg`
- **Depoimentos reais verificados em `src/content/site.ts`:** recados recebidos pelo WhatsApp de Julia (tutora do Mike, Jardim Maia), Lucas (tutor da Kalice e da Lady, Centro) e Julia (tutora da Bebel e do Marquinhos, Vila Rio).
- **Ausências que NÃO devem ser fabricadas:** não inventar estatísticas de atendimentos, notas/avaliações numéricas, selos de premiação, preços fixos, novos depoimentos ou garantias médicas não presentes em `src/content/site.ts`.

## Product Principles

1. **O bem-estar do gato conduz a narrativa:** toda decisão de conteúdo e fluxo reforça redução de estresse, respeito ao território do felino e rigor clínico especializado.
2. **Clareza antes de volume:** cada seção tem uma função clara (confiança, contraste dor × benefício, rotina da visita, prova social, serviços, agendamento e dúvidas), sem ruído ou distrações.
3. **Pré-agendamento sem atrito:** qualquer serviço ou CTA leva direto à ficha já pré-selecionada ou ao WhatsApp com contexto pronto.
4. **Verdade clínica e editorial:** publicar apenas fatos, credenciais, bairros e depoimentos confirmados pela equipe.

## Accessibility & Inclusion

- Conformidade mínima **WCAG AA** (contraste ≥ 4,5:1 para texto normal em superfícies claras e escuras).
- Texto corrido com tamanho legível no celular (mínimo `16px` em mobile), alvos interativos confortáveis ao toque (`≥ 44px`), navegação completa por teclado com link de atalho (`Pular para o conteúdo`) e respeito estrito a `prefers-reduced-motion`.
- Layout responsivo validado em desktop (`1280px`) e mobile (`375px`), sem rolagem horizontal.
