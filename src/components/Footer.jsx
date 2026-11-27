import React from "react";
import "./Footer.css";


const DEFAULT_LOGO_PATH = "/images/logo.png"; // Badge logo (small circle)
const DEFAULT_BG_LOGO_PATH = "/images/footer-bg-2.png"; // Background watermark (colorful)

const OFFICE_ADDRESS =
  "Plot No: C1 & C2, Sy No.403/404/405 & 428, Near Fire Station, D-Mart Road, Uppal Bagayath Layout, Malkajgiri District, Telangana - 500039";

const FACTORY_ADDRESS =
  "Survey No. 192, Opp. To Walking Park, Suraram Village, Suraram, Hyderabad, Telangana 500055";

const LAT = 17.39128;
const LNG = 78.57073;

// Google Maps links (no API key required)
const GOOGLE_MAPS_VIEW_URL = `https://www.google.com/maps?q=${LAT},${LNG}`;
const GOOGLE_MAPS_EMBED_URL = `https://www.google.com/maps?q=${LAT},${LNG}&z=16&output=embed`;
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`;

// Factory only has a text address (no lat/lng), so link by search query
const GOOGLE_MAPS_FACTORY_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  FACTORY_ADDRESS
)}`;

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com", icon: "fb" },
  { label: "Twitter", href: "https://twitter.com", icon: "tw" },
  { label: "YouTube", href: "https://youtube.com", icon: "yt" },
];

function SocialIcon({ icon }) {
  if (icon === "fb") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 8h3V4h-3c-2.76 0-5 2.24-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9c0-.55.45-1 1-1Z" />
      </svg>
    );
  }
  if (icon === "tw") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 5.8a8.9 8.9 0 0 1-2.56.7A4.48 4.48 0 0 0 21.4 4a9 9 0 0 1-2.84 1.08A4.48 4.48 0 0 0 11 8.7a12.7 12.7 0 0 1-9.2-4.7 4.48 4.48 0 0 0 1.38 6 4.35 4.35 0 0 1-2.03-.56v.06a4.48 4.48 0 0 0 3.6 4.39 4.55 4.55 0 0 1-2.02.08 4.48 4.48 0 0 0 4.18 3.11A9 9 0 0 1 0 19.54 12.68 12.68 0 0 0 6.88 21.6c8.26 0 12.78-6.84 12.78-12.78l-.01-.58A9.2 9.2 0 0 0 22 5.8Z" />
      </svg>
    );
  }
  if (icon === "yt") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path
          d="M23 9.71a3.07 3.07 0 0 0-2.16-2.16C18.92 7 12 7 12 7s-6.92 0-8.84.55A3.07 3.07 0 0 0 1 9.71 31.6 31.6 0 0 0 .55 17a31.6 31.6 0 0 0 .45 7.29A3.07 3.07 0 0 0 3.16 26.45C5.08 27 12 27 12 27s6.92 0 8.84-.55a3.07 3.07 0 0 0 2.16-2.16A31.6 31.6 0 0 0 23.45 17a31.6 31.6 0 0 0-.45-7.29ZM10 21V13l6 4-6 4Z"
          transform="translate(0 -5)"
        />
      </svg>
    );
  }
  return null;
}

/* Office building icon */
function OfficeIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 21V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v16" />
      <path d="M12 21v-8a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v8" />
      <path d="M2 21h20" />
      <path d="M7 7h1M7 11h1M7 15h1M15 15h1" />
    </svg>
  );
}

/* Factory icon */
function FactoryIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21V12l5 3.2V12l5 3.2V12l5 3.2V9a1 1 0 0 1 1-1h1v13" />
      <path d="M16 8V4l3.5 3V4" />
      <path d="M2 21h20" />
    </svg>
  );
}

/* Google-Maps-style pin icon (brand-color pin, used as the "view on map" icon) */
function GoogleMapPinIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2C7.58 2 4 5.58 4 10c0 5.25 6.6 11.19 7.06 11.6a1.4 1.4 0 0 0 1.88 0C13.4 21.19 20 15.25 20 10c0-4.42-3.58-8-8-8Z"
        fill="#EA4335"
      />
      <circle cx="12" cy="10" r="3.4" fill="#ffffff" />
      <path
        d="M12 6.6a3.4 3.4 0 0 1 3.32 2.66 3.4 3.4 0 1 0-3.98 3.98A3.4 3.4 0 0 1 12 6.6Z"
        fill="#4285F4"
        opacity="0.85"
      />
    </svg>
  );
}

