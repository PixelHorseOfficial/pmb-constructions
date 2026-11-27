import React, { useEffect, useRef, useState } from "react";
import "./Stats.css";


const DEFAULT_METRICS = [
  {
    id: "cs",
    label: "Clients Satisfactions",
    value: 48,
    suffix: "+",
    description:
      "Happy clients who trusted us to deliver quality construction and interiors, project after project.",
    icon: "gearCheck",
  },
  {
    id: "sp",
    label: "Success Projects",
    value: 89,
    suffix: "+",
    description:
      "Projects completed on time and on budget, spanning residential, commercial, and interior work.",
    icon: "projects",
  },
  {
    id: "tm",
    label: "Team Members",
    value: 27,
    suffix: "+",
    description:
      "Skilled architects, engineers, and craftsmen dedicated to bringing every vision to life.",
    icon: "team",
  },
  {
    id: "gp",
    label: "Government Projects",
    value: 10,
    suffix: "+",
    description:
      "Government contracts delivered with full compliance, precision, and on-time handover.",
    icon: "personCheck",
  },
];

const DEFAULT_MARQUEE_WORDS = ["QUALITY", "TRUST", "LEGACY", "CRAFT"];

// === HOOKS ===
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useCountUp(target, active, duration = 2000, skip = false) {
  const [value, setValue] = useState(skip ? target : 0);
  useEffect(() => {
    if (!active || skip) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration, skip]);
  return value;
}

// === ICONS — minimal outline, stroke-dash draw-on animation ===
function IconGearCheck({ animate }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="stats-icon">
      <g
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 120,
          strokeDashoffset: animate ? 0 : 120,
          transition: "stroke-dashoffset 1.2s ease 0.1s",
        }}
      >
        <path d="M16 19.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
        <path d="M16 8V6.8M16 25.2V24M22 11l1-1M9 22l1-1M24 16h1.2M6.8 16H8M22 21l1 1M9 10l1 1" />
      </g>
      <path
        d="M20.5 25.5l1.2 1.2 2.8-3.2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 20,
          strokeDashoffset: animate ? 0 : 20,
          transition: "stroke-dashoffset 0.6s ease 0.9s",
        }}
      />
    </svg>
  );
}

function IconProjects({ animate }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="stats-icon">
      <g
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 150,
          strokeDashoffset: animate ? 0 : 150,
          transition: "stroke-dashoffset 1.2s ease 0.15s",
        }}
      >
        <path d="M8 8.5h8L18 10.5H24V24H8V8.5Z" />
        <path d="M11 14.5h4M11 17h6" />
        <path d="M20 26.5a2.5 2.5 0 0 0 5 0c0-2.5-2.5-4.5-2.5-6.5S20 22 20 26.5Z" />
      </g>
    </svg>
  );
}

function IconTeam({ animate }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="stats-icon">
      <g
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 140,
          strokeDashoffset: animate ? 0 : 140,
          transition: "stroke-dashoffset 1.2s ease 0.2s",
        }}
      >
        <circle cx="11" cy="12" r="3" />
        <path d="M6 22c0-2.8 2.2-5 5-5s5 2.2 5 5" />
        <circle cx="20" cy="12" r="2.5" />
        <path d="M16.5 20.5c1.1-.8 2.5-1.3 4-1.3 1.8 0 3.3.8 4.2 2.1" />
      </g>
    </svg>
  );
}

function IconPersonCheck({ animate }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="stats-icon">
      <g
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 130,
          strokeDashoffset: animate ? 0 : 130,
          transition: "stroke-dashoffset 1.2s ease 0.25s",
        }}
      >
        <circle cx="14" cy="11" r="3.2" />
        <path d="M7.5 22.5c0-3.6 2.9-6.5 6.5-6.5 2.1 0 4 .9 5.2 2.4" />
      </g>
      <circle cx="23" cy="20" r="3.8" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M21 20l1.2 1.2L25 18.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 20,
          strokeDashoffset: animate ? 0 : 20,
          transition: "stroke-dashoffset 0.5s ease 1s",
        }}
      />
    </svg>
  );
}

