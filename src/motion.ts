import { useLayoutEffect, useState } from "react";
import { motionDisabled, saveMotion } from "./preference";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger);

export function useMotion() {
  const [reduced, setReduced] = useState(motionDisabled);
  const [initialLoad, setInitialLoad] = useState(true);
  // With motion off there is no opening spin, so the page is ready at once.
  const [landed, setLanded] = useState(motionDisabled);
  function toggleMotion() {
    saveMotion(!reduced);
    setInitialLoad(false);
    setReduced(!reduced);
  }
  useLayoutEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
    if (reduced) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 801px) and (any-pointer: fine)", () => {
      const lenis = new Lenis({
        autoRaf: true,
        anchors: true,
        prevent: (node) => node.tagName === "DIALOG",
      });

      lenis.on("scroll", ScrollTrigger.update);
      const lock = () =>
        document.querySelector("dialog[open]") ? lenis.stop() : lenis.start();
      const observer = new MutationObserver(lock);
      observer.observe(document.body, {
        attributes: true,
        subtree: true,
        attributeFilter: ["open"],
      });
      return () => {
        observer.disconnect();
        lenis.destroy();
      };
    });
    const ctx = gsap.context(() => {
      gsap.to(".eyes", {
        opacity: 0,
        yPercent: 8,
        scrollTrigger: {
          trigger: ".lead",
          start: "top 8%",
          end: () => "+=" + document.querySelector(".eyes")!.clientHeight,
          scrub: 0.24,
        },
      });
      for (const selector of [
        ".lead h2 span",
        ".columns article",
        ".process > *",
        ".shelf .project-card",
      ]) {
        const items = gsap.utils.toArray<HTMLElement>(selector);
        if (!items.length) continue;
        gsap.from(items, {
          y: 46,
          opacity: 0,
          duration: 0.85,
          stagger: 0.11,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: items[0],
            start: "top 94%",
            toggleActions: "play none none reset",
          },
        });
      }
    });
    return () => {
      ctx.revert();
      media.revert();
    };
  }, [reduced]);
  useLayoutEffect(() => {
    if (reduced || !initialLoad) return;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        onComplete: () => { ScrollTrigger.refresh(); setLanded(true); },
      });
      intro
        .fromTo(
          ".sheet",
          {
            y: "105vh",
            scale: 0.38,
            rotation: -360,
            transformOrigin: "50% 45vh",
          },
          {
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 1.75,
            ease: "power3.inOut",
            clearProps: "transform,transformOrigin",
          },
        )
        .from(
          "h1 .banner text",
          {
            yPercent: 105,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform",
          },
          1.34,
        )
        .from(
          ".eyes img",
          {
            scale: 1.22,
            duration: 1.25,
            ease: "power3.out",
            clearProps: "transform",
          },
          1.32,
        );
    });
    return () => ctx.revert();
  }, [initialLoad, reduced]);
  return { toggleMotion, reduced, landed };
}
