import React, { useState, useRef, useEffect, useCallback } from "react";
import "./Interior.css";

/**
 * Default slide data.
 * Replace the `image` paths below with your own product photography.
 * Recommended size: 1600x1000px or larger, landscape orientation.
 * hotspots use x/y as percentages (0-100) of the image's width/height.
 */
const SLIDES = [

  {
    image: "/images/interior-1.jpg",
    alt: "Modern living room interior",
    captionTitle: "Modern Living",
    caption:
      "A balanced living space combining contemporary interiors, warm lighting, and functional furniture for a newly constructed home.",
    hotspots: [
      {
        x: 22,
        y: 55,
        title: "Architectural Wall Accents",
        desc: "Comfortable, space-efficient seating designed to complement the room layout and overall interior themeVertical wooden slat panels combined with soft ambient wall lighting create a warm, contemporary feature wall. The layered textures.",
      },
      {
        x: 72,
        y: 35,
        title: "Warm Minimalism",
        desc: "A thoughtfully designed living space where warm natural textures, soft ambient lighting, refined furniture, and subtle architectural details come together to create a calm, contemporary atmosphere for everyday living.",
      },
      {
        x: 55,
        y: 78,
        title: "Custom Sofa & Seating",
        desc: "Elegant proportions, soft textures, and carefully crafted details come together to create sofas designed for relaxed everyday living while adding a sophisticated touch to the interior.",
      },
    ],
  },

  {
    image: "/images/interior-5.jpg",
    alt: "Contemporary home interior",
    captionTitle: "Contemporary Interiors",
    caption:
      "Thoughtfully planned interiors that combine modern design, practical storage, premium finishes, and everyday comfort.",
    hotspots: [
      {
        x: 22,
        y: 55,
        title: "Modular Furniture",
        desc: "Custom-designed furniture planned according to the room dimensions for maximum functionality and clean aesthetics.",
      },
      {
        x: 72,
        y: 35,
        title: "Architectural Elegance",
        desc: "Layered wooden strips and sculptural illuminated details transform the wall into a refined architectural feature designed for a modern home.",
      },
      {
        x: 55,
        y: 78,
        title: "Contemporary Sofas",
        desc: "Thoughtfully designed sofas that combine plush comfort, refined silhouettes, premium upholstery, and timeless detailing to create a welcoming centerpiece for modern living spaces.",
      },
    ],
  },

  {
    image: "/images/interior-6.jpg",
    alt: "Modern home interior",
    captionTitle: "Refined Home Design",
    caption:
      "A complete interior approach focused on clean lines, premium materials, intelligent space planning, and lasting quality.",
    hotspots: [
      {
        x: 30,
        y: 55,
        title: "Feature Wall",
        desc: "Decorative wall treatments using panels, textures, or premium finishes to create a strong focal point.",
      },
      {
        x: 70,
        y: 40,
        title: "Custom Storage",
        desc: "Built-in storage solutions designed to keep the home organized without compromising the interior aesthetics.",
      },
      {
        x: 55,
        y: 75,
        title: "Interior Finishes",
        desc: "Carefully selected materials, textures, and finishes that bring consistency across the entire home.",
      },
    ],
  },

  {
    image: "/images/interior-2.png",
    alt: "Pooja Room",
    captionTitle: "Pooja Room",
    caption:
      "A serene prayer space designed with traditional elements, warm lighting, elegant finishes, and thoughtful detailing to create a peaceful atmosphere for daily rituals.",
    hotspots: [
      {
        x: 30,
        y: 60,
        title: "Custom Pooja Design",
        desc: "A thoughtfully designed space that combines functionality, proportions, and integrated storage where required.",
      },
      {
        x: 75,
        y: 45,
        title: "Pooja Altar & Shelving",
        desc: "Ambient and task lighting designed to create a comfortable and traditional environment.",
      },
    ],
  },

  {
    image: "/images/interior-4.jpg",
    alt: "Modern TV Room",
    captionTitle: "Modern TV Room",
    caption:
      "A modern TV room designed with sleek lines, high-quality materials, and intelligent technology integration.",
    hotspots: [
      {
        x: 45,
        y: 50,
        title: "Modern TV Area",
        desc: "A dedicated TV area with concealed wiring, integrated storage, and a clean aesthetic for an immersive viewing experience.",
      },
      {
        x: 80,
        y: 60,
        title: "Designed Work Surfaces",
        desc: "Thoughtfully designed work surfaces that enhance functionality and aesthetics in the modern TV room.",
      },
    ],
  },

  {
    image: "/images/interior-3.jpg",
    alt: "Minimal home interior",
    captionTitle: "Soft Minimal",
    caption:
      "Light, air, and carefully selected interior elements create a sophisticated and comfortable space for modern living.",
    hotspots: [
      {
        x: 40,
        y: 40,
        title: "Curtains & Window Design",
        desc: "Curtains and window treatments selected to control natural light while complementing the interior colour palette.",
      },
      {
        x: 65,
        y: 70,
        title: "Luxury Sleep Mattress",
        desc: "A premium mattress combining balanced support and plush comfort to create a relaxing sleep experience.",
      },
    ],
  },
];
export default function Interior({ slides = SLIDES }) {
  const [active, setActive] = useState(0);
  const [openHotspot, setOpenHotspot] = useState(null); // { s, h }
  const [autoplay, setAutoplay] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [direction, setDirection] = useState(1);
  const [prevIndex, setPrevIndex] = useState(null);
  const [hoveredHotspot, setHoveredHotspot] = useState(null); // For hover state

  const dragStartX = useRef(0);
  const trackRef = useRef(null);
  const hoverTimeoutRef = useRef(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const goTo = useCallback(
    (index) => {
      if (index === active) return;
      let dir = index > active ? 1 : -1;
      if (index === 0 && active === slides.length - 1) dir = 1;
      if (index === slides.length - 1 && active === 0) dir = -1;
      setDirection(dir);
      setPrevIndex(active);
      setActive(index);
      setOpenHotspot(null);
      setHoveredHotspot(null);
      setTimeout(() => setPrevIndex(null), 600);
    },
    [active, slides.length]
  );

  const next = useCallback(() => {
    setDirection(1);
    setPrevIndex(active);
    setActive((i) => (i + 1) % slides.length);
    setOpenHotspot(null);
    setHoveredHotspot(null);
    setTimeout(() => setPrevIndex(null), 600);
  }, [active, slides.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setPrevIndex(active);
    setActive((i) => (i - 1 + slides.length) % slides.length);
    setOpenHotspot(null);
    setHoveredHotspot(null);
    setTimeout(() => setPrevIndex(null), 600);
  }, [active, slides.length]);

  // Handle hotspot hover - show info on hover
  const handleHotspotEnter = useCallback((slideIndex, hotspotIndex) => {
    if (isMobile) return; // Don't show on mobile hover
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setOpenHotspot({ s: slideIndex, h: hotspotIndex });
    setHoveredHotspot({ s: slideIndex, h: hotspotIndex });
  }, [isMobile]);

  // Handle hotspot leave - close info immediately on leave
  const handleHotspotLeave = useCallback(() => {
    if (isMobile) return;
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    // Close immediately without delay
    setOpenHotspot(null);
    setHoveredHotspot(null);
  }, [isMobile]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  // Autoplay
  useEffect(() => {
    if (!autoplay || hovering || openHotspot || fullscreen) return;
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [autoplay, hovering, openHotspot, fullscreen, next]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") {
        setFullscreen(false);
        setOpenHotspot(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  // Touch/drag
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    setDragging(true);
    dragStartX.current = e.clientX;
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX.current;
    setDragX(dx);
  };

  const handleMouseUp = (e) => {
    setDragging(false);
    if (Math.abs(dragX) > 50) {
      dragX > 0 ? prev() : next();
    }
    setDragX(0);
  };

  useEffect(() => {
    if (!dragging) return;
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragging, dragX]);

  const slide = slides[active];

  return (
    <div
      className="hc-root"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="hc-stage-wrap">
        <div className="hc-stage">
          {slides.map((s, i) => {
            const show = i === active || i === prevIndex;
            const isActive = i === active;
            return (
              <div
                key={i}
                className="hc-frame"
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: show ? 1 : 0,
                  pointerEvents: isActive ? "auto" : "none",
                  transition: !dragging
                    ? "opacity 0.58s cubic-bezier(0.32,0.72,0,1)"
                    : "none",
                  transform: dragging ? `translateX(${dragX * 0.25}px)` : "none",
                }}
                onMouseDown={handleMouseDown}
              >
                <div className="hc-images">
                  <div className="hc-image-layer">
                    <img src={s.image} alt={s.alt} className="hc-img" />
                  </div>
                  <div className="hc-gradient-top" />
                  <div className="hc-gradient-bottom" />
                </div>

                {/* Hotspots Layer */}
                <div className="hc-hotspot-layer">
                  {s.hotspots.map((h, hi) => {
                    const isOpen = openHotspot?.s === i && openHotspot?.h === hi;
                    return (
                      <div
                        key={hi}
                        className="hc-hotspot-anchor"
                        style={{ left: `${h.x}%`, top: `${h.y}%` }}
                        onMouseEnter={() => handleHotspotEnter(i, hi)}
                        onMouseLeave={() => {
                          if (!isMobile) {
                            handleHotspotLeave();
                          }
                        }}
                      >
                        <div className="hc-hotspot-inner">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              // For mobile, click to open; for desktop, already open on hover
                              if (isMobile) {
                                setOpenHotspot(isOpen ? null : { s: i, h: hi });
                              }
                            }}
                            className="hc-hotspot-btn"
                            aria-label={`View details for ${h.title}`}
                          >
                            {!isOpen && (
                              <>
                                <span className="hc-pulse-ring" />
                                <span
                                  className="hc-pulse-ring"
                                  style={{ animationDelay: "0.75s" }}
                                />
                              </>
                            )}
                            <div
                              className={`hc-dot ${
                                isOpen ? "is-open" : ""
                              }`}
                            />
                          </button>

                          {isOpen && !isMobile && (
                            <div
                              className="hc-popup"
                              style={{
                                animation:
                                  "popupIn 0.28s cubic-bezier(0.16,1,0.3,1)",
                              }}
                            >
                              <div className="hc-popup-card">
                                <div className="hc-popup-arrow" />
                                <div className="hc-popup-body">
                                  <div className="hc-popup-head">
                                    <div>
                                      <h4 className="hc-popup-title">
                                        {h.title}
                                      </h4>
                                      <div className="hc-popup-price">
                                        {h.price}
                                      </div>
                                    </div>
                                    <button
                                      onClick={() => setOpenHotspot(null)}
                                      className="hc-close-btn"
                                      aria-label="Close"
                                    >
                                      ✕
                                    </button>
                                  </div>
                                  <p className="hc-popup-desc">{h.desc}</p>
                                  <div className="hc-popup-actions">
                                    <a
                                      href={h.link}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="hc-shop-btn"
                                    >
                                      Shop
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Caption */}
                <div className="hc-caption-wrap">
                  <div className="hc-caption-inner">
                    <span className="hc-caption-eyebrow">SOFT MINIMAL</span>
                    <h2 className="hc-caption-text">{s.captionTitle}</h2>
                  </div>
                </div>

                {/* Top bar */}
                <div className="hc-topbar">
                  <div className="hc-topbar-left">
                    <div className="hc-index-pill">
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(slides.length).padStart(2, "0")}
                    </div>
                  </div>
                </div>

                {/* Navigation Arrows */}
                {slides.length > 1 && (
                  <>
                    <button
                      onClick={prev}
                      className="hc-arrow hc-arrow-left"
                      aria-label="Previous slide"
                    >
                      ‹
                    </button>
                    <button
                      onClick={next}
                      className="hc-arrow hc-arrow-right"
                      aria-label="Next slide"
                    >
                      ›
                    </button>
                  </>
                )}

                {/* Dots navigation */}
                <div className="hc-dots">
                  {slides.map((_, dotsIdx) => (
                    <button
                      key={dotsIdx}
                      onClick={() => goTo(dotsIdx)}
                      className="hc-dot-btn"
                      aria-label={`Go to slide ${dotsIdx + 1}`}
                    >
                      <div
                        className={`hc-dot-bar ${dotsIdx === active ? "is-active" : ""}`}
                      />
                    </button>
                  ))}
                </div>

                {/* Progress bar */}
                <div className="hc-progress-track">
                  {autoplay && !hovering && !openHotspot && !fullscreen && (
                    <div
                      key={active + "-progress"}
                      className="hc-progress-bar"
                      style={{ animation: "progress 4s linear forwards" }}
                    />
                  )}
                </div>

                {openHotspot && !isMobile && (
                  <button
                    className="hc-backdrop-close"
                    onClick={() => setOpenHotspot(null)}
                    aria-label="Close popup"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile bottom sheet */}
        {openHotspot && isMobile && (
          <>
            <div
              className="hc-sheet-overlay"
              style={{ animation: "fadeIn 0.25s ease" }}
              onClick={() => setOpenHotspot(null)}
            />
            <div
              className="hc-sheet-wrap"
              style={{ animation: "slideInUp 0.42s cubic-bezier(0.16,1,0.3,1)" }}
            >
              <div className="hc-sheet-card">
                <div className="hc-sheet-handle" />
                {(() => {
                  const h = slides[openHotspot.s].hotspots[openHotspot.h];
                  return (
                    <div className="hc-sheet-body">
                      <div className="hc-sheet-head">
                        <div>
                          <h4 className="hc-sheet-title">{h.title}</h4>
                          <div className="hc-sheet-price">{h.price}</div>
                        </div>
                        <button
                          onClick={() => setOpenHotspot(null)}
                          className="hc-close-btn hc-close-btn-lg"
                        >
                          ✕
                        </button>
                      </div>
                      <p className="hc-sheet-desc">{h.desc}</p>
                      <div className="hc-sheet-actions">
                        <a
                          href={h.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hc-shop-btn hc-shop-btn-lg"
                        >
                          Shop Now
                        </a>
                        <button
                          onClick={() => setOpenHotspot(null)}
                          className="hc-cancel-btn"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Fullscreen viewer */}
      {fullscreen && (
        <div
          className="hc-fullscreen"
          style={{ animation: "fadeIn 0.3s ease" }}
        >
          <div className="hc-fs-topbar">
            <div className="hc-fs-topbar-left">
              <div className="hc-fs-index-pill">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </div>
              <div className="hc-fs-caption-title">{slide.captionTitle}</div>
            </div>
            <button
              onClick={() => setFullscreen(false)}
              className="hc-fs-close-btn"
            >
              ✕
            </button>
          </div>

          <div className="hc-fs-stage">
            <div
              className="hc-fs-frame"
              style={{
                animation: "popupIn 0.4s cubic-bezier(0.32,0.72,0,1)",
              }}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="hc-img"
              />
              {slide.hotspots.map((h, i) => {
                const isOpen = openHotspot?.s === active && openHotspot?.h === i;
                return (
                  <div
                    key={i}
                    className="hc-hotspot-anchor"
                    style={{ left: `${h.x}%`, top: `${h.y}%` }}
                    onMouseEnter={() => handleHotspotEnter(active, i)}
                    onMouseLeave={handleHotspotLeave}
                  >
                    <div className="hc-hotspot-inner">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenHotspot(isOpen ? null : { s: active, h: i });
                        }}
                        className="hc-hotspot-btn"
                      >
                        {!isOpen && (
                          <>
                            <span className="hc-pulse-ring" />
                            <span
                              className="hc-pulse-ring"
                              style={{ animationDelay: "0.75s" }}
                            />
                          </>
                        )}
                        <div
                          className={`hc-dot hc-dot-fs ${
                            isOpen ? "is-open" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div
                          className="hc-fs-popup"
                          style={{
                            animation:
                              "popupIn 0.38s cubic-bezier(0.16,1,0.3,1)",
                          }}
                        >
                          <div className="hc-fs-popup-head">
                            <div>
                              <div className="hc-fs-popup-title">
                                {h.title}
                              </div>
                              <div className="hc-fs-popup-price">
                                {h.price}
                              </div>
                            </div>
                            <button
                              onClick={() => setOpenHotspot(null)}
                              className="hc-close-btn"
                            >
                              ✕
                            </button>
                          </div>
                          <div className="hc-fs-popup-desc">{h.desc}</div>
                          <a
                            href={h.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hc-fs-shop-btn"
                          >
                            Shop Now
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              <button
                onClick={prev}
                className="hc-fs-arrow hc-fs-arrow-left"
              >
                ‹
              </button>
              <button
                onClick={next}
                className="hc-fs-arrow hc-fs-arrow-right"
              >
                ›
              </button>
            </div>
          </div>

          <div className="hc-fs-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`hc-fs-dot ${i === active ? "is-active" : ""}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}