const BUILT_IN_ICONS = {
  gearCheck: IconGearCheck,
  projects: IconProjects,
  team: IconTeam,
  personCheck: IconPersonCheck,
};

// Resolve a metric's icon: built-in key string, custom component, or a
// safe fallback cycling through the built-ins by index.
function resolveIcon(metric, index) {
  if (typeof metric.icon === "function") return metric.icon;
  if (typeof metric.icon === "string" && BUILT_IN_ICONS[metric.icon]) {
    return BUILT_IN_ICONS[metric.icon];
  }
  const fallbackKeys = Object.keys(BUILT_IN_ICONS);
  return BUILT_IN_ICONS[fallbackKeys[index % fallbackKeys.length]];
}

// === STATS GRID (the metrics card) ===
function StatsGrid({ metrics, marqueeWords, flip }) {
  const { ref, inView } = useInView(0.15);
  const reducedMotion = usePrefersReducedMotion();
  const marqueeText = marqueeWords.length
    ? marqueeWords.join("\u00A0\u2022\u00A0") + "\u00A0\u2022\u00A0"
    : "";

  return (
    <div ref={ref} className="stats-card">
      {marqueeText && (
        <div className="stats-marquee" aria-hidden="true">
          <div className="stats-marquee-track">{marqueeText}{marqueeText}</div>
          <div className="stats-marquee-track">{marqueeText}{marqueeText}</div>
        </div>
      )}

      <div className="stats-grid">
        {metrics.map((m, i) => {
          const Icon = resolveIcon(m, i);
          const count = useCountUp(m.value, inView, 2000 + i * 80, reducedMotion);
          const revealStyle = {
            opacity: inView || reducedMotion ? 1 : 0,
            transform: inView || reducedMotion ? "translateY(0)" : "translateY(18px)",
            transition: reducedMotion
              ? "none"
              : `opacity 0.8s ease ${i * 0.12}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s`,
          };

          return (
            <div
              key={m.id ?? m.label ?? i}
              className={`stats-flip-card${flip ? "" : " stats-flip-card--static"}`}
            >
              <div className="stats-flip-inner">
                {/* Front face */}
                <div className="stats-face stats-face-front">
                  <div className="stats-icon-wrap">
                    <Icon animate={inView || reducedMotion} />
                  </div>

                  <div className="stats-number" style={revealStyle}>
                    {count}
                    {m.suffix && <span className="stats-suffix">{m.suffix}</span>}
                  </div>

                  <div className="stats-label-wrap">
                    <span className="stats-label">{m.label}</span>
                    <div className="stats-underline">
                      <div className="stats-underline-fill" />
                    </div>
                  </div>
                </div>

                {/* Back face — only meaningful when flip is enabled and a
                    description is provided */}
                {flip && m.description && (
                  <div className="stats-face stats-face-back">
                    <div className="stats-icon-wrap stats-icon-wrap-back">
                      <Icon animate={inView || reducedMotion} />
                    </div>
                    <p className="stats-back-text">{m.description}</p>
                    <span className="stats-back-label">{m.label}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// === MAIN STATS SECTION ===
export default function Stats({
  eyebrow,
  heading,
  metrics = DEFAULT_METRICS,
  marqueeWords = DEFAULT_MARQUEE_WORDS,
  flip = true,
  backgroundImage,
  className = "",
}) {
  return (
    <section className={`stats-section ${className}`.trim()}>
      <div className="stats-bg">
        <div className="stats-bg-base" />
        {backgroundImage && (
          <div
            className="stats-bg-image"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
        )}
        <div className="stats-bg-overlay" />
      </div>

      <div className="stats-container">
        {(eyebrow || heading) && (
          <div className="stats-intro">
            {eyebrow && (
              <div className="stats-eyebrow">
                <span className="stats-eyebrow-line" />
                <span className="stats-eyebrow-text">{eyebrow}</span>
              </div>
            )}
            {heading && <h2 className="stats-heading">{heading}</h2>}
          </div>
        )}

        <StatsGrid metrics={metrics} marqueeWords={marqueeWords} flip={flip} />
      </div>
    </section>
  );
}