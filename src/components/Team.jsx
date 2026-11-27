import React, { useState, useEffect, useRef } from 'react';
import './Team.css';

const Team = () => {
  const [visibleCards, setVisibleCards] = useState([false, false]);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([null, null]);

  // Handle Intersection Observer for card visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) {
            setVisibleCards((prev) => {
              const newState = [...prev];
              newState[index] = true;
              return newState;
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const teamMembers = [
    {
      id: 1,
      badge: 'CHAIRMAN',
      name: 'KR Reddy',
      role: 'Chairman Board members of PMB Constructions',
      bio: 'Leading Aditya Constructions with vision and structural integrity — building dreams into reality.',
      initials: 'KR',
      image: null,
      direction: 'from-left'
    },
    {
      id: 2,
      badge: 'MANAGING DIRECTOR',
      name: 'Mahesh Babu Pasupuleti',
      role: 'Managing partner & Managing Director',
      bio: 'Leading Aditya Constructions with vision and structural integrity — building dreams into reality.',
      initials: null,
      image: '/images/managing-director.png',
      direction: 'from-right'
    }
  ];

  return (
    <div className="bp-root">
      {/* Main Section */}
      <section ref={sectionRef} className="leadership-section">
        {/* Header */}
        <div ref={headerRef} className="header-container">
          <h2 className="header-title">Our Leadership Team</h2>
          <p className="header-subtitle">The minds behind every foundation we lay</p>
          <div className="dash-underline visible" />
        </div>

        {/* Leadership Cards */}
        <div className="cards-container">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              ref={(el) => (cardRefs.current[index] = el)}
              data-index={index}
              className={`leadership-card ${member.direction} ${
                visibleCards[index] ? 'is-visible' : ''
              }`}
            >
              {/* Image Side */}
              <div className="img-side">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="eager"
                  />
                ) : (
                  <div className="kr-block">
                    <span className="kr-text">{member.initials}</span>
                  </div>
                )}
              </div>

              {/* Content Side */}
              <div className="content-side">
                <div className="badge-wrapper">
                  <span className="badge">{member.badge}</span>
                </div>
                <div className="name">{member.name}</div>
                <div className="role">{member.role}</div>
                <div className="divider" />
                <p className="bio">{member.bio}</p>

                {/* Social Row */}
                <div className="social-row">
                  <div className="social-circle" title="LinkedIn">
                    in
                  </div>
                  <div className="social-circle" title="Instagram">
                    ig
                  </div>
                  <div className="social-circle" title="Google">
                    G
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Team;