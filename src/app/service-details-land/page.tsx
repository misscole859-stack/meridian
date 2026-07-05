import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Land Transport Details - Cargonz Logistics",
  description: "Cargonz - Transportation & Logistics NextJs Template",
};

export default function Page() {
  return (
    <>
<section className="page-header" style={{ backgroundImage: "url('/images/img(7).jpg')" }}>
              <div className="container page-header-content">
                  <h1 className="page-title">Land Transport</h1>
                  <div className="breadcrumb">
                      <Link href="/" >Home</Link>
                      <span className="breadcrumb-icon"><i className="fa-solid fa-angle-right"></i></span>
                      <Link href="/services" >Services</Link>
                      <span className="breadcrumb-icon"><i className="fa-solid fa-angle-right"></i></span>
                      <span>Land Transport</span>
                  </div>
              </div>
          </section>
      
          
          <section className="section-padding">
              <div className="container">
                  <div className="row">
                      <h2 className="visually-hidden">Page Content</h2>
                      
                      <div className="col-lg-4 mb-5 mb-lg-0 order-2 order-lg-1">
                          
                          
                          <div className="sidebar-widget">
                              <h2 className="widget-title">All Services</h2>
                              <ul className="cat-list service-list-widget">
                                  <li><Link href="/service-details" >Ocean Freight <i className="fa-solid fa-arrow-right"></i></Link></li>
                                  <li><Link href="/service-details-air" >Air Cargo <i className="fa-solid fa-arrow-right"></i></Link></li>
                                  <li><Link href="/service-details-land"  className="active">Land Transport <i className="fa-solid fa-arrow-right"></i></Link></li>
                                  <li><Link href="/service-details-warehousing" >Warehousing <i className="fa-solid fa-arrow-right"></i></Link></li>
                                  <li><Link href="/service-details-customs" >Customs Clearance <i className="fa-solid fa-arrow-right"></i></Link></li>
                                   
                              </ul>
                          </div>
      
                          
                          <div className="sidebar-widget">
                              <h2 className="widget-title">Downloads</h2>
                              <div className="brochure-box">
                                  <a href="#" className="brochure-btn">
                                      <span className="icon"><i className="fa-regular fa-file-pdf"></i></span>
                                      <span className="text">
                                          <span className="title">Service Brochure</span>
                                          <span className="size">PDF, 2.5MB</span>
                                      </span>
                                      <span className="download"><i className="fa-solid fa-download"></i></span>
                                  </a>
                                  <a href="#" className="brochure-btn mt-3">
                                      <span className="icon"><i className="fa-regular fa-file-word"></i></span>
                                      <span className="text">
                                          <span className="title">Company Profile</span>
                                          <span className="size">DOC, 1.2MB</span>
                                      </span>
                                      <span className="download"><i className="fa-solid fa-download"></i></span>
                                  </a>
                              </div>
                          </div>
      
                          
                          <div className="sidebar-widget p-0 overflow-hidden text-center position-relative">
                              <Image src="/images/img(7).jpg" alt="Ad" className="img-fluid h-100 w-100"  unoptimized width={1920} height={1080} sizes="100vw" />
                              <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center bg-dark bg-opacity-75 text-white p-4">
                                  
                                  <h3>Need Help?</h3>
                                  <p>Call us for any logistics questions.</p>
                                  <h3 className="mb-4 text-white">+62 812-9000-2211</h3>
                                   <a href="#" className="btn btn-primary" data-hover="Contact Us">Contact Us</a>
                              </div>
                          </div>
                          
                      </div>
      
                      
                      <div className="col-lg-8 ps-lg-5 order-1 order-lg-2">
                          <div className="service-detail-image mb-5">
                              <Image src="/images/img(7).jpg" alt="Land Transport" className="img-fluid h-100 rounded"    unoptimized width={1920} height={1080} sizes="100vw" />
                          </div>
                          
                          <div className="service-detail-content">
                              <h2 className="mb-4">Land Transport Services</h2>
                              <p>Our Land Transport services provide flexible, reliable, and efficient overland shipping solutions. Whether moving cargo across the city or across borders, our extensive fleet of trucks and network of partners ensures your goods arrive safely and on time. We offer both Full Truck Load (FTL) and Less than Truck Load (LTL) options.</p>
                              <p>Cargonz connects major economic hubs with remote locations, providing a seamless door-to-door delivery experience. Our modern fleet is equipped with GPS tracking, ensuring total visibility of your shipment throughout its journey.</p>
                              
                              <div className="row my-5">
                                  <div className="col-md-6 mb-4 mb-md-0">
                                      <Image src="/images/img(4).jpg" alt="Feature" className="img-fluid rounded img-vertical-height"  unoptimized width={1920} height={1080} sizes="100vw" />
                                  </div>
                                  <div className="col-md-6">
                                      <h3 className="mb-3">Why Choose Land Transport?</h3>
                                      <p>Overland transport is the most flexible shipping method, offering direct access to any location accessible by road.</p>
                                      <ul className="check-list dark-text mt-4">
                                          <li><i className="fa-solid fa-check"></i><span>Door-to-Door Service</span></li>
                                          <li><i className="fa-solid fa-check"></i><span>Flexible Routes & Schedules</span></li>
                                          <li><i className="fa-solid fa-check"></i><span>Cost-Effective for Regional</span></li>
                                          <li><i className="fa-solid fa-check"></i><span>Real-Time GPS Tracking</span></li>
                                      </ul>
                                  </div>
                              </div>
      
                              <h3 className="mb-4">How It Works</h3>
                              <p className="mb-5">Our land transport process is designed for maximum flexibility and reliability. We manage the logistics so your goods move smoothly from origin to destination.</p>
      
                              <div className="accordion" id="serviceAccordion">
                                  <div className="accordion-item">
                                      <h2 className="accordion-header">
                                          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true">
                                              1. Pickup & Consolidation
                                          </button>
                                      </h2>
                                      <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#serviceAccordion">
                                          <div className="accordion-body">
                                              We collect your goods from the specified location. For LTL shipments, we consolidate cargo at our local hub for efficiency.
                                          </div>
                                      </div>
                                  </div>
                                  <div className="accordion-item">
                                      <h2 className="accordion-header">
                                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                                              2. Transit & Monitoring
                                          </button>
                                      </h2>
                                      <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#serviceAccordion">
                                          <div className="accordion-body">
                                              Your cargo travels via our optimized routes. Our team monitors road conditions and traffic to minimize delays.
                                          </div>
                                      </div>
                                  </div>
                                  <div className="accordion-item">
                                      <h2 className="accordion-header">
                                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                                              3. Final Delivery
                                          </button>
                                      </h2>
                                      <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#serviceAccordion">
                                          <div className="accordion-body">
                                              We deliver the goods directly to the recipient's door, handle unloading if requested, and obtain proof of delivery.
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              
                          </div>
                      </div>
                  </div>
              </div>
          </section>
</>
  );
}