export default function Footer({
  logoSrc = DEFAULT_LOGO_PATH,
  bgLogoSrc = DEFAULT_BG_LOGO_PATH,
  companyName = "PMB Constructions",
}) {
  const [logoFailed, setLogoFailed] = React.useState(false);

  return (
    <footer className="pmb-footer">
      <div className="pmb-footer__top-line" />

      {/* Large, faint logo watermark behind all footer content */}
      <img
        src={bgLogoSrc}
        alt=""
        aria-hidden="true"
        className="pmb-footer__bg-logo"
      />

      <div className="pmb-footer__container">
        <div className="pmb-footer__grid">
          {/* Brand column */}
          <div className="pmb-footer__col pmb-footer__col--brand" style={{ animationDelay: "0ms" }}>
            <div className="pmb-footer__brand-row">
              <div className="pmb-footer__logo-badge">
                {!logoFailed ? (
                  <img
                    src={logoSrc}
                    alt={`${companyName} logo`}
                    className="pmb-footer__logo-img"
                    onError={() => setLogoFailed(true)}
                  />
                ) : (
                  <span className="pmb-footer__logo-fallback">{companyName}</span>
                )}
                <div className="pmb-footer__logo-ring" />
              </div>

              <div className="pmb-footer__brand-divider" />

              <div className="pmb-footer__brand-name">
                <span className="pmb-footer__brand-name-text">{companyName}</span>
                <span className="pmb-footer__brand-est">Est. 2019</span>
              </div>
            </div>

            <div className="pmb-footer__about">
              <div className="pmb-footer__eyebrow">Construction and Interiors</div>
              <p className="pmb-footer__desc">
                At PMB Construction and Interiors, we understand that every project
                is unique and every client's vision is invaluable. Our core belief
                is to provide client-focused services with integrity and excellence.
              </p>
            </div>

            <div className="pmb-footer__socials">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="pmb-footer__social-btn"
                >
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <div className="pmb-footer__col pmb-footer__col--nav" style={{ animationDelay: "100ms" }}>
            <h4 className="pmb-footer__heading">Navigation</h4>
            <ul className="pmb-footer__nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="pmb-footer__nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office column */}
          <div className="pmb-footer__col pmb-footer__col--office" style={{ animationDelay: "200ms" }}>
            <h4 className="pmb-footer__heading pmb-footer__heading--icon">
              <OfficeIcon size={13} />
              Office
            </h4>

            <div className="pmb-footer__office-block">
              <div className="pmb-footer__field">
                <div className="pmb-footer__field-label">Phone</div>
                <div className="pmb-footer__field-value-col">
                  <a href="tel:9949283630" className="pmb-footer__field-link">
                    9949283630
                  </a>
                  <a href="tel:8125283630" className="pmb-footer__field-link">
                    8125283630
                  </a>
                </div>
              </div>

              <div className="pmb-footer__field">
                <div className="pmb-footer__field-label">Email</div>
                <a
                  href="mailto:info@pmbconstructionsandinteriors.in"
                  className="pmb-footer__field-link pmb-footer__email"
                >
                  info@pmbconstructionsandinteriors.in
                </a>
              </div>

              <div className="pmb-footer__field">
                <div className="pmb-footer__field-label pmb-footer__field-label--icon">
                  <OfficeIcon size={12} />
                  Office Address
                </div>
                <a
                  href={GOOGLE_MAPS_VIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pmb-footer__address-link"
                >
                  <p className="pmb-footer__address-text">{OFFICE_ADDRESS}</p>
                  <span className="pmb-footer__view-map">
                    View on map <span className="pmb-footer__arrow">→</span>
                  </span>
                </a>
              </div>

              <div className="pmb-footer__field">
                <div className="pmb-footer__field-label pmb-footer__field-label--icon">
                  <FactoryIcon size={12} />
                  Factory Address
                </div>
                <a
                  href={GOOGLE_MAPS_FACTORY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pmb-footer__address-link"
                >
                  <p className="pmb-footer__address-text">{FACTORY_ADDRESS}</p>
                  <span className="pmb-footer__view-map">
                    View on map <span className="pmb-footer__arrow">→</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Location / Map column */}
          <div className="pmb-footer__col pmb-footer__col--map" style={{ animationDelay: "300ms" }}>
            <h4 className="pmb-footer__heading">Location</h4>

            <div className="pmb-footer__map-wrap">
              <a
                href={GOOGLE_MAPS_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pmb-footer__map-card"
                aria-label="Open office location in Google Maps"
              >
                <iframe
                  className="pmb-footer__map-iframe"
                  src={GOOGLE_MAPS_EMBED_URL}
                  title="Office location map - Uppal Bagayath"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="pmb-footer__map-overlay" />

                <div className="pmb-footer__map-badge">
                  <span className="pmb-footer__map-dot" />
                  <span>Office Location</span>
                </div>

                <div className="pmb-footer__map-footerbar">
                  <span className="pmb-footer__map-city">Uppal Bagayath, Hyderabad</span>
                  <span className="pmb-footer__map-cta">
                    <GoogleMapPinIcon size={14} />
                    Open in Google Maps <span className="pmb-footer__arrow">→</span>
                  </span>
                </div>
              </a>

              <div className="pmb-footer__map-meta">
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pmb-footer__directions-link"
                >
                  <GoogleMapPinIcon size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pmb-footer__bottom">
          <div className="pmb-footer__divider" />
          <div className="pmb-footer__bottom-row" style={{ animationDelay: "800ms" }}>
            <p className="pmb-footer__copyright">
              Copyright © {new Date().getFullYear()} PMB Constructions | Designed and
              Developed By Pixel Horse 
            </p>
            <div className="pmb-footer__locale">
              <span>Hyderabad</span>
              <span className="pmb-footer__locale-sep" />
              <span>India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}