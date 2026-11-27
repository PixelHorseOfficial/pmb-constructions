import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./About.css";

const projects = [
  { id: 1, title: "Modern Villa Interiors", category: "Interior Design", image: "/images/about4.png" },
  { id: 2, title: "Skyline Corporate Tower", category: "Commercial", image: "/images/about2.png" },
  { id: 3, title: "Riverside Residences", category: "Residential", image: "/images/about3.png" },
  { id: 4, title: "Urban Retail Complex", category: "Commercial", image: "/images/about1.png" },
];

const paragraphs = [
  `Welcome to PMB Construction and Interiors, a leading construction and
  interior design firm with over 40 successful projects across various
  sectors. With a robust foundation in the construction industry, we
  are committed to delivering exceptional and sustainable structures
  that exceed client expectations.`,
  `Our expertise extends to building construction, modular interiors,
  and tailored architectural solutions. Over the years, we have built
  a reputation for quality, timeliness, and trust across India,
  particularly in the Vijayawada highway-facing region and prominent
  commercial complexes.`,
  `We believe in creating not just buildings but lasting legacies that
  enhance the lives of those who use them. Our team of experienced
  architects, designers, and builders work closely with our clients
  to bring their visions to life, ensuring every project is executed
  with precision, innovation, and excellence.`,
];

const RevealWord = ({ word, start, end, scrollYProgress }) => {
  const color = useTransform(scrollYProgress, [start, end], ["#aeb0ac", "#14181c"]);
  const fontWeight = useTransform(scrollYProgress, [start, end], [400, 600]);

  return (
    <motion.span style={{ color, fontWeight }} className="reveal-word">
      {word}
    </motion.span>
  );
};

const RevealParagraph = ({ text, rangeStart, rangeEnd, scrollYProgress }) => {
  const words = text.trim().split(/\s+/);

  return (
    <p className="about-text">
      {words.map((word, i) => {
        const segment = (rangeEnd - rangeStart) / words.length;
        const start = rangeStart + i * segment;
        const end = start + segment;
        return (
          <RevealWord
            key={i}
            word={word + " "}
            start={start}
            end={end}
            scrollYProgress={scrollYProgress}
          />
        );
      })}
    </p>
  );
};

const AboutSection = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={containerRef} className="about-work-section">
      <div className="about-left">
        <span className="about-eyebrow">Who We Are</span>

        <h2 className="about-heading">Welcome to PMB Construction and Interiors</h2>

        <div className="about-stat-box">
          <span className="about-stat-number">45+</span>
          <span className="about-stat-label">Years of Expertise</span>
        </div>

        <RevealParagraph
          text={paragraphs[0]}
          rangeStart={0}
          rangeEnd={0.33}
          scrollYProgress={scrollYProgress}
        />
        <RevealParagraph
          text={paragraphs[1]}
          rangeStart={0.33}
          rangeEnd={0.66}
          scrollYProgress={scrollYProgress}
        />
        <RevealParagraph
          text={paragraphs[2]}
          rangeStart={0.66}
          rangeEnd={1}
          scrollYProgress={scrollYProgress}
        />

        <a href="#" className="about-btn" target="_blank" rel="noopener noreferrer">
          Learn More
        </a>
      </div>

      <div className="about-right">
        {projects.map((project, index) => (
          <div key={project.id} className="work-card" style={{ zIndex: index + 1 }}>
            <img src={project.image} alt={project.title} />
            <span className="work-card-view">View Work</span>
            <span className="work-card-credit">
              {project.title}
              <span>{project.category}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;