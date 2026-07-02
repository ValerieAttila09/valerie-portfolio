import { useEffect, useMemo, useRef } from "react";
import type { Lang } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";
import { debugAnimation } from "@/lib/debug";

type ExperiencesSectionProps = {
  lang: Lang;
};

export function ExperiencesSection({ lang }: ExperiencesSectionProps) {
  const rootRef = useRef<HTMLElement>(null);
  const t = useMemo(() => getUi(lang), [lang]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      debugAnimation("ExperiencesSection", "Root ref not ready");
      return;
    }

    if (prefersReducedMotion()) {
      debugAnimation("ExperiencesSection", "Reduced motion preference detected");
      return;
    }

    let cleanup = () => {};

    async function run() {
      try {
        debugAnimation("ExperiencesSection", "Starting setup");

        const { gsap, ScrollTrigger } = await loadGsap({ scrollTrigger: true });
        debugAnimation("ExperiencesSection", "GSAP loaded");

        const track = root!.querySelector<HTMLElement>("[data-experience-track]");
        const panels = gsap.utils.toArray<HTMLElement>("[data-experience-panel]", root);

        debugAnimation("ExperiencesSection", {
          trackFound: !!track,
          panelCount: panels.length,
          hasScrollTrigger: !!ScrollTrigger
        });

        if (!track || panels.length < 2 || !ScrollTrigger) {
          debugAnimation("ExperiencesSection", "Missing required elements, aborting");
          return;
        }

        debugAnimation("ExperiencesSection", "Setting up GSAP context");

        const context = gsap.context(() => {
          const getDistance = () => {
            const trackWidth = track.scrollWidth;
            const viewportWidth = window.innerWidth;
            const maxScroll = Math.max(0, trackWidth - viewportWidth);
            debugAnimation("ExperiencesSection - getDistance", {
              trackWidth,
              viewportWidth,
              maxScroll
            });
            return maxScroll;
          };

          const distance = getDistance();

          const horizontalTween = gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: () => {
                const dist = getDistance();
                const endValue = dist > 0 ? `+=${dist}` : "top top";
                debugAnimation("ExperiencesSection - scrollTrigger end", { dist, endValue });
                return endValue;
              },
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              markers: true,
              onUpdate: (self) => {
                debugAnimation("ExperiencesSection - onUpdate", {
                  progress: self.progress.toFixed(2),
                  direction: self.direction
                });
                if (self.getVelocity() > 600) {
                  self.getVelocity = () => 600;
                }
              }
            }
          });

          debugAnimation("ExperiencesSection", `Created horizontalTween, distance=${distance}`);

          panels.forEach((panel, idx) => {
            const image = panel.querySelector<HTMLElement>("[data-experience-media]");
            const copy = panel.querySelector<HTMLElement>("[data-experience-copy]");

            debugAnimation("ExperiencesSection", {
              panel: `Panel ${idx}`,
              hasImage: !!image,
              hasCopy: !!copy
            });

            if (image && copy) {
              gsap
                .timeline({
                  scrollTrigger: {
                    trigger: panel,
                    containerAnimation: horizontalTween,
                    start: "left 80%",
                    end: "right 20%",
                    scrub: 1,
                    markers: false
                  }
                })
                .fromTo(image, { yPercent: -8 }, { yPercent: 8, ease: "none" }, 0)
                .fromTo(copy, { y: 30, opacity: 0.78 }, { y: -10, opacity: 1, ease: "none" }, 0);

              debugAnimation("ExperiencesSection", `Panel ${idx} animation created`);
            }
          });
        }, root!);

        cleanup = () => {
          debugAnimation("ExperiencesSection", "Cleaning up context");
          context.revert();
        };

        debugAnimation("ExperiencesSection", "Setup complete");
      } catch (error) {
        debugAnimation("ExperiencesSection - ERROR", error);
      }
    }

    run();

    return () => {
      debugAnimation("ExperiencesSection", "Cleanup on unmount");
      cleanup();
    };
  }, []);

  return (
    <section
      id="experiences"
      ref={rootRef}
      className="section-rule overflow-hidden bg-background"
      aria-labelledby="experiences-title"
    >
      <div className="container editorial-grid py-16 md:py-20">
        <div className="col-span-1">
          <p className="section-kicker">{t.sections.experiences}</p>
        </div>
        <div className="col-span-1 md:col-span-3">
          <h2 id="experiences-title" className="max-w-5xl font-serif text-5xl leading-none md:text-7xl">
            {t.experiences.heading}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{t.experiences.intro}</p>
        </div>
      </div>

      <div data-experience-track className="flex w-max border-y border-foreground will-change-transform">
        {t.experiences.items.map((item, index) => (
          <article
            key={item.company}
            data-experience-panel
            className="grid min-h-[76vh] w-screen shrink-0 grid-cols-1 border-r border-foreground bg-background md:grid-cols-4"
            aria-labelledby={`experience-${index}`}
          >
            <div className="order-2 col-span-1 grid content-between border-t border-foreground p-6 md:order-1 md:col-span-2 md:border-t-0">
              <div data-experience-copy>
                <p className="section-kicker">
                  0{index + 1} / {item.period}
                </p>
                <h3 id={`experience-${index}`} className="mt-5 max-w-2xl font-serif text-5xl leading-none md:text-7xl">
                  {item.role}
                </h3>
                <p className="mt-5 text-lg font-semibold">{item.company}</p>
                <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">{item.summary}</p>
              </div>
              <ul className="mt-12 grid gap-3 border-t border-foreground pt-5 text-sm font-semibold uppercase tracking-[0.12em] md:grid-cols-2">
                {item.points.map((point) => (
                  <li key={point} className="border-b border-foreground pb-3">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 col-span-1 overflow-hidden bg-muted md:order-2 md:col-span-2">
              <img
                data-experience-media
                src={`https://images.unsplash.com/photo-${item.image}?auto=format&fit=crop&w=1400&q=82`}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full min-h-[44vh] w-full scale-110 object-cover grayscale"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
