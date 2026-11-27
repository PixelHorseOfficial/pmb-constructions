import React, { useState, useEffect, useRef } from "react";
import "./Service.css";

const SERVICES = [
  {
    id: "interiors",
    number: "01",
    
    title: "Interiors",
    image: "/images/service-sec-1.png",
 
    subs: ["Pooja Unit", "Modular Kitchen", "Wardrobes", "Console Unit"],
  },
  {
    id: "construction",
    number: "02",
  
    title: "Construction",
    image: "/images/service-sec-2.png",
    subs: [
      "Structure Civil Works",
      "Plumbing",
      "Electrical Services",
      "Painting",
      "Civil Structures",
    ],
  },
  {
    id: "decors",
    number: "03",

    title: "Home Decors",
    image: "/images/service-sec-3.png",
    subs: ["Imported Sofas and Cots", "Curated Lighting", "Artisan Objects"],
  },
];

export default function Service() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [justBooked, setJustBooked] = useState(null); // id of panel whose CTA was just clicked
  const containerRef = useRef(null);

  // Track viewport so panels expand on tap (mobile) vs hover (desktop)
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Auto-open the first panel shortly after mount
  useEffect(() => {
    const t = setTimeout(() => setActiveIndex(0), 360);
    return () => clearTimeout(t);
  }, []);

  const handleBookNow = (e, id) => {
    e.stopPropagation();
    setJustBooked(id);
    setTimeout(() => setJustBooked(null), 1600);
  };

  const cx = (...classes) => classes.filter(Boolean).join(" ");

  return (
    <div className="atelier-accordion">
      {/* ---------------------------------------------------------------
          Header
      ---------------------------------------------------------------- */}
      <header className="atelier-header">
        <div className="atelier-header-inner">
          <div className="atelier-eyebrow-row">
            <span className="atelier-eyebrow-line" />
            {/* <p className="atelier-eyebrow-text">Atelier — Est. 2019</p> */}
            <span className="atelier-eyebrow-line" />
          </div>

          <h1 className="atelier-title">OUR SERVICES</h1>

      
        </div>
      </header>

      

      {/* ---------------------------------------------------------------
          Accordion
      ---------------------------------------------------------------- */}
      <div className="accordion-wrap">
        <div
          ref={containerRef}
          className={cx("accordion-container", isMobile && "is-mobile")}
        >
          {/* Film grain + inner shadow overlays */}
          <div className="grain accordion-grain" />
          <div className="accordion-inner-shadow" />

          {SERVICES.map((item, index) => {
            const isActive = activeIndex === index;
            const isDimmed = activeIndex !== null && !isActive;
            const isLast = index === SERVICES.length - 1;

            return (
              <div
                key={item.id}
                className={cx(
                  "accordion-panel",
                  isMobile ? "panel-mobile" : "panel-desktop",
                  isActive && "is-active",
                  isDimmed && "is-dimmed"
                )}
                style={
                  isMobile
                    ? { height: isActive ? "560px" : "138px", flexShrink: 0 }
                    : { flex: isActive ? 1.9 : 1, minWidth: 0 }
                }
                onMouseEnter={() => !isMobile && setActiveIndex(index)}
                onClick={() => {
                  if (isMobile) setActiveIndex(isActive ? null : index);
                }}
              >
                

                {/* Image + gradient overlays */}
                <div className="panel-image-wrap">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="image-zoom panel-image"
                    style={{
                      transform: `scale(${
                        isActive ? 1.08 : isDimmed ? 1 : 1.03
                      })`,
                      filter: isDimmed
                        ? "brightness(0.55) saturate(0.85)"
                        : isActive
                        ? "brightness(0.95) saturate(1.05)"
                        : "brightness(0.88)",
                    }}
                    draggable={false}
                  />
                  <div className="panel-gradient" />
                  <div
                    className="panel-dim-overlay"
                    style={{ opacity: isDimmed ? 0.4 : 0 }}
                  />
                </div>

                {/* Badge: number + note */}
                {/* <div className="panel-badge-row">
                  <div className="panel-badge">
                    <span className="panel-badge-number">{item.number}</span>
                  </div>

                  {isActive && (
                    <div className="panel-badge-note-wrap">
                      <div className="panel-badge-note-line" />
                      <span className="panel-badge-note">{item.note}</span>
                    </div>
                  )}
                </div> */}

                {/* Bottom content */}
                <div className="panel-content">
                  <div className="panel-label-row">
                    <p className="panel-label">{item.label}</p>
                    <div className="panel-label-line" />
                  </div>

                  <h2 className="panel-title" style={{ textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}>
                    {item.title}
                  </h2>

                  <div className="panel-title-divider-row">
                    <div className="panel-title-divider" />
                    <div className="panel-title-dot" />
                  </div>

                  {/* Expandable detail (subs, extras, CTA) */}
                  <div className="panel-detail">
                    <div className="panel-detail-inner">
                      <div className="panel-detail-content">
                        <ul className="panel-subs">
                          {item.subs.map((sub, subIndex) => (
                            <li
                              key={sub}
                              className="panel-sub-item"
                              style={{
                                transform: isActive ? "translateY(0)" : "translateY(8px)",
                                opacity: isActive ? 1 : 0,
                                transition: `transform 0.6s cubic-bezier(0.16,1,0.3,1) ${
                                  80 + subIndex * 70
                                }ms, opacity 0.6s ease ${80 + subIndex * 70}ms`,
                              }}
                            >
                              <span className="panel-sub-dot" />
                              <span className="panel-sub-text">{sub}</span>
                            </li>
                          ))}
                        </ul>

                        {item.extras && isActive && (
                          <div className="panel-extras">
                            {item.extras.map((extra, extraIndex) => (
                              <div
                                key={extra}
                                className="extra-thumb"
                                style={{
                                  transform: `rotate(${extraIndex === 0 ? -2 : 2}deg)`,
                                }}
                              >
                                <img src={extra} alt="" className="extra-thumb-img" />
                                <div className="extra-thumb-overlay" />
                              </div>
                            ))}
                            <div className="extras-caption">
                              <span className="extras-caption-title">+ 2 ateliers</span>
                              <span className="extras-caption-sub">Curated palettes</span>
                            </div>
                          </div>
                        )}

                        <div
                          className="cta-wrap"
                          style={{
                            transform: isActive ? "translateY(0)" : "translateY(12px)",
                            opacity: isActive ? 1 : 0,
                            transition:
                              "transform 0.7s cubic-bezier(0.16,1,0.3,1) 380ms, opacity 0.6s ease 380ms",
                          }}
                        >
                          <button
                            type="button"
                            className="gold-shimmer book-btn"
                            onClick={(e) => handleBookNow(e, item.id)}
                          >
                            {justBooked === item.id ? (
                              <span>Enquiry Drafted ✓</span>
                            ) : (
                              <>
                                <span>Book Now</span>
                                <span className="btn-icon">
                                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                                    <path
                                      d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
                                      stroke="currentColor"
                                      strokeWidth="1.3"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </span>
                              </>
                            )}
                          </button>
                          <p className="cta-caption">Complimentary  walkthrough</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Corner arrow (visible when panel is not active) */}
                <div className="corner-arrow">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="corner-arrow-svg">
                    <path
                      d="M6 3L11 8L6 13"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Dividers between panels */}
                {!isLast && <div className="panel-divider-vertical" />}
                {isMobile && !isLast && <div className="panel-divider-horizontal" />}
              </div>
            );
          })}
        </div>

        {/* -------------------------------------------------------------
            Footer row under the accordion
        -------------------------------------------------------------- */}
        <div className="accordion-footer">
          <div className="footer-left">
           
            <p className="footer-text">
            
          
            </p>
          </div>

        
  
        </div>
      </div>

      {/* Decorative closing divider */}
      <div className="closing-divider-row">
        <div className="closing-divider">
          <div className="closing-divider-line" />
          <div className="closing-divider-dot" />
          <div className="closing-divider-line" />
        </div>
      </div>
    </div>
  );
}