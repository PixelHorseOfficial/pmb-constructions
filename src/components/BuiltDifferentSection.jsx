import { useRef, useMemo, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, animate } from "framer-motion";
import "./BuiltDifferentSection.css";


const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeInOutQuart = (t) => t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
const easeInOutQuint = (t) => t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
const easeInOutSextic = (t) => t < 0.5 ? 32 * t * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 6) / 2;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInCubic = (t) => t * t * t;

const scenes = [
  { type: "text", content: "Engineered for Excellence" },
  { type: "text", content: "Built on Engineering Defined by Quality" },
  { type: "text", content: "Engineering Strength Building Trust" },
  { type: "text", content: "Strength by Design Quality by Choice" },
  { type: "text", content: "Building Excellence Through Engineering" },
];



const TEXT_VH = 1500;   
const IMAGE_VH = 1200;  // bigger share of the scroll = slower image zoom   
const TOTAL_VH = TEXT_VH + IMAGE_VH;

// Where the text phase would end, as a fraction of the OVERALL progress
const TEXT_END = TEXT_VH / TOTAL_VH; // 0.75

// The image starts growing exactly when the last phrase finishes fading
// out (0 overlap) — no crossfade, no "two things visible at once", but
// also no static gap, since it's still the same continuous scroll driver
// as the text. Set this above 0 only if you want a deliberate crossfade.
const IMAGE_OVERLAP_VH = 0;
const IMAGE_START = (TEXT_VH - IMAGE_OVERLAP_VH) / TOTAL_VH;
const IMAGE_END = 1;

/* ------------------------------------------------------------------
   STEP SCROLLING — ONE SCROLL = ONE TEXT
   While this section is pinned, every wheel notch / swipe / arrow key
   jumps to the NEXT stop below (and back one stop on the way up). The
   existing letter animations still run off scroll progress, so each
   jump plays exactly one "text out -> next text in" transition.

   Stops are positions in the overall progress (0 -> 1):
     0                 -> first phrase
     middle of scene n -> phrase n   (n = 1..last)
   After the LAST phrase the image zoom is NOT stepped any more: it is
   scrubbed continuously by normal (Lenis-smoothed) scrolling, so the
   zoom is one unbroken, smooth motion with no stops or pauses in it.
   Scrolling back up re-enters step mode once you are back in the text part.
------------------------------------------------------------------ */
const SCENE_SEGMENT = TEXT_END / scenes.length;
const STEP_PROGRESS = [
  0,
  ...scenes.slice(1).map((_, k) => (k + 1.5) * SCENE_SEGMENT),
];
// from here on (the image zoom) scrolling is free / continuous, not stepped
const FREE_ZONE_START = IMAGE_START;
const STEP_EPS = 0.004;          // tolerance when comparing progress values
const STEP_DURATION = 1.2;       // seconds one text-to-text transition takes
const STEP_COOLDOWN_MS = 250;    // extra pause after a step before the next
const GESTURE_GAP_MS = 140;      // silence that marks the end of a wheel gesture
const TOUCH_THRESHOLD = 30;      // px of swipe needed to trigger a step

// Splits a phrase into per-word letter arrays so word groups stay intact
// (no mid-word wrapping) while each letter can still animate on its own.
const splitIntoWords = (text) => text.split(" ").map((word) => word.split(""));

/**
 * Timing model per scene (all fractions of the overall scroll progress):
 *
 *   enter -------- enterEnd ============ exitStart -------- exit
 *   (cascade in)   |<------ plateau ------>|   (cascade out)
 *
 * Every scene — including the last one now — both enters AND exits. The
 * only scene with special treatment is the very FIRST one, which is
 * already fully visible the instant you land on the section, so it only
 * ever animates its exit.
 */
