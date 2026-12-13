"use client";

import { useEffect } from "react";

/**
 * A entrada da abertura (#inicio, `.felia-hero-in` em globals.css) é só CSS e roda ao carregar.
 * Como agora a abertura fica embaixo da paisagem, ela terminaria escondida. Este componente
 * segura essas animações no quadro inicial e as solta quando a abertura entra na tela.
 * Sem JS, ou se a abertura já estiver visível ao carregar, tudo roda normalmente; quem pediu
 * menos movimento não tem animação nenhuma (o CSS nem a define).
 */
export function HeroReveal({ targetId }: { targetId: string }) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.7) return;

    const animations = el.getAnimations({ subtree: true });
    for (const a of animations) {
      a.pause();
      a.currentTime = 0;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        for (const a of animations) a.play();
        observer.disconnect();
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      for (const a of animations) if (a.playState === "paused") a.finish();
    };
  }, [targetId]);

  return null;
}
