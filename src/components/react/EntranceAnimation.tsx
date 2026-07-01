import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

type EntranceAnimationProps = {
  fullName: string;
  initials: string;
};

export function EntranceAnimation({ fullName, initials }: EntranceAnimationProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const navBrand = document.querySelector<HTMLElement>("[data-nav-brand]");

    if (!root || !navBrand) {
      return;
    }
    const rootElement = root;
    const navBrandElement = navBrand;

    const alreadyPlayed = sessionStorage.getItem("portfolio-entrance-played") === "true";
    if (alreadyPlayed || prefersReducedMotion()) {
      rootElement.remove();
      navBrandElement.style.opacity = "1";
      return;
    }

    const originalOverflow = document.body.style.overflow;
    let cancelled = false;

    async function run() {
      document.body.style.overflow = "hidden";
      navBrandElement.style.opacity = "0";

      const { gsap } = await loadGsap();
      if (cancelled) {
        return;
      }

      const name = rootElement.querySelector<HTMLElement>("[data-entrance-name]");
      const mark = rootElement.querySelector<HTMLElement>("[data-entrance-mark]");

      if (!name || !mark) {
        return;
      }

      const navRect = navBrandElement.getBoundingClientRect();
      const markRect = mark.getBoundingClientRect();
      const targetX = navRect.left + navRect.width / 2 - (markRect.left + markRect.width / 2);
      const targetY = navRect.top + navRect.height / 2 - (markRect.top + markRect.height / 2);

      gsap
        .timeline({
          defaults: { ease: "power3.inOut" },
          onComplete: () => {
            sessionStorage.setItem("portfolio-entrance-played", "true");
            navBrandElement.style.opacity = "1";
            document.body.style.overflow = originalOverflow;
            rootElement.remove();
          }
        })
        .set(root, { autoAlpha: 1 })
        .fromTo(name, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 })
        .to(name, { y: -18, autoAlpha: 0, duration: 0.45, delay: 0.45 })
        .fromTo(mark, { y: 18, autoAlpha: 0, scale: 0.9 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.45 }, "<0.1")
        .to(mark, { x: targetX, y: targetY, scale: 0.36, duration: 0.9, delay: 0.15 })
        .to(root, { autoAlpha: 0, duration: 0.25 }, "-=0.15");
    }

    const timer = window.setTimeout(() => {
      run();
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      navBrandElement.style.opacity = "1";
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[80] grid place-items-center bg-background opacity-0"
      aria-hidden="true"
    >
      <div className="container editorial-grid items-center">
        <div className="col-span-1 hidden border-t border-foreground md:block" />
        <div className="col-span-1 text-center md:col-span-2">
          <p data-entrance-name className="font-serif text-6xl leading-none md:text-9xl">
            {fullName}
          </p>
          <p
            data-entrance-mark
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-8xl font-bold leading-none md:text-[12rem]"
          >
            {initials}
          </p>
        </div>
        <div className="col-span-1 hidden border-t border-foreground md:block" />
      </div>
    </div>
  );
}
