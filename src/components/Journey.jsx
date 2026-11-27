import React, { useEffect, useRef, useState } from "react";
import "./Journey.css";

/* ------------------------------------------------------------------ */
/*  Step data                                                          */
/* ------------------------------------------------------------------ */

const STEPS = [
  {
    id: "01",
    title: "Visit Project",
    desc: "We assess the project site to understand requirements and challenges.",
  },
  {
    id: "02",
    title: "Planning Design",
    desc: "Our team creates functional and aesthetic designs tailored to your needs.",
  },
  {
    id: "03",
    title: "Project Sketch",
    desc: "A detailed sketch is presented, incorporating your feedback.",
  },
  {
    id: "04",
    title: "Start Working",
    desc: "We begin construction and work to bring your vision to life.",
  },
];

/* ------------------------------------------------------------------ */
/*  Icons (one hand-drawn line icon per step)                          */
/* ------------------------------------------------------------------ */

function IconVisit() {
  return (
    <svg
      viewBox="0 0 48 48"
      width="48"
      height="48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M24 4.5 C17.8 4.5 14 8.2 14 12.3 C14 17 24 27 24 27 C24 27 34 17 34 12.3 C34 8.2 30.2 4.5 24 4.5 Z" />
      <circle cx="24" cy="12.5" r="3.2" />
      <path d="M13 33 C13 22.5 35 22.5 35 33" />
      <path d="M9.5 33 C9.5 35.2 15.5 37.8 24 37.8 C32.5 37.8 38.5 35.2 38.5 33" />
      <path d="M9.5 33 L9.5 35 C9.5 37.2 15.5 39.8 24 39.8 C32.5 39.8 38.5 37.2 38.5 35 L38.5 33" />
      <path d="M24 24.5 L24 27" opacity="0.9" />
      <g transform="translate(33.5 35)">
        <rect x="-4.2" y="-3.2" width="8.4" height="6.4" rx="1.6" />
        <circle cx="0" cy="0" r="1.1" fill="currentColor" stroke="none" />
        <path
          d="M-4.2 1.5 C -8 1.5 -10.5 4.2 -11.5 7"
          strokeDasharray="2.2 1.8"
          opacity="0.95"
        />
      </g>
      <g transform="translate(10.5 28)" opacity="0.95">
        <rect x="0" y="0" width="7.5" height="9" rx="1.2" />
        <path d="M2 0 L2 -1.5 Q3.75 -2.5 5.5 0" />
        <path d="M1.8 4.8 L3.2 6.2 L6 3" />
      </g>
    </svg>
  );
}

function IconPlanning() {
  return (
    <svg
      viewBox="0 0 48 48"
      width="48"
      height="48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 10 H40 V32 H8 Z" />
      <path d="M24 10 V19" />
      <path d="M24 24.5 V32" />
      <path d="M8 22 H18.5" />
      <path d="M28.5 22 H40" />
      <path d="M18.5 22 A4.5 4.5 0 0 1 22.8 19" opacity="0.7" />
      <path d="M28.5 22 A4.5 4.5 0 0 0 24.2 19" opacity="0.7" />
      <g transform="translate(32 7)">
        <circle cx="0" cy="0" r="1.3" fill="currentColor" stroke="none" />
        <path d="M-0.8 1.2 L-4.2 10.5" />
        <path d="M0.8 1.2 L4.2 10.5" />
        <path d="M-4.2 10.5 L-2 10.5" />
        <path d="M4.2 10.5 L2 10.5" />
        <path d="M-1 5.5 Q0 6.5 1 5.5" opacity="0.6" />
      </g>
      <g transform="translate(8 38)">
        <path d="M0 0 H24" />
        <path d="M0 -3 V1.5" />
        <path d="M4 -2.2 V1.5" opacity="0.9" />
        <path d="M8 -2.2 V1.5" opacity="0.9" />
        <path d="M12 -3 V1.5" />
        <path d="M16 -2.2 V1.5" opacity="0.9" />
        <path d="M20 -2.2 V1.5" opacity="0.9" />
        <path d="M24 -3 V1.5" />
        <path d="M18 -6 L26 -6 L26 -1" opacity="0.85" />
      </g>
    </svg>
  );
}

