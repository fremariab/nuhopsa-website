import Link from "next/link";
import PatternLayer from "@/components/ui/PatternLayer";

const quickLinks = [
  { label: "About",            href: "/about" },
  { label: "Event Calendar",   href: "/events" },
  { label: "News",             href: "/news" },
  { label: "Gallery",          href: "/gallery" },
  { label: "Get Involved",     href: "/get-involved" },
  { label: "Committee Message", href: "/committee-message" },
  { label: "Class Representatives", href: "/class-representatives" },
  { label: "Donate",           href: "/donate" },
];

const socialLinks = [
  { label: "Facebook",  href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Twitter/X", href: "https://x.com" },
  { label: "LinkedIn",  href: "https://linkedin.com" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-root">
      <PatternLayer tone="deep" from="bottom" />
      <div className="section-container">

        {/* Top grid */}
        <div className="footer-grid">

          {/* Brand col */}
          <div className="footer-brand-col">
            <span className="footer-logo">NUHOPSA</span>
            <p className="footer-tagline">
              National Union of Holy Child Past Students Association —
              connecting alumni of Holy Child School and College across the globe.
            </p>
            {/* Social icons */}
            <div className="footer-socials">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label={s.label}
                >
                  {s.label.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="footer-links-col">
            <span className="footer-col-heading">Quick links</span>
            <ul className="footer-link-list">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="footer-link link-draw">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact col */}
          <div className="footer-contact-col">
            <span className="footer-col-heading">Get in touch</span>
            <ul className="footer-link-list">
              <li>
                <a href="mailto:website4nuhopsa@gmail.com" className="footer-link link-draw">
                  website4nuhopsa@gmail.com
                </a>
              </li>
            </ul>

          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <span className="footer-copy">
            © {year} NUHOPSA. All rights reserved.
          </span>
        </div>

      </div>
    </footer>
  );
}