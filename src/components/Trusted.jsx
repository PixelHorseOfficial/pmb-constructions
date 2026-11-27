import React, { useEffect, useRef, useState } from "react";
import "./Trusted.css";


const BRANDS_DATA = [
  { 
    id: 1, 
    label: "Hettich", 
    image: "/images/hettich-logo.png" 
  },
  { 
    id: 2, 
    label: "Austin", 
    image: "/images/austin-logo.png" 
  },
  { 
    id: 3, 
    label: "jaquar", 
    image: "/images/jaquar-logo.png" 
  },
  { 
    id: 4, 
    label: "greenplay", 
    image: "/images/greenplay-logo.png" 
  },
  { 
    id: 5, 
    label: "centuryply", 
    image: "/images/centuryply.png" 
  },
];

// ============================================================================
// Trusted Brands Component
// ============================================================================
export default function Trusted() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const positionRef = useRef(0);
  const rafRef = useRef(null);
  const isPausedRef = useRef(false);

  const [isPaused, setIsPaused] = useState(false);
  const [focusIndex, setFocusIndex] = useState(8);

  const CARD_WIDTH = 220;
  const ITEM_STRIDE = 240; // card width + gap, used for position math
  const CARD_HALF_WIDTH = 110;
  const SPEED = 0.85;

  // Triple the list so the marquee can loop seamlessly in both directions.
  const brands = BRANDS_DATA;
  const loopedBrands = [...brands, ...brands, ...brands];
  const totalItems = loopedBrands.length;
  const trackWidth = brands.length * ITEM_STRIDE;
  const hasBrands = brands.length > 0;

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    if (!hasBrands) return undefined;

    const tick = () => {
      // Advance the scroll position unless something has paused it.
      if (!isPausedRef.current) {
        positionRef.current -= SPEED;
        if (positionRef.current <= -trackWidth) {
          positionRef.current += trackWidth;
        }
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${positionRef.current}px,0,0)`;
        }
      }

      // Figure out which card center is closest to the viewport center.
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const viewportCenter = rect.left + rect.width / 2;
        let closestIndex = focusIndex;
        let closestDistance = Infinity;

        for (let i = 0; i < totalItems; i++) {
          const cardCenter =
            rect.left + positionRef.current + i * ITEM_STRIDE + CARD_HALF_WIDTH;
          const distance = Math.abs(cardCenter - viewportCenter);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = i;
          }
        }

        if (closestIndex !== focusIndex) {
          setFocusIndex(closestIndex);
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  
  }, [trackWidth, hasBrands]);

  if (!hasBrands) return null;

  return (
    <section className="brands-section">
      {/* Ambient background glow */}
      <div className="brands-bg" aria-hidden="true">
        <div className="brands-blob-outer" />
        <div className="brands-blob-inner" />
      </div>

      <div className="brands-content">
        <div className="brands-header">
          <h2 className="brands-title">Our Trusted partners</h2>
       
        </div>

        <div ref={containerRef} className="brands-track-wrap">
          <div className="brands-center-line" aria-hidden="true" />
          <div className="brands-fade brands-fade-left" aria-hidden="true" />
          <div className="brands-fade brands-fade-right" aria-hidden="true" />

          <div
            ref={trackRef}
            className="brands-track"
          >
            {loopedBrands.map((brand, index) => {
              const distance = Math.abs(index - focusIndex);
              const isFocused = index === focusIndex;
              const isNear = distance === 1;

              const scale = isFocused ? 1.25 : isNear ? 1.02 : 0.9;
              const opacity = isFocused ? 1 : isNear ? 0.85 : 0.5;
              const blur = isFocused ? 0 : isNear ? 0 : 1;
              const zIndex = isFocused ? 20 : isNear ? 10 : 1;
              const translateY = isFocused ? -6 : Math.sin(index * 0.9) * 4;

              return (
                <div
                  key={`brand-${brand.id}-${index}`}
                  className="brands-item"
                  onMouseEnter={() => {
                    setIsPaused(true);
                    setFocusIndex(index);
                  }}
                  onMouseLeave={() => setIsPaused(false)}
                  style={{
                    width: CARD_WIDTH,
                    height: 110,
                    transform: `scale(${scale}) translateY(${translateY}px)`,
                    opacity,
                    filter: `blur(${blur}px)`,
                    zIndex,
                  }}
                >
                  <div
                    className={"brands-card" + (isFocused ? " is-focused" : "")}
                  >
                    <img
                      src={brand.image}
                      alt={brand.label}
                      className={
                        "brands-logo-img" +
                        (isFocused ? "" : " brands-grayscale")
                      }
                      draggable="false"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="brands-status">
          {/* <span className="brands-status-dot" aria-hidden="true" /> */}
          {/* Spotlight follows center •{" "} */}
          {/* {isPaused ? "Paused on logo" : "Auto-scrolling"} */}
        </div>
      </div>
    </section>
  );
}