function IconSketch() {
  return (
    <svg
      viewBox="0 0 48 48"
      width="48"
      height="48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12.5" cy="11.5" rx="5.5" ry="2.6" />
      <path d="M7 11.5 V34.5 C7 36 9.7 38 12.5 38 C15.3 38 18 36 18 34.5 V11.5" />
      <ellipse cx="12.5" cy="34.5" rx="5.5" ry="2.6" />
      <path d="M18 14 L39 14 L39 34 L18 36 Z" />
      <path d="M21 19 H35" opacity="0.85" />
      <path d="M21 22.5 H35" opacity="0.7" />
      <path d="M21 26 H30" opacity="0.7" />
      <g transform="translate(32 24) rotate(-35)">
        <path d="M0 0 L10 0" strokeDasharray="5 2.5" opacity="0.9" />
        <path
          d="M10 0 L14 -1.2 L14 1.2 L10 0 Z"
          fill="currentColor"
          stroke="none"
          opacity="0.95"
        />
        <path d="M0 0 L-7 0 L-8.5 2.2 L-5.5 2.2 L0 0" />
      </g>
      <g transform="translate(26 28.5)">
        <path d="M0 0 L12 0 L0 7 Z" />
        <path d="M2 0 V2" opacity="0.8" />
        <path d="M4.5 0 V2.2" opacity="0.8" />
        <path d="M7 0 V1.8" opacity="0.8" />
        <path d="M9.5 0 V2" opacity="0.8" />
      </g>
    </svg>
  );
}

function IconStartWorking() {
  return (
    <svg
      viewBox="0 0 48 48"
      width="48"
      height="48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 36 V8" />
      <path d="M16 36 V8" />
      <path d="M9.5 36 H18.5" />
      <path d="M12 30 L16 26" opacity="0.9" />
      <path d="M16 30 L12 26" opacity="0.9" />
      <path d="M12 22 L16 18" opacity="0.9" />
      <path d="M16 22 L12 18" opacity="0.9" />
      <path d="M12 14 L16 10" opacity="0.85" />
      <path d="M10 8 H41" />
      <path d="M10 11 H41" />
      <path d="M18 8 V11" opacity="0.8" />
      <path d="M26 8 V11" opacity="0.8" />
      <path d="M34 8 V11" opacity="0.8" />
      <path d="M10 6.5 V12.5" opacity="0.8" />
      <rect x="7.5" y="7" width="2.5" height="5" rx="0.6" />
      <path d="M30 11 V22" />
      <path d="M28 22 C28 26 32.5 26 32.5 23.2 C32.5 21.5 30.8 20.8 30 21.2" />
      <path d="M27.5 22 H33" opacity="0.6" />
      <g transform="translate(30 28.5)">
        <path d="M-8 -1.2 H8" />
        <path d="M-8 1.2 H8" />
        <path d="M0 -1.2 V1.2" />
        <path d="M-6 -2.2 V2.2" opacity="0.8" />
        <path d="M6 -2.2 V2.2" opacity="0.8" />
      </g>
      <g transform="translate(21 35)">
        <path d="M0 0 H18" />
        <path d="M0 0 V4" />
        <path d="M6 0 V4" />
        <path d="M12 0 V4" />
        <path d="M18 0 V4" />
        <path d="M0 2 H18" />
        <path d="M3 2 V4" opacity="0.9" />
        <path d="M9 2 V4" opacity="0.9" />
        <path d="M15 2 V4" opacity="0.9" />
      </g>
      <path d="M12 36 C12 33.5 17 32.5 19.5 34.5" opacity="0.85" />
    </svg>
  );
}

