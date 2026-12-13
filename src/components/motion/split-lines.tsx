import { Fragment } from "react";

/**
 * Palavras de um título subindo de uma máscara, uma depois da outra, quando o título entra na
 * tela (mesmo gesto das linhas da abertura). Vai dentro de um título com `data-reveal` e
 * `data-split`, numa seção que tenha o <Reveal />; o estilo fica em globals.css (.felia-word).
 * Sem JS ou com menos movimento, o título aparece pronto. O texto continua um texto só para
 * leitores de tela e para a busca.
 *
 * Uso: <SectionTitle data-reveal data-split><SplitLines text={...} /></SectionTitle>
 */
export function SplitLines({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <Fragment key={`${word}-${i}`}>
      <span className="felia-word" style={{ "--i": i } as React.CSSProperties}>
        <span>{word}</span>
      </span>
      {i < words.length - 1 && " "}
    </Fragment>
  ));
}
