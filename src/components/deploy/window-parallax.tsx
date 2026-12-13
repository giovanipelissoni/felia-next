import Image from "next/image";
import logo from "@/assets/logo-felia-wordmark.svg";
import logoLight from "@/assets/logo-felia-wordmark-light.svg";
import { CuriousCat } from "@/components/deploy/curious-cat";
import { ParallaxLayer, ParallaxScrolling, type ParallaxDepth } from "@/components/ui/parallax-scrolling";
import { windowScene } from "@/content/site";

/*
  Variante B da paisagem (rota /parallax#b): o gatinho na janela de casa, com o skyline de
  São Paulo ao fundo. Mesma técnica da horizon-parallax.tsx: camadas com viewBox largo
  (1920×1100, `xMidYMax slice`), em que só o miolo (x ≈ 780–1140) aparece no celular.
  No miolo os prédios ficam abaixo de y ≈ 560, para não encostar na logo.
*/
const viewBox = "0 0 1920 1100";

const depths: readonly ParallaxDepth[] = [
  { layer: "night", opacity: 1, ease: "power2.out" },
  { layer: "1", yPercent: 45 },
  { layer: "2", yPercent: 28 },
  { layer: "dusk", opacity: 0.55, ease: "power2.out" },
  { layer: "lights", opacity: 1, ease: "power3.out" },
  { layer: "3", yPercent: 40 },
  { layer: "logo-night", opacity: 1, ease: "power2.out" },
  { layer: "5", yPercent: -10, scale: 1.08 },
];

/** Gerador fixo (mesma cidade em todo carregamento). */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const inCenter = (x: number) => x > 700 && x < 1220;
const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;

/** Skyline distante: torres estreitas, o Banespa (escalonado, com mastro) e duas antenas da Paulista. */
const farSkyline = (() => {
  const rnd = seeded(7);
  let d = "";
  for (let x = -20; x < 1940;) {
    const w = Math.round(40 + rnd() * 70);
    const top = Math.round(inCenter(x) ? 610 + rnd() * 80 : 470 + rnd() * 200);
    d += rect(x, top, w, 1100 - top);
    x += w + Math.round(rnd() * 10);
  }
  // Banespa (Altino Arantes)
  d += rect(1036, 596, 68, 504) + rect(1048, 574, 44, 30) + rect(1060, 556, 20, 22) + rect(1068, 540, 4, 18);
  // antenas
  d += "M1488 1100L1497 420h6L1512 1100Z" + rect(1478, 560, 44, 6);
  d += "M408 1100L417 450h6L432 1100Z" + rect(398, 590, 44, 6);
  return d;
})();

/** Prédios mais perto: vidros das janelas (de dia) e as que acendem à noite. */
const { midSkyline, glass, lights } = (() => {
  const rnd = seeded(21);
  let mid = "";
  let lit = "";
  let all = "";
  for (let x = -40; x < 1960;) {
    const w = Math.round(100 + rnd() * 110);
    const top = Math.round(inCenter(x) ? 700 + rnd() * 80 : 610 + rnd() * 170);
    mid += rect(x, top, w, 1100 - top);
    for (let wy = top + 24; wy < 1000; wy += 34) {
      for (let wx = x + 14; wx < x + w - 20; wx += 26) {
        all += rect(wx, wy, 12, 16);
        if (rnd() < 0.3) lit += rect(wx, wy, 12, 16);
      }
    }
    x += w + Math.round(6 + rnd() * 12);
  }
  return { midSkyline: mid, glass: all, lights: lit };
})();

const stars = (() => {
  const rnd = seeded(3);
  return Array.from({ length: 40 }, () => ({
    x: Math.round(rnd() * 1920),
    y: Math.round(170 + rnd() * 330),
    r: 1.2 + rnd() * 2,
    o: 0.45 + rnd() * 0.5,
  }));
})();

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

/** Cortina presa de lado (amarrada com uma fita rosa). A da direita é a mesma, espelhada. */
function Curtain({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden focusable="false" className={className}>
      <path fill="var(--felia-cream)" d="M0 0H100C82 220 44 420 24 560C42 690 70 860 80 1000H0Z" />
      <path
        fill="none"
        stroke="var(--felia-sand)"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
        d="M30 0C28 200 16 420 12 560M62 0C54 220 32 420 18 560M14 580C24 720 40 880 44 1000"
      />
      <rect x="0" y="546" width="34" height="26" rx="6" fill="var(--felia-rose)" />
    </svg>
  );
}

