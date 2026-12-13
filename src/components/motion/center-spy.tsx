"use client";

import { useEffect, useRef } from "react";

/**
 * Acende um item por vez: dentro do elemento pai deste componente, o item com `data-spy` que
 * passa pela faixa do meio da tela ganha `data-active` (e os outros perdem). O primeiro já
 * começa aceso; o último continua aceso depois que a lista passa. O visual fica nas classes
 * `group-data-active/...` de cada item. Sem JS, nenhum item fica apagado.
 */
export function CenterSpy() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const scope = ref.current?.parentElement;
    if (!scope) return;
    const items = Array.from(scope.querySelectorAll<HTMLElement>("[data-spy]"));
    if (!items.length) return;

    const activate = (target: Element) => {
      for (const el of items) el.toggleAttribute("data-active", el === target);
    };
    scope.setAttribute("data-spy-ready", "");
    activate(items[0]);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) activate(entry.target);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return <span ref={ref} hidden />;
}
