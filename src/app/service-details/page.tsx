import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ocean Freight Details - Cargonz Logistics",
  description: "Cargonz - Transportation & Logistics NextJs Template",
};

export default function Page() {
  return (
    <>
<section className="page-header" style={{ backgroundImage: "url('/images/img(10).jpg')" }}>
              <div className="container page-header-content">
                  <h1 className="page-title">Ocean Freight</h1>
                  <div className="breadcrumb">
                      <Link href="/" >Home</Link>
                      <span className="breadcrumb-icon"><i className="fa-solid fa-angle-right"></i></span>
                      <Link href="/services" >Services</Link>
                      <span className="breadcrumb-icon"><i className="fa-solid fa-angle-right"></i></span>
                      <span>Ocean Freight</span>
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
                                  <li><Link href="/service-details"  className="active">Ocean Freight <i className="fa-solid fa-arrow-right"></i></Link></li>
                                  <li><Link href="/service-details-air" >Air Cargo <i className="fa-solid fa-arrow-right"></i></Link></li>
                                  <li><Link href="/service-details-land" >Land Transport <i className="fa-solid fa-arrow-right"></i></Link></li>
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
                              <Image src="/images/img(10).jpg" alt="Ad" className="img-fluid h-100 w-100"  unoptimized width={1920} height={1080} sizes="100vw" />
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
                              <Image src="/images/img(10).jpg" alt="Ocean Freight" className="img-fluid rounded"  unoptimized width={1920} height={1080} sizes="100vw" />
                          </div>
                          
                          <div className="service-detail-content">
                              <h2 className="mb-4">Ocean Freight Services</h2>
                              <p>Ocean freight is the most common mode of transport that importers and exporters use. In fact, a full 90% of everything is shipped by ocean freight and sea freight. The other modes of transport (courier, air freight, express) are all faster, but they are also more expensive. Smaller shipments, and products with a high value, are often shipped by these other modes.</p>
                              <p>Cargonz provides a highly efficient network for all your International Ocean Freight needs. It delivers cargo across all major global routes and to key inland destinations. We offer a comprehensive range of FCL (Full Container Load) and LCL (Less than Container Load) services.</p>
                              
                              <div className="row my-5">
                                  <div className="col-md-6 mb-4 mb-md-0">
                                      <Image src="/images/img(2).jpg" alt="Feature" className="img-fluid rounded img-vertical-height"  unoptimized width={1920} height={1080} sizes="100vw" />
                                  </div>
                                  <div className="col-md-6">
                                      <h3 className="mb-3">Why Choose Ocean Freight?</h3>
                                      <p>Ideally suited for heavy or bulky goods, ocean freight is the most cost-effective way to transport your cargo globally.</p>
                                      <ul className="check-list dark-text mt-4">
                                          <li><i className="fa-solid fa-check"></i><span>Cost-Effective Transport</span></li>
                                          <li><i className="fa-solid fa-check"></i><span>Large Capacity for Bulky Goods</span></li>
                                          <li><i className="fa-solid fa-check"></i><span>Global Reach & Connectivity</span></li>
                                          <li><i className="fa-solid fa-check"></i><span>Environmentally Friendly</span></li>
                                      </ul>
                                  </div>
                              </div>
      
                              <h3 className="mb-4">How It Works</h3>
                              <p className="mb-5">Our ocean freight process is designed to be simple and transparent. We handle all the complexities of international shipping so you can focus on your business.</p>
      
                              <div className="accordion" id="serviceAccordion">
                                  <div className="accordion-item">
                                      <h2 className="accordion-header">
                                          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true">
                                              1. Booking & Documentation
                                          </button>
                                      </h2>
                                      <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#serviceAccordion">
                                          <div className="accordion-body">
                                              We assist you with all necessary documentation including Bill of Lading, Commercial Invoice, and Packing List to ensure smooth customs clearance.
                                          </div>
                                      </div>
                                  </div>
                                  <div className="accordion-item">
                                      <h2 className="accordion-header">
                                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                                              2. Cargo Collection & Loading
                                          </button>
                                      </h2>
                                      <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#serviceAccordion">
                                          <div className="accordion-body">
                                              We arrange for the pickup of your goods from your warehouse or supplier and handle the secure loading into containers.
                                          </div>
                                      </div>
                                  </div>
                                  <div className="accordion-item">
                                      <h2 className="accordion-header">
                                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                                              3. Ocean Transit & Tracking
                                          </button>
                                      </h2>
                                      <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#serviceAccordion">
                                          <div className="accordion-body">
                                              Your cargo is shipped via our premium carrier partners. You can track your shipment in real-time using our advanced tracking system.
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
