import Image from "next/image";
import logo from "@/assets/logo-felia-wordmark.svg";
import logoLight from "@/assets/logo-felia-wordmark-light.svg";
import { CuriousCat } from "@/components/deploy/curious-cat";
import { ParallaxLayer, ParallaxScrolling, type ParallaxDepth } from "@/components/ui/parallax-scrolling";
import { horizon } from "@/content/site";

/*
  Todas as camadas de paisagem usam o mesmo viewBox largo (1920×1100) com `xMidYMax slice`:
  a altura sempre preenche a camada (as posições verticais batem em qualquer tela) e as
  laterais são cortadas. O miolo aparece até no celular: ali ficam o pico, a logo e o gato.
*/
const viewBox = "0 0 1920 1100";

/**
 * Profundidades: sol e serras descem (ficam "longe"), a logo afunda devagar e o gato
 * (camada 5) sobe e cresce um pouco, como se chegasse perto da tela.
 * Ao mesmo tempo o dia vira noite: o céu escurece com estrelas, as serras ficam no lusco-fusco
 * e a logo troca para a versão clara. `power2.out` faz a noite chegar logo no começo da rolagem.
 */
const depths: readonly ParallaxDepth[] = [
  { layer: "night", opacity: 1, ease: "power2.out" },
  { layer: "1", yPercent: 70 },
  { layer: "2", yPercent: 55 },
  { layer: "dusk", opacity: 0.55, ease: "power2.out" },
  { layer: "3", yPercent: 40 },
  { layer: "logo-night", opacity: 1, ease: "power2.out" },
  { layer: "4", yPercent: 10 },
  { layer: "5", yPercent: -10, scale: 1.08 },
];

/** Estrelas do céu noturno: posições fixas (geradas uma vez), só na metade de cima. */
const stars = Array.from({ length: 46 }, (_, i) => {
  const r = (n: number) => (((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1) + 1) % 1;
  return { x: Math.round(r(1) * 1920), y: Math.round(170 + r(2) * 380), r: 1.2 + r(3) * 2.2, o: 0.45 + r(4) * 0.55 };
});

const delay = (ms: number) => ({ "--scene-delay": `${ms}ms` }) as React.CSSProperties;

function Layer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      focusable="false"
      className={`absolute inset-0 size-full ${className ?? ""}`}
    >
      {children}
    </svg>
  );
}

/**
 * Paisagem em parallax acima da abertura (#inicio): céu blush, sol rosa atrás da serra água clara,
 * a serra água com a logo da FELIA no alto do pico e, na frente, um gatinho curioso
 * espiando por cima da borda, com as patas apoiadas no começo da abertura petróleo.
 * Ao carregar, a cena se monta em sequência (globals.css · felia-scene-*); ao rolar, as
 * serras descem, a logo afunda atrás da cabeça do gato, ele sobe um pouco em direção à tela
 * e a tarde vira noite, desembocando na abertura petróleo sem corte.
 * Motor: components/ui/parallax-scrolling.tsx (Osmo via 21st). Cores só da paleta da marca.
 */
export function HorizonParallax() {
  return (
    <section
      id="topo"
      data-surface="light"
      aria-label={horizon.label}
      className="relative isolate h-svh min-h-[560px] overflow-hidden bg-blush"
    >
      <div className="absolute inset-x-0 top-0 h-[120%]">
        <ParallaxScrolling depths={depths}>
          {/* noite: céu petróleo escuro com estrelas, aparece ao rolar (começa transparente) */}
          <div data-parallax-layer="night" style={{ opacity: 0 }} className="absolute inset-0 bg-petrol-deep">
            <Layer>
              {stars.map((st, i) => (
                <circle key={i} cx={st.x} cy={st.y} r={st.r} fill="var(--felia-cream)" opacity={st.o} />
              ))}
            </Layer>
          </div>

          {/* 1 · longe: sol nascendo e serra água clara */}
          <ParallaxLayer layer="1">
            <Layer className="felia-scene-in felia-scene-sun">
              {/* Desktop: sol à direita do pico. Celular: a cena corta as laterais (só o miolo x ≈ 780–1140
                aparece), então o sol vem para perto do pico, menor, para não sumir. */}
              <circle cx="1335" cy="615" r="118" fill="var(--felia-rose)" className="max-sm:hidden" />
              <circle cx="1072" cy="606" r="66" fill="var(--felia-rose)" className="sm:hidden" />
            </Layer>
            <Layer className="felia-scene-in">
              <path
                fill="var(--felia-aqua-soft)"
                d="M0 705 L150 642 L300 672 L465 602 L600 652 L740 612 L885 662 L1010 622 L1135 585 L1265 642 L1405 602 L1565 652 L1725 612 L1920 655 V1100 H0 Z"
              />
            </Layer>
          </ParallaxLayer>

          {/* 2 · meio: serra água, com o pico no centro (clara para o gato petróleo se destacar) */}
          <ParallaxLayer layer="2">
            <div style={delay(180)} className="felia-scene-in absolute inset-0">
              <Layer>
                <path
                  fill="var(--felia-aqua)"
                  d="M0 790 L130 745 L270 772 L420 705 L560 742 L690 712 L820 730 L900 640 L945 575 Q975 548 1005 575 L1060 640 L1185 668 L1295 632 L1425 702 L1565 668 L1725 730 L1920 698 V1100 H0 Z"
                />
              </Layer>
            </div>
          </ParallaxLayer>

          {/* lusco-fusco sobre o sol e as serras (a logo e o gato ficam por cima, sem escurecer) */}
          <div data-parallax-layer="dusk" style={{ opacity: 0 }} className="absolute inset-0 bg-petrol-deep" />

          {/* 3 · a logo, no alto da montanha */}
          <ParallaxLayer layer="3">
            <div className="absolute inset-x-0 bottom-[51%] flex justify-center px-6">
              {/* As duas versões empilhadas: a clara aparece por cima quando anoitece. */}
              <div style={delay(520)} className="felia-scene-in felia-scene-logo grid w-[clamp(220px,30vw,440px)]">
                <Image src={logo} alt="" priority unoptimized className="col-start-1 row-start-1 h-auto w-full" />
                <Image
                  src={logoLight}
                  alt=""
                  unoptimized
                  data-parallax-layer="logo-night"
                  style={{ opacity: 0 }}
                  className="col-start-1 row-start-1 h-auto w-full"
                />
              </div>
            </div>
          </ParallaxLayer>

          {/* 4 · perto: colinas petróleo escuro que emendam na abertura */}
          <ParallaxLayer layer="4">
            <div style={delay(320)} className="felia-scene-in absolute inset-0">
              <Layer>
                <path
                  fill="var(--felia-petrol-deep)"
                  d="M0 880 C220 850 420 872 640 858 C820 846 1100 846 1300 860 C1520 875 1720 850 1920 866 V1100 H0 Z"
                />
              </Layer>
            </div>
          </ParallaxLayer>

          {/*
            5 · o gatinho curioso. Fica preso à borda de baixo da seção (que é 1/1,2 do
            contêiner: daí os 16,667%) e cresce a partir da base, onde estão as patas.
          */}
          <div
            data-parallax-layer="5"
            className="pointer-events-none absolute inset-x-0 bottom-[16.667%] flex origin-bottom justify-center will-change-transform"
          >
            <div style={delay(950)} className="felia-scene-cat">
              <CuriousCat className="block h-auto w-[min(86vw,60svh,560px)]" />
            </div>
          </div>
        </ParallaxScrolling>
      </div>
    </section>
  );
}
