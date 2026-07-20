import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import TrackingSearchForm from "@/components/TrackingSearchForm";

export const metadata: Metadata = {
  title: "Track Shipment - Meridian Global Logistics",
  description: "Meridian Global - Transportation & Logistics",
};

export default function Page() {
  return (
    <>
        <section className="page-header" style={{ backgroundImage: "url('/images/img(10).jpg')" }}>
              <div className="container page-header-content">
                  <h1 className="page-title">Track Shipment</h1>
                  <div className="breadcrumb">
                      <Link href="/" >Home</Link>
                      <span className="breadcrumb-icon"><i className="fa-solid fa-angle-right"></i></span>
                      <span>Tracking</span>
                  </div>
              </div>
          </section>
      
        <section className="section-padding pb-0">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-10">

                        <div className="tracking-search-alt shadow-sm bg-white p-4 p-md-5 rounded-4 mb-5 text-center position-relative overflow-hidden">
                            <div className="position-absolute top-0 end-0 opacity-10 p-4 d-lg-block d-none">
                                <i className="fa-solid fa-box-open fa-6x text-primary"></i>
                            </div>
                            <span className="section-label no-line justify-content-center mb-2">Real-Time Updates</span>
                            <h2 className="mb-4 position-relative z-1">Track Your Parcel</h2>

                            {/* <form className="position-relative z-1 mx-auto" style={{ maxWidth: "600px" }}>
                                <div className="input-group shadow-sm rounded-pill overflow-hidden border">
                                    <span className="input-group-text bg-white border-0 ps-4 text-muted"><i className="fa-solid fa-magnifying-glass"></i></span>
                                    <input type="text" placeholder="Tracking Number (e.g. CRGZ-8829100)" className="form-control border-0 px-3 shadow-none"/>
                                    <button type="button" className="btn btn-primary px-4 px-md-5 fw-bold" data-hover="Track Now">Track Now</button>
                                </div>
                            </form> */}
                            <TrackingSearchForm />

                        </div>

                    </div>
                    </div>
            </div>
        </section>
      
    </>
  );
}