const Letter = ({ ch, charIndex, charCount, enter, exit, segment, dir, progress, isFirst }) => {
  const transitionSpan = segment * (isFirst ? 1 : 0.22); // higher = starts sooner
  const staggerSpread = transitionSpan * 0.85;
  const minDuration = transitionSpan * 1.2; // slower individual letter motion

  const enterEnd = enter + transitionSpan;
  const exitStart = exit - transitionSpan;

  const frac = charCount > 1 ? charIndex / (charCount - 1) : 0;

  const letterEnterStart = enter + frac * staggerSpread;
  const letterEnterEnd = enterEnd; // all letters land together -> real plateau starts here

  const letterExitStart = exitStart; // all letters begin leaving together
  const letterExitEnd = exitStart + minDuration + frac * staggerSpread; // last letter ends exactly at `exit`

  // Ultra subtle rotation and travel for ultra-liquid feel
  const rotateOut = dir * (6 + (charIndex % 2) * 1);
  const travel = 12 + (charIndex % 4) * 1.5;

  let posInput, rotateVals, yVals, xVals, blurVals;

  if (isFirst) {
    // Already fully in place at scroll 0 — only animate the exit.
    posInput = [letterExitStart, letterExitEnd];
    rotateVals = [0, -rotateOut];
    yVals = [0, travel];
    xVals = [0, dir * 8];
    blurVals = [0, 0.8];
  } else {
    // Every other scene, including the LAST one, cascades in and cascades
    // back out — the final phrase now animates off exactly like the rest
    // instead of sitting frozen until the section ends.
    posInput = [letterEnterStart, letterEnterEnd, letterExitStart, letterExitEnd];
    rotateVals = [rotateOut, 0, 0, -rotateOut];
    yVals = [-travel, 0, 0, travel];
    xVals = [-dir * 8, 0, 0, dir * 8];
    blurVals = [0.8, 0, 0, 0.8];
  }

  const smoothInterpolate = (inputRanges, outputRanges, easingFn) => {
    return useTransform(progress, (p) => {
      for (let i = 0; i < inputRanges.length - 1; i++) {
        const start = inputRanges[i];
        const end = inputRanges[i + 1];
        if (p >= start && p <= end) {
          const localT = (p - start) / (end - start);
          const easedT = easingFn(localT);
          return outputRanges[i] + (outputRanges[i + 1] - outputRanges[i]) * easedT;
        }
      }
      return outputRanges[outputRanges.length - 1];
    });
  };

  const rotate = smoothInterpolate(posInput, rotateVals, easeInOutQuint);
  const y = smoothInterpolate(posInput, yVals, easeInOutQuint);
  const x = smoothInterpolate(posInput, xVals, easeInOutQuint);
  const blurPx = smoothInterpolate(posInput, blurVals, easeInOutQuint);
  // Don't leave `filter: blur(0px)` applied at rest — even a zero-radius
  // blur forces a composited GPU layer and softens text permanently.
  const filter = useTransform(blurPx, (v) => (v < 0.05 ? "none" : `blur(${v}px)`));

  const opacityInput = isFirst
    ? [letterExitStart, letterExitEnd]
    : [letterEnterStart, letterEnterEnd, letterExitStart, letterExitEnd];
  const opacityVals = isFirst ? [1, 0] : [0, 1, 1, 0];

  // Hard boundary guard - forces opacity to 0 outside this letter's scene window
  const opacity = useTransform(progress, (p) => {
    const isOutsideWindow = isFirst ? p > exit : p < enter || p > exit;
    if (isOutsideWindow) return 0;

    for (let i = 0; i < opacityInput.length - 1; i++) {
      const start = opacityInput[i];
      const end = opacityInput[i + 1];
      if (p >= start && p <= end) {
        const localT = (p - start) / (end - start);
        const easedT = easeInOutQuint(localT);
        return opacityVals[i] + (opacityVals[i + 1] - opacityVals[i]) * easedT;
      }
    }
    return opacityVals[opacityVals.length - 1];
  });

  return (
    <motion.span className="letter" style={{ x, y, rotate, opacity, filter }}>
      {ch === " " ? "\u00A0" : ch}
    </motion.span>
  );
};