const ICONS = [IconVisit, IconPlanning, IconSketch, IconStartWorking];

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function Journey() {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [revealCount, setRevealCount] = useState(0);

  const sectionRef = useRef(null);
  const horizontalPathRef = useRef(null);
  const verticalPathRef = useRef(null);

  // Mount transition, staggered on first paint
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 40);
    return () => clearTimeout(t);
  }, []);

  // Reveal the connector line once the section scrolls into view
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealCount((c) => c + 1);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Animate the connector path: draw it in once, then loop a dashed flow
  useEffect(() => {
    const animatePath = (path) => {
      if (!path) return undefined;
      const length = path.getTotalLength();
      path.style.setProperty("--len", `${length}px`);
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.style.transition = "none";
      // force reflow so the transition below actually animates
      path.getBoundingClientRect();
      path.style.transition = "stroke-dashoffset 1.8s cubic-bezier(.22,1,.36,1)";
      path.style.strokeDashoffset = "0";

      const timeout = setTimeout(() => {
        path.style.transition = "none";
        path.style.strokeDasharray = "8 8";
        path.style.strokeDashoffset = "0";
        path.style.animation = "journeyDashFlow 20s linear infinite";
      }, 1850);

      return () => clearTimeout(timeout);
    };

    const cleanupH = animatePath(horizontalPathRef.current);
    const cleanupV = animatePath(verticalPathRef.current);
    return () => {
      cleanupH && cleanupH();
      cleanupV && cleanupV();
    };
  }, [revealCount]);

  const progress = activeIndex >= 0 ? ((activeIndex + 1) / STEPS.length) * 100 : 0;

  return (
    <div className="journey-page">
      <section ref={sectionRef} className="journey-section">
        <div className="journey-glow journey-glow--top" aria-hidden="true" />
        <div className="journey-glow journey-glow--bottom" aria-hidden="true" />

        <div className="journey-container">
          {/* Header */}
          <div className="journey-header">
            <div className={`journey-eyebrow ${mounted ? "is-visible" : ""}`}>
              Working Process
            </div>
            <h2 className={`journey-title ${mounted ? "is-visible" : ""}`}>
              Our Working Process
            </h2>
            <div className="journey-progress-track">
              <div
                className="journey-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Steps */}
          <div className="journey-steps-wrap">
            {/* Horizontal connector (desktop) */}
            <div className="journey-connector journey-connector--h" aria-hidden="true">
              <svg
                viewBox="0 0 1000 40"
                preserveAspectRatio="none"
                className="journey-connector-svg"
              >
                <path
                  key={`h-${revealCount}`}
                  ref={horizontalPathRef}
                  d="M0 20 Q 62.5 2 125 20 T 250 20 T 375 20 T 500 20 T 625 20 T 750 20 T 875 20 T 1000 20"
                  fill="none"
                  stroke="#D8D0C8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="8 8"
                />
              </svg>
            </div>

            {/* Vertical connector (mobile) */}
            <div className="journey-connector journey-connector--v" aria-hidden="true">
              <svg
                viewBox="0 0 40 800"
                preserveAspectRatio="none"
                className="journey-connector-svg"
              >
                <path
                  key={`v-${revealCount}`}
                  ref={verticalPathRef}
                  d="M20 0 Q 38 50 20 100 T 20 200 T 20 300 T 20 400 T 20 500 T 20 600 T 20 700 T 20 800"
                  fill="none"
                  stroke="#D8D0C8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="8 8"
                />
              </svg>
            </div>

            <div className="journey-grid">
              {STEPS.map((step, i) => {
                const Icon = ICONS[i];
                const delay = i * 0.15;
                const isActive = activeIndex === i;
                return (
                  <div
                    key={step.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`${step.id} ${step.title}`}
                    onMouseEnter={() => setActiveIndex(i)}
                    onFocus={() => setActiveIndex(i)}
                    onMouseLeave={() => setActiveIndex(-1)}
                    onBlur={() => setActiveIndex(-1)}
                    className={`journey-step ${mounted ? "is-visible" : ""}`}
                    style={{ transitionDelay: `${delay}s` }}
                  >
                    <div className="journey-step-inner">
                      <div className="journey-icon-wrap">
                        <div
                          className={`journey-icon-glow ${isActive ? "is-active" : ""}`}
                        />
                        <div
                          className="journey-icon-float"
                          style={{
                            animation: mounted ? "journeyFloatY 3.5s ease-in-out infinite" : "none",
                            animationDelay: `${i * 0.35}s`,
                          }}
                        >
                          <div
                            className="journey-badge"
                            style={{
                              background: isActive ? "#4B2E83" : "#E9E4DE",
                              color: isActive ? "#FFFFFF" : "#5A5A5A",
                              transform: mounted ? "scale(1)" : "scale(0)",
                              animation: mounted
                                ? `journeyBadgePop .55s cubic-bezier(.34,1.56,.64,1) ${delay + 0.3}s both`
                                : "none",
                            }}
                          >
                            <span
                              style={{
                                transform: isActive ? "scale(1.15)" : "scale(1)",
                                display: "inline-block",
                              }}
                            >
                              {step.id}
                            </span>
                          </div>

                          <div
                            className={`journey-icon-circle ${isActive ? "is-active" : ""}`}
                          >
                            <div
                              className="journey-icon"
                              style={{
                                transform: isActive
                                  ? "scale(1.1) rotate(3deg)"
                                  : "scale(1) rotate(0deg)",
                                filter: isActive
                                  ? "drop-shadow(0 4px 8px rgba(75,46,131,0.15))"
                                  : "none",
                              }}
                            >
                              <Icon />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="journey-copy">
                        <h3
                          className="journey-step-title"
                          style={{ color: isActive ? "#4B2E83" : "#3E2A6B" }}
                        >
                          <span>{step.title}</span>
                        </h3>
                        <p className="journey-step-desc">{step.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="journey-footer-rule" />
        </div>
      </section>
    </div>
  );
}