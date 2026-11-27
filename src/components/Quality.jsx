// Quality.jsx - React (Concept 07: Micro-Interactions)
// Plain CSS version - no Tailwind required. Styles live in Quality.css
import { useEffect, useRef, useState } from 'react';
import './Quality.css';

export default function Quality(){
  const wrapRef = useRef(null);
  const afterClipRef = useRef(null);
  const dividerRef = useRef(null);
  const [pos, setPos] = useState(50);
  const isDragging = useRef(false);

  useEffect(()=>{
    const onMove = (x)=>{
      if(!wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      let p = ((x - rect.left)/rect.width)*100;
      p = Math.max(2, Math.min(98, p));
      setPos(p);
    };
    const mm = (e)=>{ if(isDragging.current) onMove(e.clientX) };
    const mu = ()=> isDragging.current=false;
    const tm = (e)=>{ if(isDragging.current) onMove(e.touches[0].clientX) };
    window.addEventListener('mousemove', mm);
    window.addEventListener('mouseup', mu);
    window.addEventListener('touchmove', tm, {passive:true});
    window.addEventListener('touchend', mu);
    return ()=>{window.removeEventListener('mousemove',mm);window.removeEventListener('mouseup',mu);window.removeEventListener('touchmove',tm);window.removeEventListener('touchend',mu);}
  },[]);

  return (
    <section className="quality-section">
      <div className="quality-container">
        <div className="quality-heading-wrap">
          <h2 className="quality-heading">
            "We Provide More Than <span className="quality-heading-accent">Just Quality Services"</span>
          </h2>
        </div>

        <div className="quality-grid">
          {/* Left */}
          <div className="quality-panel">
            <div className="quality-panel-content">
              <div className="quality-panel-title-row">
                <h3 className="quality-panel-title">Our Expertise</h3>
                <span className="quality-panel-arrow">→</span>
              </div>
              <span className="quality-panel-underline" />
              <p className="quality-panel-text">Our expertise extends to building construction, modular interiors, and tailored architectural solutions. Over the years, we have built a reputation for quality, timeliness, and trust across India, particularly in the Vijayawada highway-facing region and prominent commercial complexes.</p>
            </div>
          </div>

          {/* Center Circle Before/After */}
          <div className="quality-compare-wrap">
            <div
              ref={wrapRef}
              onMouseDown={()=>{isDragging.current=true;}}
              onTouchStart={()=>{isDragging.current=true;}}
              className="quality-compare"
            >
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800" alt="Blueprint" className="quality-compare-img quality-compare-img-base" />
              <div ref={afterClipRef} className="quality-compare-clip" style={{ width: pos + '%' }}>
                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800" alt="Finished" className="quality-compare-img quality-compare-img-overlay" />
              </div>
              <div ref={dividerRef} className="quality-compare-divider" style={{ left: pos + '%' }}>
                <div className="quality-compare-handle">↔</div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="quality-panel">
            <div className="quality-panel-content">
              <div className="quality-panel-title-row">
                <h3 className="quality-panel-title">Creating Lasting Legacies</h3>
                <span className="quality-panel-arrow">→</span>
              </div>
              <span className="quality-panel-underline" />
              <p className="quality-panel-text">We believe in creating not just buildings but lasting legacies that enhance the lives of those who use them. Our team of experienced architects, designers, and builders work closely with our clients to bring their visions to life.</p>
              <button className="quality-cta">Learn More →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}