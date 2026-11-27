import "./Hero.css";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./Navbar";
import About from "./About";
import Quality from "./Quality";

import Interior from "./Interior";
import BuiltDifferentSection from "./BuiltDifferentSection";
import Service from "./Service";
import Trusted from "./Trusted";
import Team from "./Team";
import Footer from "./Footer";
import Stats from "./Stats";

gsap.registerPlugin(ScrollTrigger);
// Mobile browsers resize the viewport as their URL bar shows/hides
// while scrolling — without this, ScrollTrigger treats that as a
// real resize and can cause a visible jump/glitch mid-scroll.
ScrollTrigger.config({ ignoreMobileResize: true });

/* ============================================================
   HERO: SCROLL-SCRUBBED "ZOOM INTO THE BUILDING" ANIMATION
   ============================================================
   No 3D engine needed. It is layered 2D images + a text mask, all
   driven by ONE GSAP timeline that is scrubbed by scroll (Lenis
   smooths the scroll). Scroll down = plays forward, up = reverses.

   Scenes (timeline units, see TIMELINE below):
   1. Headline + building sit on the sky.
   2. Building zooms in (camera-moving-forward feel), headline fades,
      clouds rise in front of the building (parallax = depth).
   3. The big brand word appears with the building photo visible
      INSIDE the letters (CSS background-clip:text), then settles.
   4. Everything fades to white -> the next section (About) scrolls in.

   IMAGES (put them in  public/images/ ):
   - hero_bg1.png : sky background (full-bleed, 16:9 or taller, JPG/PNG)
   - hero_bg2.png : building photo, transparent PNG/WebP cut-out
                    (bottom edge can fade out). ~2400px wide is plenty.
   - hero_bg3.png : clouds, transparent PNG, wide (~2400px), soft edges.
   Rename the files here if yours differ. */
const IMAGES = {
  sky: "/images/hero-bg-1.png",
  building: "/images/hero-bg-2.png",
  clouds: "/images/hero-bg-4.png",
};

const TEXT = {
  headline: "From Blueprint to Reality",
  subline: "Beyond Walls. Beyond Expectations",
  subline2: "Creating meaningful spaces with design and precision.",
  button: "Start your project",
  buttonHref: "#about",
  logo: "PMB", // the word that the building shows through
  logoSub: "Interiors & Construction", // the subline under the big word
};

const CONFIG = {
  SCROLL_LENGTH_VH: 480, // longer = slower / more cinematic
  // Lenis is the single source of smoothing (ScrollTrigger scrub: true
  // adds no extra lag), so there are never two easing systems fighting.
  LENIS_DURATION: 2.2,
  LENIS_EASING: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  WHEEL_MULTIPLIER: 0.6,
  TOUCH_MULTIPLIER: 0.9,
};

