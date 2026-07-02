type GsapBundle = {
  gsap: typeof import("gsap").default;
  ScrollTrigger?: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};

let gsapPromise: Promise<GsapBundle> | undefined;

export function prefersReducedMotion() {
  // Check if user explicitly disabled reduced motion preference
  if (typeof window !== "undefined" && sessionStorage.getItem("disable-reduced-motion") === "true") {
    return false;
  }
  
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function loadGsap(options: { scrollTrigger?: boolean } = {}) {
  if (!gsapPromise) {
    gsapPromise = import("gsap").then(({ default: gsap }) => ({ gsap }));
  }

  if (!options.scrollTrigger) {
    return gsapPromise;
  }

  return gsapPromise.then(async (bundle) => {
    if (bundle.ScrollTrigger) {
      return bundle;
    }

    const { ScrollTrigger } = await import("gsap/ScrollTrigger");
    bundle.gsap.registerPlugin(ScrollTrigger);
    bundle.ScrollTrigger = ScrollTrigger;
    return bundle;
  });
}