const jamb = "absolute inset-y-0 w-[clamp(14px,2.5vw,40px)] bg-petrol-deep";
const sillHeight = "h-[clamp(56px,11%,110px)]";

/**
 * Paisagem variante B: céu blush, sol rosa se pondo atrás do skyline de São Paulo (água clara
 * ao fundo, água mais perto), a logo no céu e, na frente, a janela da casa (moldura petróleo,
 * cortinas creme presas com fita rosa e o parapeito) com o gatinho curioso apoiado nele.
 * A promessa sem texto: ele está em casa, olhando o mundo pela janela, e a FELIA vai até ele.
 * Ao rolar, a cidade desce atrás da moldura, a noite chega e as janelas dos prédios acendem.
 */
export function WindowParallax() {
  return (
    <section
      id="topo"
      data-surface="light"
      aria-label={windowScene.label}
      className="relative isolate h-svh min-h-[560px] overflow-hidden bg-blush"
    >
      <span id="b" aria-hidden className="absolute top-0" />
      <div className="absolute inset-x-0 top-0 h-[120%]">
        <ParallaxScrolling depths={depths}>
          {/* noite: céu petróleo escuro com estrelas, aparece ao rolar */}
          <div data-parallax-layer="night" style={{ opacity: 0 }} className="absolute inset-0 bg-petrol-deep">
            <Layer>
              {stars.map((st, i) => (
                <circle key={i} cx={st.x} cy={st.y} r={st.r} fill="var(--felia-cream)" opacity={st.o} />
              ))}
            </Layer>
          </div>

          {/* 1 · longe: sol e skyline distante (Banespa e antenas da Paulista) */}
          <ParallaxLayer layer="1">
            <Layer className="felia-scene-in felia-scene-sun">
              {/* Celular: só o miolo aparece, então o sol vem para trás do Banespa, menor. */}
              <circle cx="1335" cy="600" r="112" fill="var(--felia-rose)" className="max-sm:hidden" />
              <circle cx="1070" cy="600" r="56" fill="var(--felia-rose)" className="sm:hidden" />
            </Layer>
            <Layer className="felia-scene-in">
              <path fill="var(--felia-aqua-soft)" d={farSkyline} />
            </Layer>
          </ParallaxLayer>

          {/* 2 · meio: prédios mais perto */}
          <ParallaxLayer layer="2">
            <div style={delay(180)} className="felia-scene-in absolute inset-0">
              <Layer>
                <path fill="var(--felia-aqua)" d={midSkyline} />
                {/* vidros das janelas durante o dia */}
                <path fill="var(--felia-aqua-soft)" opacity="0.6" d={glass} />
              </Layer>
            </div>
          </ParallaxLayer>

          {/* lusco-fusco sobre o sol e a cidade */}
          <div data-parallax-layer="dusk" style={{ opacity: 0 }} className="absolute inset-0 bg-petrol-deep" />

          {/* janelas acesas: andam junto com a camada 2, mas ficam acima do lusco-fusco */}
          <ParallaxLayer layer="2">
            <div data-parallax-layer="lights" style={{ opacity: 0 }} className="absolute inset-0">
              <Layer>
                <path fill="var(--felia-blush)" d={lights} />
              </Layer>
            </div>
          </ParallaxLayer>

          {/* 3 · a logo, no céu acima da cidade */}
          <ParallaxLayer layer="3">
            <div className="absolute inset-x-0 bottom-[51%] flex justify-center px-6">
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

          {/*
            A janela da casa: fica parada em relação à seção (a cidade é que se move atrás dela).
            O contêiner tem 120% da altura da seção, por isso a caixa de 83,333%.
          */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[83.333%]">
            <Curtain
              className={`absolute top-0 left-[clamp(14px,2.5vw,40px)] w-[clamp(70px,11vw,180px)] max-sm:hidden bottom-[clamp(56px,11%,110px)]`}
            />
            <Curtain
              className={`absolute top-0 right-[clamp(14px,2.5vw,40px)] w-[clamp(70px,11vw,180px)] -scale-x-100 max-sm:hidden bottom-[clamp(56px,11%,110px)]`}
            />
            <div className={`${jamb} left-0 border-r-4 border-petrol`} />
            <div className={`${jamb} right-0 border-l-4 border-petrol`} />
            <div className="absolute inset-x-0 top-0 h-3.5 border-b-4 border-petrol bg-petrol-deep" />
            <div className={`absolute inset-x-0 bottom-0 ${sillHeight} border-t-[6px] border-petrol bg-petrol-deep`} />
          </div>

          {/* 5 · o gatinho, com as patas na beirada do parapeito */}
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
