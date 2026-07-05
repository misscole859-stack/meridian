"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const normalizedPathname = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const isCareersPage = normalizedPathname === "/careers";

  if (normalizedPathname === "/404") {
    return null;
  }

  return (
    <>
      <footer className="footer-main">
        <div className="footer-top">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-col footer-about">
                <h3 className="footer-title">About Cargonz</h3>
                <p className="footer-desc">
                  We are a leading logistics provider committed to delivering excellence in every shipment. Trust us to move
                  your business forward with reliability and care.
                </p>
                <div className="social-links">
                  <a href="#" className="social-icon">
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>
                  <a href="#" className="social-icon">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </a>
                  <a href="#" className="social-icon">
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </div>
              </div>
              <div className="footer-col">
                <h3 className="footer-title">Quick Links</h3>
                <ul className="footer-links">
                  <li>
                    <Link href="/about">About Us</Link>
                  </li>
                  <li>
                    <Link href="/our-fleet">Our Fleet</Link>
                  </li>
                  {isCareersPage ? (
                    <>
                      <li>
                        <Link href="/team">Our Team</Link>
                      </li>
                      <li>
                        <Link href="/careers">Careers</Link>
                      </li>
                      <li>
                        <Link href="/faq">FAQ</Link>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <Link href="/services">Our Services</Link>
                      </li>
                      <li>
                        <Link href="/tracking">Track Shipment</Link>
                      </li>
                      <li>
                        <Link href="/blog">News & Blog</Link>
                      </li>
                    </>
                  )}
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h3 className="footer-title">Services</h3>
                <ul className="footer-links">
                  <li>
                    <Link href="/service-details">Ocean Freight</Link>
                  </li>
                  <li>
                    <Link href="/service-details-air">Air Cargo</Link>
                  </li>
                  <li>
                    <Link href="/service-details-land">Land Transport</Link>
                  </li>
                  <li>
                    <Link href="/service-details-warehousing">Warehousing</Link>
                  </li>
                  <li>
                    <Link href="/service-details-customs">Customs Clearance</Link>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h3 className="footer-title">Contact Us</h3>
                <ul className="footer-links">
                  <li>
                    <i className="fa-solid fa-location-dot"></i> 123 Logistics Blvd, Jakarta, ID
                  </li>
                  <li>
                    <i className="fa-solid fa-phone"></i> +62 812-9000-2211
                  </li>
                  <li>
                    <i className="fa-solid fa-envelope"></i> info@cargonz.com
                  </li>
                  <li>
                    <i className="fa-regular fa-clock"></i> Mon - Sat: 08:00 - 18:00
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <p>
              &copy; 2026 Cargonz Logistics. All rights reserved. <Link href="/faq">Privacy Policy</Link> |{" "}
              <Link href="/faq">Terms of Service</Link>
            </p>
          </div>
        </div>
      </footer>

      <div className="progress-wrap">
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
        </svg>
      </div>
    </>
  );
}
