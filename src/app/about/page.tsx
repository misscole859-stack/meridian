import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Cargonz Logistics",
  description: "Cargonz - Transportation & Logistics NextJs Template",
};

export default function Page() {
  return (
    <>
<section className="page-header" style={{ backgroundImage: "url('/images/img(2).jpg')" }}>
              <div className="container page-header-content">
                  <h1 className="page-title">About Us</h1>
                  <div className="breadcrumb">
                      <Link href="/" >Home</Link>
                      <span className="breadcrumb-icon"><i className="fa-solid fa-angle-right"></i></span>
                      <span>About Us</span>
                  </div>
              </div>
          </section>
      
          
          <section className="section-padding">
              <div className="container">
                  <div className="row align-items-stretch">
                      <div className="col-lg-6 mb-5 mb-lg-0">
                          <div className="about-image-col">
                              <Image src="/images/img(7).jpg" alt="About Cargonz" className="about-image"  unoptimized width={1920} height={1080} sizes="100vw" />
                              <div className="year-badge">
                                  <span>25</span>
                                  Years Exp
                              </div>
                          </div>
                      </div>
                      <div className="col-lg-6 ps-lg-5">
                          <span className="section-label no-line">Who We Are</span>
                          <h2 className="section-title">We Are Logistics & Transport Company</h2>
                          <p className="section-description mb-4">Cargonz is a global leader in logistics and supply chain management. Since our inception in 1998, we have been dedicated to providing innovative and reliable transportation solutions to businesses of all sizes.</p>
                          <p className="mb-4">Our mission is to simplify global trade by offering seamless, efficient, and cost-effective logistics services. We believe in building long-term partnerships with our clients based on trust and transparency.</p>
                          
                          <ul className="check-list dark-text">
                              <li><i className="fa-solid fa-check"></i><span>Global Network covering 200+ Countries</span></li>
                              <li><i className="fa-solid fa-check"></i><span>Advanced Technology & Tracking Systems</span></li>
                              <li><i className="fa-solid fa-check"></i><span>Certified Professional Team</span></li>
                          </ul>
      
                          <div className="mt-5">
                              <a href="#" className="btn-hero btn-primary" data-hover="Our Services"><span>Our Services</span></a>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
      
          
          <section className="track-stats-section p-0">
              <div className="stats-box space-5xl">
                  <Image src="/images/img(10).jpg" alt="Company Statistics"  unoptimized width={1920} height={1080} sizes="100vw" />
                  <div className="stats-overlay"></div>
                  <div className="container">
                      <div className="stats-grid">
                          <div className="stat-card">
                              <div className="stat-value"><span className="counter-animate" data-target="2500">0</span>+</div>
                              <div className="stat-label">Professional Workers</div>
                          </div>
                          <div className="stat-card">
                              <div className="stat-value"><span className="counter-animate" data-target="205">0</span>+</div>
                              <div className="stat-label">Countries Covered</div>
                          </div>
                          <div className="stat-card">
                              <div className="stat-value"><span className="counter-animate" data-target="180">0</span>+</div>
                              <div className="stat-label">Corporate Clients</div>
                          </div>
                          <div className="stat-card">
                              <div className="stat-value"><span className="counter-animate" data-target="450">0</span>+</div>
                              <div className="stat-label">Owned Vehicles</div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
      
          
          <section className="section-padding">
              <div className="container">
                  <div className="section-header">
                      <span className="section-label">Our Team</span>
                      <h2 className="section-title">Meet Our Experts</h2>
                      <p className="section-description">Dedicated professionals working together to deliver excellence.</p>
                  </div>
                  
                  <div className="swiper team-slider">
                      <div className="swiper-wrapper">
                          
                          <div className="swiper-slide">
                              <div className="team-card">
                                  <div className="team-image">
                                      <Image src="/images/avatar-big2.jpg" alt="David Morgan"  unoptimized fill sizes="100vw" />
                                      <div className="team-overlay"></div>
                                      <div className="team-badge">
                                          <i className="fa-solid fa-star"></i>
                                      </div>
                                  </div>
                                  <div className="team-info">
                                      <h3 className="team-name">David Morgan</h3>
                                      <span className="team-role">CEO & Founder</span>
                                      <p className="team-bio">Leading with 15+ years of logistics excellence</p>
                                      <div className="social-links justify-content-center">
                                          <a href="#" className="social-icon"><i className="fa-brands fa-linkedin-in"></i></a>
                                          <a href="#" className="social-icon"><i className="fa-brands fa-twitter"></i></a>
                                          <a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
                                      </div>
                                  </div>
                                  <div className="card-shine"></div>
                              </div>
                          </div>
                          
                          <div className="swiper-slide">
                              <div className="team-card">
                                  <div className="team-image">
                                      <Image src="/images/avatar-big1.jpg" alt="Sarah Jenkins"  unoptimized fill sizes="100vw" />
                                      <div className="team-overlay"></div>
                                      <div className="team-badge">
                                          <i className="fa-solid fa-medal"></i>
                                      </div>
                                  </div>
                                  <div className="team-info">
                                      <h3 className="team-name">Sarah Jenkins</h3>
                                      <span className="team-role">Operations Director</span>
                                      <p className="team-bio">Streamlining operations across global networks</p>
                                      <div className="social-links justify-content-center">
                                          <a href="#" className="social-icon"><i className="fa-brands fa-linkedin-in"></i></a>
                                          <a href="#" className="social-icon"><i className="fa-brands fa-twitter"></i></a>
                                          <a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
                                      </div>
                                  </div>
                                  <div className="card-shine"></div>
                              </div>
                          </div>
                          
                          <div className="swiper-slide">
                              <div className="team-card">
                                  <div className="team-image">
                                      <Image src="/images/avatar-big3.jpg" alt="Michael Chen"  unoptimized fill sizes="100vw" />
                                      <div className="team-overlay"></div>
                                      <div className="team-badge">
                                          <i className="fa-solid fa-crown"></i>
                                      </div>
                                  </div>
                                  <div className="team-info">
                                      <h3 className="team-name">Michael Chen</h3>
                                      <span className="team-role">Head of Logistics</span>
                                      <p className="team-bio">Innovating supply chain solutions worldwide</p>
                                      <div className="social-links justify-content-center">
                                          <a href="#" className="social-icon"><i className="fa-brands fa-linkedin-in"></i></a>
                                          <a href="#" className="social-icon"><i className="fa-brands fa-twitter"></i></a>
                                          <a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
                                      </div>
                                  </div>
                                  <div className="card-shine"></div>
                              </div>
                          </div>
                           
                           <div className="swiper-slide">
                              <div className="team-card">
                                  <div className="team-image">
                                      <Image src="/images/avatar-big4.jpg" alt="James Wilson"  unoptimized fill sizes="100vw" />
                                      <div className="team-overlay"></div>
                                      <div className="team-badge">
                                          <i className="fa-solid fa-shield-halved"></i>
                                      </div>
                                  </div>
                                  <div className="team-info">
                                      <h3 className="team-name">James Wilson</h3>
                                      <span className="team-role">Transport Manager</span>
                                      <p className="team-bio">Ensuring safe and timely deliveries daily</p>
                                      <div className="social-links justify-content-center">
                                          <a href="#" className="social-icon"><i className="fa-brands fa-linkedin-in"></i></a>
                                          <a href="#" className="social-icon"><i className="fa-brands fa-twitter"></i></a>
                                          <a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
                                      </div>
                                  </div>
                                  <div className="card-shine"></div>
                              </div>
                          </div>
                      </div>
                      
                      <div className="swiper-pagination position-relative mt-5"></div>
                  </div>
              </div>
          </section>
      
          <section className="blog-section">
              <div className="why-choose-bg" style={{ backgroundImage: "url('/images/img(10).jpg')" }}></div>
              <div className="why-choose-overlay"></div>
              <div className="container">
                  <div className="section-header">
                      <span className="section-label light">Latest News</span>
                      <h2 className="section-title light">Logistics Insights & Updates</h2>
                      <p className="section-description light">Stay informed with the latest trends, tips, and news from the transportation industry.</p>
                  </div>
                  
                  <div className="blog-grid">
                      
                      <div className="blog-card">
                          <div className="blog-image">
                              <Image src="/images/img(1).jpg" alt="Global Supply Chain Trends"  unoptimized fill sizes="100vw" />
                              <span className="blog-date">Oct 24, 2026</span>
                          </div>
                          <div className="blog-content">
                              <h3 className="blog-title"><Link href="/blog-details" >Global Supply Chain Trends to Watch in 2027</Link></h3>
                              <p className="blog-desc">Explore the key technologies and strategies shaping the future of global logistics and supply chain management.</p>
                              <Link href="/blog-details"  className="blog-link">Read More <i className="fa-solid fa-arrow-right-long"></i></Link>
                          </div>
                      </div>
                      
                      
                      <div className="blog-card">
                          <div className="blog-image">
                              <Image src="/images/img(2).jpg" alt="Optimizing Cargo for Safer Transport"  unoptimized fill sizes="100vw" />
                              <span className="blog-date">Oct 18, 2026</span>
                          </div>
                          <div className="blog-content">
                              <h3 className="blog-title"><Link href="/blog-details" >Optimizing Your Cargo for Safer Transport</Link></h3>
                              <p className="blog-desc">Essential tips on packaging, labeling, and securing your goods to ensure they arrive safely at their destination.</p>
                              <Link href="/blog-details"  className="blog-link">Read More <i className="fa-solid fa-arrow-right-long"></i></Link>
                          </div>
                      </div>
                      
                      
                      <div className="blog-card">
                          <div className="blog-image">
                              <Image src="/images/img(3).jpg" alt="Benefits of Modern Warehousing Solutions"  unoptimized fill sizes="100vw" />
                              <span className="blog-date">Oct 12, 2026</span>
                          </div>
                          <div className="blog-content">
                              <h3 className="blog-title"><Link href="/blog-details" >The Benefits of Modern Warehousing Solutions</Link></h3>
                              <p className="blog-desc">How smart warehousing and inventory management can reduce costs and improve delivery speed for your business.</p>
                              <Link href="/blog-details"  className="blog-link">Read More <i className="fa-solid fa-arrow-right-long"></i></Link>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
</>
  );
}
