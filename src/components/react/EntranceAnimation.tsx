import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";
import { debugAnimation } from "@/lib/debug";

type EntranceAnimationProps = {
  fullName: string;
  initials: string;
};

export function EntranceAnimation({ fullName, initials }: EntranceAnimationProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      debugAnimation("EntranceAnimation", "Root ref not ready");
      return;
    }

    // Check if already played
    const alreadyPlayed = sessionStorage.getItem("portfolio-entrance-played") === "true";
    debugAnimation("EntranceAnimation - sessionStorage check", { alreadyPlayed });

    if (alreadyPlayed) {
      debugAnimation("EntranceAnimation", "Already played, removing element");
      root.remove();
      return;
    }

    const reducedMotion = prefersReducedMotion();
    debugAnimation("EntranceAnimation - prefersReducedMotion", { reducedMotion });

    if (reducedMotion) {
      debugAnimation("EntranceAnimation", "⚠️ Reduced motion preference detected, skipping animation. Run: sessionStorage.setItem('disable-reduced-motion', 'true'); location.reload();");
      root.remove();
      return;
    }

    let cancelled = false;
    const originalOverflow = document.body.style.overflow;

    // Wait for DOM to be ready - give more time for Header to hydrate
    const startAnimation = () => {
      debugAnimation("EntranceAnimation", "Starting animation setup");

      const navBrand = document.querySelector<HTMLElement>("[data-nav-brand]");
      if (!navBrand) {
        debugAnimation("EntranceAnimation", "❌ WARNING: [data-nav-brand] not found!");
        root.remove();
        return;
      }

      debugAnimation("EntranceAnimation", "✓ Found nav-brand element");

      const name = root.querySelector<HTMLElement>("[data-entrance-name]");
      const mark = root.querySelector<HTMLElement>("[data-entrance-mark]");

      if (!name || !mark) {
        debugAnimation("EntranceAnimation", `❌ Missing elements: name=${!!name}, mark=${!!mark}`);
        root.remove();
        return;
      }

      debugAnimation("EntranceAnimation", "✓ Found entrance elements (name, mark)");

      async function runAnimation() {
        try {
          debugAnimation("EntranceAnimation", "Loading GSAP...");
          const { gsap } = await loadGsap();

          if (cancelled) {
            debugAnimation("EntranceAnimation", "Animation cancelled");
            return;
          }

          debugAnimation("EntranceAnimation", "✓ GSAP loaded, starting timeline");

          document.body.style.overflow = "hidden";

          const navRect = navBrand!.getBoundingClientRect();
          const markRect = mark!.getBoundingClientRect();
          const targetX = navRect.left + navRect.width / 2 - (markRect.left + markRect.width / 2);
          const targetY = navRect.top + navRect.height / 2 - (markRect.top + markRect.height / 2);

          debugAnimation("EntranceAnimation - Timeline", {
            step: "calculating positions",
            navRect: { left: navRect.left, top: navRect.top, width: navRect.width, height: navRect.height },
            targetX,
            targetY
          });

          gsap
            .timeline({
              defaults: { ease: "power3.inOut" },
              onComplete: () => {
                debugAnimation("EntranceAnimation", "✓ Animation completed!");
                sessionStorage.setItem("portfolio-entrance-played", "true");
                document.body.style.overflow = originalOverflow;
                root!.remove();
              }
            })
            .set(root, { autoAlpha: 1 })
            .set(navBrand, { autoAlpha: 0 })
            .fromTo(name, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 })
            .to(name, { y: -18, autoAlpha: 0, duration: 0.45, delay: 0.45 })
            .fromTo(mark, { y: 18, autoAlpha: 0, scale: 0.9 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.45 }, "<0.1")
            .to(mark, { x: targetX, y: targetY, scale: 0.36, duration: 0.9, delay: 0.15 })
            .to(navBrand, { autoAlpha: 1, duration: 0.5 }, "-=0.4")
            .to(root, { autoAlpha: 0, duration: 0.25 }, "-=0.15");
        } catch (error) {
          debugAnimation("EntranceAnimation - ❌ ERROR", error);
          document.body.style.overflow = originalOverflow;
          root!.remove();
        }
      }

      runAnimation();
    };

    // Start immediately but allow for hydration
    const timer = window.setTimeout(startAnimation, 50);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[80] grid place-items-center bg-background opacity-0 will-change-transform"
      style={{ pointerEvents: "none" }}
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