const Hero = () => {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loadError, setLoadError] = useState(false);

  /* ---------- preload the hero images ---------- */
  useEffect(() => {
    const urls = Object.values(IMAGES);
    let done = 0;
    let cancelled = false;
    const tick = () => {
      done += 1;
      if (cancelled) return;
      setLoadProgress(Math.round((done / urls.length) * 100));
      if (done === urls.length) {
        setLoading(false);
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    };
    urls.forEach((src) => {
      const img = new Image();
      img.onload = tick;
      img.onerror = () => {
        console.error(`[Hero] could not load ${src} — check public${src}`);
        if (!cancelled) setLoadError(true);
        tick();
      };
      img.src = src;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  /* ---------- Lenis + GSAP scrubbed timeline ---------- */
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage) return;

    const lenis = new Lenis({
      duration: CONFIG.LENIS_DURATION,
      easing: CONFIG.LENIS_EASING,
      smoothWheel: true,
      wheelMultiplier: CONFIG.WHEEL_MULTIPLIER,
      touchMultiplier: CONFIG.TOUCH_MULTIPLIER,
    });
    // shared so other sections (BuiltDifferentSection) can drive the same
    // smooth scroller instead of fighting it
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const lenisRaf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(lenisRaf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(stage);
      const mobile = window.matchMedia("(max-width: 768px)").matches;
      // building is larger at rest now, so it needs less zoom than before
      const zoom = mobile ? 1.45 : 2.6;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      /* TIMELINE (0 -> 10). Tweak the numbers to re-time any scene. */

      // 1-2. headline leaves, building zooms in
      tl.to(q(".hero-scroll-hint"), { opacity: 0, duration: 0.5 }, 0)
        .to(q(".hero-headline"), { y: -80, opacity: 0, duration: 1.6, ease: "power1.in" }, 0)
        .to(q(".hero-building"), { scale: zoom, y: "4vh", duration: 4.4, ease: "power1.inOut" }, 0)
        .to(q(".hero-sky"), { scale: 1.15, duration: 8 }, 0); // 8 = total timeline length

      // clouds drift up in front of the building (parallax depth)
      tl.fromTo(q(".hero-cloud-a"), { opacity: 0, yPercent: 35, scale: 1 },
                { opacity: 1, yPercent: -8, scale: 1.25, duration: 4, ease: "power1.out" }, 0.6)
        .fromTo(q(".hero-cloud-b"), { opacity: 0, yPercent: 60, scale: 1 },
                { opacity: 1, yPercent: 5, scale: 1.45, duration: 4.5, ease: "power1.out" }, 1.2);

      // 3. building dissolves into the big logo letters
      tl.to(q(".hero-building"), { opacity: 0, duration: 1.2 }, 3.4)
        .to(q(".hero-logo"), { opacity: 1, duration: 1.0 }, 3.2)
        .fromTo(q(".hero-logo"), { scale: 1.8 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 3.2)
        .fromTo(q(".hero-logo-text"), { backgroundSize: "480% auto, 100% 100%" },
                { backgroundSize: "135% auto, 100% 100%", duration: 2.8, ease: "power2.out" }, 3.2)
        .to(q(".hero-logo-sub"), { opacity: 1, y: 0, duration: 0.9 }, 4.6);

      // hold the logo for a beat, then clouds + white wash out the hero
      // Everything finishes together at 8.0 (= end of the pin), so the white
      // screen only appears as the hero is released and never holds on its own.
      tl.to(q(".hero-cloud-a, .hero-cloud-b"), { yPercent: "-=25", duration: 2.0 }, 5.8)
        .to(q(".hero-white"), { opacity: 1, duration: 1.4 }, 6.6)
        .to(q(".hero-logo"), { opacity: 0, y: -40, duration: 1.2 }, 6.8);

      // No tail padding: the timeline ends (8.0) exactly when the white wash
      // finishes, so the pinned hero releases straight into the About section
      // instead of leaving a blank white scroll gap.
    }, stage);

    return () => {
      ctx.revert();
      gsap.ticker.remove(lenisRaf);
      if (window.__lenis === lenis) delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />

      <div
        id="hero"
        className="hero-scroll-wrapper"
        ref={wrapperRef}
        style={{ height: `${CONFIG.SCROLL_LENGTH_VH}vh` }}
      >
        <section className="hero hero-sticky">
          <div className="hero-stage" ref={stageRef}>
            <img className="hero-layer hero-sky" src={IMAGES.sky} alt="" draggable="false" />

            <div className="hero-building-wrap">
              <img className="hero-building" src={IMAGES.building} alt="" draggable="false" />
            </div>

            <img className="hero-layer hero-cloud hero-cloud-a" src={IMAGES.clouds} alt="" draggable="false" />
            <img className="hero-layer hero-cloud hero-cloud-b" src={IMAGES.clouds} alt="" draggable="false" />

            <div className="hero-logo">
              <div
                className="hero-logo-text"
                style={{
                  // 2nd layer is a solid fallback so letter areas the building
                  // PNG doesn't cover (transparent edges) never get cut away
                  backgroundImage: `url(${IMAGES.building}), linear-gradient(180deg, #d9b48a 0%, #b98a5e 45%, #6f5a4a 100%)`,
                }}
                aria-label={TEXT.logo}
              >
                {TEXT.logo}
              </div>
              <p className="hero-logo-sub">{TEXT.logoSub}</p>
            </div>

            <div className="hero-headline">
              <h1>{TEXT.headline}</h1>
              <p>
                <strong>{TEXT.subline}</strong> <span>{TEXT.subline2}</span>
              </p>
              <a className="hero-btn" href={TEXT.buttonHref}>
                {TEXT.button} <span aria-hidden="true">&rarr;</span>
              </a>
            </div>

            <div className="hero-white" />

            <div className="hero-content">
              {/* <p className="hero-subtitle hero-scroll-hint">Scroll to explore</p> */}
            </div>
          </div>

          {loading && (
            <div className="loading-overlay">
              <div className="loading-spinner"></div>
              <p className="loading-text">Loading...</p>
              <p className="loading-progress">{loadProgress}%</p>
            </div>
          )}

          {loadError && !loading && (
            <div className="loading-overlay">
              <p className="loading-text">Could not load hero images.</p>
              <p className="loading-progress">
                Check public/images/hero-bg-1.png, hero-bg-2.png, hero-bg-4.png
              </p>
            </div>
          )}
        </section>
      </div>

      <section id="about">
        <About />
      </section>

      <Quality />

      <Stats />

      <section id="interiors">
        <Interior />
      </section>

      <BuiltDifferentSection />

      <section id="services">
        <Service />
      </section>

      <section id="clients">
        <Trusted />
      </section>

      <section id="leadership">
        <Team />
      </section>

      <Footer />
    </>
  );
};

export default Hero;