import Image from "next/image";
import logo from "@/assets/logo-felia-wordmark.svg";
import sky from "@/assets/Parallax-sofa/sofa-1-ceu.webp";
import wall from "@/assets/Parallax-sofa/sofa-2-parede.webp";
import sofa from "@/assets/Parallax-sofa/sofa-4-sofa.webp";
import { ParallaxLayer, ParallaxScrolling, type ParallaxDepth } from "@/components/ui/parallax-scrolling";
import { sofaScene } from "@/content/site";

/*
  Variante C da paisagem (rota /parallax/sofa): ilustrações geradas no Nano Banana
  (src/assets/Parallax-sofa), 2720×1530 (16:9), com o verde das camadas 2 e 4 já removido.

  Cada camada desenha um "palco" 16:9 com a altura da camada (largura ≈ 251svh, por isso o
  `sizes`). As posições abaixo são em % desse palco, então batem em qualquer tela. As laterais
  do palco são cortadas: no desktop ele fica centrado; abaixo de lg desliza para 37%, para o
  gato (x ≈ 33–43%) ficar no meio da tela do celular, com a janela (29–71%) atrás dele.
*/
const stage =
  "absolute bottom-0 left-[37%] h-full aspect-video min-w-full -translate-x-[37%] lg:left-1/2 lg:-translate-x-1/2";

/** O vidro da janela no palco: x 30,7–69,3%, y 23,8–58,7%. O céu entra um pouco por trás da moldura. */
const glass = "absolute left-[29.5%] bottom-[40.5%] w-[41%] aspect-video";

/**
 * Profundidades: o céu da janela desce mais que a parede (fica "longe"), a logo flutua nele,
 * a parede quase não se mexe e o sofá com o gato sobe e cresce um pouco, vindo para a tela.
 * Enquanto isso a sala escurece (`dusk`) e desemboca na abertura petróleo.
 */
const depths: readonly ParallaxDepth[] = [
  { layer: "1", yPercent: 16 },
  { layer: "3", yPercent: 22 },
  { layer: "2", yPercent: 6 },
  { layer: "dusk", opacity: 0.45, ease: "power1.in" },
  { layer: "4", yPercent: -4, scale: 1.05 },
];

const delay = (ms: number) => ({ "--scene-delay": `${ms}ms` }) as React.CSSProperties;

function Art({ src, sizes = "max(100vw, 251svh)" }: { src: typeof sky; sizes?: string }) {
  return <Image src={src} alt="" fill priority sizes={sizes} className="object-cover object-bottom" />;
}

/**
 * Paisagem C acima da abertura (#inicio): uma sala no fim da tarde, vista de trás do sofá.
 * O gato está sentado no encosto, de costas, olhando o pôr do sol pela janela; a luz entra em
 * faixas pela parede e a logo da FELIA aparece no céu, por trás do vidro.
 * Ao carregar, o sol sobe na janela, a logo aparece e o sofá com o gato surge de baixo.
 * Motor: components/ui/parallax-scrolling.tsx (Osmo via 21st).
 */
export function SofaParallax() {
  return (
    <section
      id="topo"
      data-surface="light"
      aria-label={sofaScene.label}
      // Fundo na cor do alto do céu: se o céu descer além da borda, a emenda não aparece.
      className="relative isolate h-svh min-h-[560px] overflow-hidden bg-[#fcdbe2]"
    >
      <div className="absolute inset-x-0 top-0 h-[120%]">
        <ParallaxScrolling depths={depths}>
          {/* 1 · longe: o céu, o sol e os telhados, encaixados no vidro da janela */}
          <ParallaxLayer layer="1">
            <div className={stage}>
              <div className={glass}>
                <div className="felia-scene-in felia-scene-sun absolute inset-0">
                  <Art src={sky} sizes="max(41vw, 103svh)" />
                </div>
              </div>
            </div>
          </ParallaxLayer>

          {/* 3 · a logo, no céu: fica atrás da parede, então só aparece dentro da janela */}
          <ParallaxLayer layer="3">
            <div className="absolute inset-x-0 bottom-[56%] flex justify-center px-6">
              <div style={delay(450)} className="felia-scene-in felia-scene-logo w-[clamp(180px,22vw,340px)]">
                <Image src={logo} alt="" priority unoptimized className="h-auto w-full" />
              </div>
            </div>
          </ParallaxLayer>

          {/* 2 · meio: a parede creme com a janela vazada e as faixas de luz */}
          <ParallaxLayer layer="2">
            <div className={stage}>
              <Art src={wall} />
            </div>
          </ParallaxLayer>

          {/* a sala escurece ao rolar (o sofá e o gato ficam por cima) */}
          <div data-parallax-layer="dusk" style={{ opacity: 0 }} className="absolute inset-0 bg-petrol-deep" />

          {/* 4 · perto: o sofá e o gato no encosto. Cresce a partir da base. */}
          <ParallaxLayer layer="4" className="origin-bottom">
            {/* A entrada fica num elemento de dentro: o `translate` da animação apagaria o deslocamento do palco. */}
            <div style={delay(250)} className="felia-scene-in absolute inset-0">
              <div className={stage}>
                <Art src={sofa} />
              </div>
            </div>
          </ParallaxLayer>
        </ParallaxScrolling>
      </div>

      {/* Passagem para a abertura petróleo, sem emenda */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-10 h-[16%] bg-linear-to-b from-petrol-deep/0 to-petrol-deep" />
      <div aria-hidden className="absolute inset-x-0 -bottom-px z-10 h-0.5 bg-petrol-deep" />
    </section>
  );
}