const SceneText = ({ text, index, total, segment, progress }) => {
  const enter = index * segment;
  const exit = (index + 1) * segment;
  const isFirst = index === 0;
  const dir = index % 2 === 0 ? 1 : -1;

  const words = useMemo(() => splitIntoWords(text), [text]);
  const charCount = useMemo(() => text.replace(/ /g, "").length + words.length - 1, [text, words]);

  // Hard safety net: a scene's text is never rendered visible outside its
  // own [enter, exit] window, so a distant scene can never bleed through.
  const visibility = useTransform(progress, (p) => {
    const withinOwnWindow = isFirst ? p <= exit : p >= enter && p <= exit;
    return withinOwnWindow ? "visible" : "hidden";
  });

  const pointerEvents = useTransform(progress, (p) => {
    const withinOwnWindow = isFirst ? p <= exit : p >= enter && p <= exit;
    return withinOwnWindow ? "auto" : "none";
  });

  const sceneOpacity = useTransform(progress, (p) => {
    const withinOwnWindow = isFirst ? p <= exit : p >= enter && p <= exit;
    return withinOwnWindow ? 1 : 0;
  });

  let runningIndex = -1;
  const nextIndex = () => {
    runningIndex += 1;
    return runningIndex;
  };

  return (
    <h1 className="scene-text" style={{ visibility, pointerEvents, opacity: sceneOpacity }}>
      {words.map((word, wi) => (
        <span className="word" key={wi}>
          {word.map((ch, ci) => (
            <Letter
              key={ci}
              ch={ch}
              charIndex={nextIndex()}
              charCount={charCount}
              enter={enter}
              exit={exit}
              segment={segment}
              dir={dir}
              progress={progress}
              isFirst={isFirst}
            />
          ))}
          {wi < words.length - 1 && (
            <Letter
              ch=" "
              charIndex={nextIndex()}
              charCount={charCount}
              enter={enter}
              exit={exit}
              segment={segment}
              dir={dir}
              progress={progress}
              isFirst={isFirst}
            />
          )}
        </span>
      ))}
    </h1>
  );
};

// Zoom image now reads off the SAME progress as the text — it starts
// growing while the last phrase is still finishing its exit (overlap),
// so the two effects blend instead of leaving a static beat in between.
const ZoomImage = ({ progress }) => {
  const imageProgress = useTransform(progress, [IMAGE_START, IMAGE_END], [0, 1], {
    clamp: true,
  });
  // grows across the WHOLE image phase (previously finished at the halfway
  // point), so each of the IMAGE_STEPS scrolls reveals a bit more of it
  const rawScale = useTransform(imageProgress, [0, 1], [0, 1]);
  // light spring on top of the scroll smoothing: removes any stepping or
  // jitter from wheel notches so the zoom glides continuously
  const scale = useSpring(rawScale, { stiffness: 140, damping: 32, mass: 0.6, restDelta: 0.0005 });

  return (
    <motion.img
      src="/images/bg-builtdifferent.png"
      alt="Construction"
      className="zoom-image"
      style={{ scale }}
    />
  );
};

