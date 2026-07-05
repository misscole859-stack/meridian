import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Warehousing Details - Cargonz Logistics",
  description: "Cargonz - Transportation & Logistics NextJs Template",
};

export default function Page() {
  return (
    <>
<section className="page-header" style={{ backgroundImage: "url('/images/img(5).jpg')" }}>
              <div className="container page-header-content">
                  <h1 className="page-title">Warehousing Solutions</h1>
                  <div className="breadcrumb">
                      <Link href="/" >Home</Link>
                      <span className="breadcrumb-icon"><i className="fa-solid fa-angle-right"></i></span>
                      <Link href="/services" >Services</Link>
                      <span className="breadcrumb-icon"><i className="fa-solid fa-angle-right"></i></span>
                      <span>Warehousing</span>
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
                                  <li><Link href="/service-details-land" >Land Transport <i className="fa-solid fa-arrow-right"></i></Link></li>
                                  <li><Link href="/service-details-warehousing"  className="active">Warehousing <i className="fa-solid fa-arrow-right"></i></Link></li>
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
                              <Image src="/images/img(5).jpg" alt="Ad" className="img-fluid h-100 w-100"  unoptimized width={1920} height={1080} sizes="100vw" />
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
                              <Image src="/images/img(5).jpg" alt="Warehousing" className="img-fluid h-100 rounded"    unoptimized width={1920} height={1080} sizes="100vw" />
                          </div>
                          
                          <div className="service-detail-content">
                              <h2 className="mb-4">Warehousing Solutions</h2>
                              <p>Our state-of-the-art warehousing facilities provide safe, secure, and flexible storage options for your inventory. Located near major ports and transport hubs, our warehouses are designed to streamline your supply chain. We offer both short-term and long-term storage solutions, including temperature-controlled areas for sensitive goods.</p>
                              <p>Cargonz goes beyond simple storage. Our inventory management systems give you real-time visibility of your stock, and our value-added services like picking, packing, and labeling help prepare your goods for final distribution.</p>
                              
                              <div className="row my-5">
                                  <div className="col-md-6 mb-4 mb-md-0">
                                      <Image src="/images/img(6).jpg" alt="Feature" className="img-fluid rounded img-vertical-height"  unoptimized width={1920} height={1080} sizes="100vw" />
                                  </div>
                                  <div className="col-md-6">
                                      <h3 className="mb-3">Why Choose Our Warehousing?</h3>
                                      <p>Optimized storage solutions that reduce your overhead costs and improve inventory accuracy.</p>
                                      <ul className="check-list dark-text mt-4">
                                          <li><i className="fa-solid fa-check"></i><span>Secure & Monitored Facilities</span></li>
                                          <li><i className="fa-solid fa-check"></i><span>Inventory Management System</span></li>
                                          <li><i className="fa-solid fa-check"></i><span>Pick & Pack Services</span></li>
                                          <li><i className="fa-solid fa-check"></i><span>Distribution & Fulfillment</span></li>
                                      </ul>
                                  </div>
                              </div>
      
                              <h3 className="mb-4">How It Works</h3>
                              <p className="mb-5">Our warehousing process is fully integrated with our transport services, creating a seamless flow of goods.</p>
      
                              <div className="accordion" id="serviceAccordion">
                                  <div className="accordion-item">
                                      <h2 className="accordion-header">
                                          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true">
                                              1. Receiving & Inspection
                                          </button>
                                      </h2>
                                      <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#serviceAccordion">
                                          <div className="accordion-body">
                                              We receive your inbound cargo, inspect it for quality and quantity, and log it into our inventory system.
                                          </div>
                                      </div>
                                  </div>
                                  <div className="accordion-item">
                                      <h2 className="accordion-header">
                                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                                              2. Storage & Management
                                          </button>
                                      </h2>
                                      <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#serviceAccordion">
                                          <div className="accordion-body">
                                              Goods are stored in optimal conditions. You can monitor stock levels remotely via our client portal.
                                          </div>
                                      </div>
                                  </div>
                                  <div className="accordion-item">
                                      <h2 className="accordion-header">
                                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                                              3. Order Fulfillment & Dispatch
                                          </button>
                                      </h2>
                                      <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#serviceAccordion">
                                          <div className="accordion-body">
                                              Upon request, we pick, pack, and ship your orders to their final destination efficiently.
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
