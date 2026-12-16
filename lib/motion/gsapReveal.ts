"use client";

export function scheduleIdleGsapReveal(root: HTMLElement | null): () => void {
  if (!root || typeof window === "undefined") {
    return () => {};
  }

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotionQuery.matches) {
    return () => {};
  }

  let cancelled = false;
  let revertFn: (() => void) | null = null;
  let idleHandle: number | null = null;
  let timeoutHandle: ReturnType<typeof setTimeout> | null = null;

  const bootGsap = async () => {
    if (cancelled) return;

    const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]);

    if (cancelled) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = gsap.timeline({ defaults: { ease: "power2.out" } });
      hero
        .fromTo("[data-hero-copy]", { y: 14 }, { y: 0, duration: 0.55, clearProps: "transform" })
        .fromTo(
          "[data-hero-visual]",
          { scale: 0.985 },
          { scale: 1, duration: 0.65, clearProps: "transform" },
          "-=0.28",
        );

      gsap.utils.toArray<HTMLElement>("[data-scroll-reveal]", root).forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-stagger]", root).forEach((group) => {
        const items = Array.from(group.children).filter(
          (item): item is HTMLElement => item instanceof HTMLElement,
        );
        if (!items.length) return;
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: { trigger: group, start: "top 90%", once: true },
          },
        );
      });
    });

    revertFn = () => mm.revert();
  };

  if ("requestIdleCallback" in window) {
    idleHandle = window.requestIdleCallback(() => {
      void bootGsap();
    }, { timeout: 600 });
  } else {
    timeoutHandle = setTimeout(() => {
      void bootGsap();
    }, 120);
  }

  return () => {
    cancelled = true;
    if (idleHandle !== null && "cancelIdleCallback" in window) {
      window.cancelIdleCallback(idleHandle);
    }
    if (timeoutHandle !== null) {
      clearTimeout(timeoutHandle);
    }
    revertFn?.();
  };
}
