function initBellaAnimations() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progressBar = document.querySelector(".scroll-progress");

  if (progressBar) {
    window.addEventListener(
      "scroll",
      () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
        progressBar.style.width = `${pct}%`;
      },
      { passive: true }
    );
  }

  if (prefersReduced || typeof window.gsap === "undefined") {
    document.querySelectorAll(".gsap-fade, .gsap-hero, .gsap-wipe").forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.clipPath = "none";
    });
    return;
  }

  const gsap = window.gsap;
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (hasFinePointer) {
    const cursor = document.createElement("div");
    cursor.className = "custom-cursor";
    document.body.appendChild(cursor);

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.28, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.28, ease: "power3" });

    window.addEventListener("mousemove", (e) => {
      cursor.classList.add("is-visible");
      xTo(e.clientX);
      yTo(e.clientY);
    });

    document.querySelectorAll("a, button, .editorial-card, .filter-btn").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
    });

    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        gsap.to(btn, { x, y, duration: 0.3, ease: "power2.out" });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" });
      });
    });
  }

  const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

  const heroMasks = document.querySelectorAll(".hero-mask-line");
  if (heroMasks.length) {
    heroTimeline.from(heroMasks, {
      yPercent: 110,
      opacity: 0,
      duration: 0.95,
      stagger: 0.1
    });
  }

  const heroItems = document.querySelectorAll(".gsap-hero");
  if (heroItems.length) {
    heroTimeline.from(
      heroItems,
      {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08
      },
      "-=0.55"
    );
  }

  const heroFloats = document.querySelectorAll(".hero-float-card");
  if (heroFloats.length) {
    heroTimeline.from(
      heroFloats,
      {
        y: 34,
        scale: 0.94,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09
      },
      "-=0.5"
    );
  }

  document.querySelectorAll(".connector-path").forEach((path) => {
    const length = path.getTotalLength ? path.getTotalLength() : 280;
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.4,
      delay: 0.45,
      ease: "power2.inOut"
    });
  });

  if (window.ScrollTrigger) {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const speed = Number(el.getAttribute("data-parallax")) || -36;
        gsap.to(el, {
          y: speed,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("section") || el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9
          }
        });
      });

      document.querySelectorAll("[data-scrub-rotate]").forEach((el) => {
        gsap.to(el, {
          rotation: 120,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("section") || el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      });
    });

    gsap.utils.toArray(".gsap-fade").forEach((el) => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true
        }
      });
    });

    gsap.utils.toArray(".gsap-stagger-group").forEach((group) => {
      const children = group.querySelectorAll(".gsap-stagger-item");
      if (!children.length) return;
      gsap.from(children, {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: group,
          start: "top 84%",
          once: true
        }
      });
    });

    gsap.utils.toArray(".gsap-wipe").forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: "inset(8% 0% 8% 0% round 28px)", scale: 1.04 },
        {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          scale: 1,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true
          }
        }
      );
    });
  }
}

document.addEventListener("DOMContentLoaded", initBellaAnimations);