const BuiltDifferentSection = () => {
  const containerRef = useRef(null);
  const total = scenes.length;
  // segment is now a fraction of the OVERALL (text + image) scroll range,
  // not just the text range, since there's only one scroll driver now.
  const segment = TEXT_END / total;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /* ---------- step scrolling: one scroll = one text ---------- */
  useEffect(() => {
    const section = containerRef.current;
    if (!section) return;
    const sticky = section.querySelector(".built-different-sticky");
    if (!sticky) return;

    let busy = false;          // a step animation (+ cooldown) is running
    let gestureLive = false;   // current wheel gesture already used its step
    let gestureTimer = null;
    let cooldownTimer = null;
    let safetyTimer = null;
    let anim = null;
    let touchStartY = null;
    let touchHandled = false;

    const getTop = () => section.getBoundingClientRect().top + window.scrollY;
    const getDistance = () => Math.max(1, section.offsetHeight - sticky.offsetHeight);
    const getProgress = () =>
      Math.min(1, Math.max(0, (window.scrollY - getTop()) / getDistance()));

    // pinned = the sticky screen is currently filling the viewport
    const isPinned = () => {
      const r = section.getBoundingClientRect();
      return r.top <= 1 && r.bottom >= window.innerHeight - 1;
    };

    const nextTarget = (dir, p) =>
      dir > 0
        ? STEP_PROGRESS.find((s) => s > p + STEP_EPS)
        : [...STEP_PROGRESS].reverse().find((s) => s < p - STEP_EPS);

    // true when there is no further stop in that direction (-> let the page scroll on)
    const atEdge = (dir) => nextTarget(dir, getProgress()) === undefined;

    // true during the image zoom: no stepping, normal smooth scrolling
    const inFreeZone = () => getProgress() > FREE_ZONE_START + STEP_EPS;

    const finish = () => {
      clearTimeout(cooldownTimer);
      cooldownTimer = setTimeout(() => {
        busy = false;
      }, STEP_COOLDOWN_MS);
    };

    const goTo = (progress) => {
      const to = getTop() + progress * getDistance();
      busy = true;
      clearTimeout(cooldownTimer);
      clearTimeout(safetyTimer);
      safetyTimer = setTimeout(finish, STEP_DURATION * 1000 + 400);

      // Prefer the page's Lenis instance (set in Hero.jsx) so the two smooth
      // scrollers never fight; fall back to a plain animated scrollTo.
      const lenis = window.__lenis;
      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(to, {
          duration: STEP_DURATION,
          easing: easeInOutCubic,
          force: true,
          lock: true,
          onComplete: finish,
        });
      } else {
        if (anim) anim.stop();
        anim = animate(window.scrollY, to, {
          duration: STEP_DURATION,
          ease: easeInOutCubic,
          onUpdate: (v) => window.scrollTo({ top: v, behavior: "instant" }),
          onComplete: finish,
        });
      }
    };

    const step = (dir) => {
      const target = nextTarget(dir, getProgress());
      if (target === undefined) return false;
      goTo(target);
      return true;
    };

    /* ----- mouse wheel / trackpad ----- */
    const onWheel = (e) => {
      if (e.ctrlKey || !isPinned() || inFreeZone()) return;
      const dir = Math.sign(e.deltaY);
      if (!dir) return;

      // first / last stop + a fresh gesture -> leave the section normally
      if (atEdge(dir) && !busy && !gestureLive) return;

      // otherwise we own this event (also swallows trackpad inertia)
      e.preventDefault();
      e.stopImmediatePropagation();

      clearTimeout(gestureTimer);
      gestureTimer = setTimeout(() => {
        gestureLive = false;
      }, GESTURE_GAP_MS);

      if (busy || gestureLive) return;
      gestureLive = true;
      step(dir);
    };

    /* ----- keyboard ----- */
    const onKey = (e) => {
      if (!isPinned() || inFreeZone() || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;

      let dir = 0;
      if (e.key === "ArrowDown" || e.key === "PageDown") dir = 1;
      else if (e.key === "ArrowUp" || e.key === "PageUp") dir = -1;
      else if (e.key === " ") dir = e.shiftKey ? -1 : 1;
      if (!dir) return;

      if (atEdge(dir) && !busy) return;
      e.preventDefault();
      if (!busy) step(dir);
    };

    /* ----- touch swipe ----- */
    const onTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
      touchHandled = false;
    };

    const onTouchMove = (e) => {
      if (touchStartY === null || !isPinned() || inFreeZone()) return;
      const dy = touchStartY - e.touches[0].clientY; // > 0 = swiping up = forward
      const dir = Math.sign(dy);
      if (!dir) return;

      if (atEdge(dir) && !busy && !touchHandled) return; // leave the section

      if (e.cancelable) e.preventDefault(); // stop native scrolling
      if (!touchHandled && !busy && Math.abs(dy) > TOUCH_THRESHOLD) {
        touchHandled = true;
        step(dir);
      }
    };

    const onTouchEnd = () => {
      touchStartY = null;
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      clearTimeout(gestureTimer);
      clearTimeout(cooldownTimer);
      clearTimeout(safetyTimer);
      if (anim) anim.stop();
    };
  }, []);

  return (
    <section ref={containerRef} className="built-different-section">
      <div className="built-different-sticky">
        <ZoomImage progress={scrollYProgress} />
        {scenes.map((scene, index) => (
          <SceneText
            key={index}
            text={scene.content}
            index={index}
            total={total}
            segment={segment}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
};

export default BuiltDifferentSection;