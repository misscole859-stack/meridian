import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services - Cargonz Logistics",
  description: "Cargonz - Transportation & Logistics NextJs Template",
};

export default function Page() {
  return (
    <>
<section className="page-header" style={{ backgroundImage: "url('/images/img(10).jpeg')" }}>
              <div className="container page-header-content">
                  <h1 className="page-title">Our Services</h1>
                  <div className="breadcrumb">
                      <Link href="/" >Home</Link>
                      <span className="breadcrumb-icon"><i className="fa-solid fa-angle-right"></i></span>
                      <span>Services</span>
                  </div>
              </div>
          </section>
      
          
          <section className="services-section" id="services">
              <div className="container">
                  <div className="section-header">
                      <span className="section-label">What We Offer</span>
                      <h2 className="section-title">Premium Logistics Solutions</h2>
                      <p className="section-description">We offer a wide range of transportation and logistics services to meet all your needs.</p>
                  </div>
                  <div className="services-grid">
                      <div className="service-card">
                          <div className="service-image">
                              <Image src="/images/img(10).jpg" alt="Ocean Freight"  unoptimized width={1920} height={1080} sizes="100vw" />
                              <div className="service-overlay"></div>
                              <div className="service-icon"><i className="fa-solid fa-ship"></i></div>
                          </div>
                          <div className="service-content">
                              <h3 className="service-title">Ocean Freight</h3>
                              <p className="service-description">Comprehensive sea freight services for FCL and LCL shipments to global destinations with competitive rates.</p>
                              <Link href="/service-details"  className="service-link"><span>Learn More</span><i className="fa-solid fa-arrow-right"></i></Link>
                          </div>
                      </div>
                      <div className="service-card">
                          <div className="service-image">
                              <Image src="/images/img(10).jpeg" alt="Air Cargo"  unoptimized width={1920} height={1080} sizes="100vw" />
                              <div className="service-overlay"></div>
                              <div className="service-icon"><i className="fa-solid fa-plane-departure"></i></div>
                          </div>
                          <div className="service-content">
                              <h3 className="service-title">Air Cargo</h3>
                              <p className="service-description">Expedited air transport solutions for time-sensitive and high-value goods with priority handling.</p>
                              <Link href="/service-details-air"  className="service-link"><span>Learn More</span><i className="fa-solid fa-arrow-right"></i></Link>
                          </div>
                      </div>
                      <div className="service-card">
                          <div className="service-image">
                              <Image src="/images/img(1).jpeg" alt="Land Transport"  unoptimized width={1920} height={1080} sizes="100vw" />
                              <div className="service-overlay"></div>
                              <div className="service-icon"><i className="fa-solid fa-truck"></i></div>
                          </div>
                          <div className="service-content">
                              <h3 className="service-title">Land Transport</h3>
                              <p className="service-description">Flexible trucking and rail options for domestic and cross-border distribution with real-time tracking.</p>
                              <Link href="/service-details-land"  className="service-link"><span>Learn More</span><i className="fa-solid fa-arrow-right"></i></Link>
                          </div>
                      </div>
                      <div className="service-card">
                          <div className="service-image">
                              <Image src="/images/img(7).jpg" alt="Warehousing"  unoptimized width={1920} height={1080} sizes="100vw" />
                              <div className="service-overlay"></div>
                              <div className="service-icon"><i className="fa-solid fa-warehouse"></i></div>
                          </div>
                          <div className="service-content">
                              <h3 className="service-title">Warehousing</h3>
                              <p className="service-description">State-of-the-art storage facilities with inventory management and distribution services.</p>
                              <Link href="/service-details-warehousing"  className="service-link"><span>Learn More</span><i className="fa-solid fa-arrow-right"></i></Link>
                          </div>
                      </div>
                      <div className="service-card">
                          <div className="service-image">
                              <Image src="/images/img(9).jpeg" alt="Customs Clearance"  unoptimized width={1920} height={1080} sizes="100vw" />
                              <div className="service-overlay"></div>
                              <div className="service-icon"><i className="fa-solid fa-file-shield"></i></div>
                          </div>
                          <div className="service-content">
                              <h3 className="service-title">Customs Clearance</h3>
                              <p className="service-description">Expert assistance with documentation and regulatory compliance for international shipments.</p>
                              <Link href="/service-details-customs"  className="service-link"><span>Learn More</span><i className="fa-solid fa-arrow-right"></i></Link>
                          </div>
                      </div>
                      <div className="service-card">
                          <div className="service-image">
                              <Image src="/images/img1.jpg" alt="Special Cargo"  unoptimized width={1920} height={1080} sizes="100vw" />
                              <div className="service-overlay"></div>
                              <div className="service-icon"><i className="fa-solid fa-box-archive"></i></div>
                          </div>
                          <div className="service-content">
                              <h3 className="service-title">Special Cargo</h3>
                              <p className="service-description">Specialized handling for oversized, hazardous, and temperature-controlled cargo shipments.</p>
                              <a href="#" className="service-link"><span>Learn More</span><i className="fa-solid fa-arrow-right"></i></a>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
      
          
          <section className="process-section">
              <div className="container">
                  <div className="section-header">
                      <span className="section-label">How It Works</span>
                      <h2 className="section-title">Simple Shipping Process</h2>
                      <p className="section-description">Four easy steps to get your cargo delivered safely and efficiently</p>
                  </div>
                  <div className="process-grid">
                      <div className="process-step"><div className="process-icon"><i className="fa-solid fa-file-lines"></i><div className="process-number">1</div></div><h3 className="process-title">Request Quote</h3><p className="process-desc">Fill out our simple form to get a competitive rate.</p></div>
                      <div className="process-step"><div className="process-icon"><i className="fa-solid fa-box"></i><div className="process-number">2</div></div><h3 className="process-title">Prepare Cargo</h3><p className="process-desc">We help you with packaging and documentation.</p></div>
                      <div className="process-step"><div className="process-icon"><i className="fa-solid fa-ship"></i><div className="process-number">3</div></div><h3 className="process-title">Shipment</h3><p className="process-desc">Your goods are transported via optimal routes.</p></div>
                      <div className="process-step"><div className="process-icon"><i className="fa-solid fa-circle-check"></i><div className="process-number">4</div></div><h3 className="process-title">Delivery</h3><p className="process-desc">Safe arrival at the final destination.</p></div>
                  </div>
              </div>
          </section>
</>
  );
}
