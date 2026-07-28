import Link from "next/link";
import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { shipments } from "@/app/track/data";


export const metadata: Metadata = {
  title: "Track Shipment - Meridian Logistics",
  description: "Meridian Gloabal - Transportation & Logistics",
};

interface Props {
  params: Promise<{
    trackingId: string;
  }>;
}
const steps = [
  { key: "processed", label: "Processed", icon: "fa-box" },
  { key: "shipped", label: "Shipped", icon: "fa-truck" },
  { key: "transit", label: "In Transit", icon: "fa-ship" },
  { key: "arrived", label: "Arrived", icon: "fa-house-chimney" },
] as const;

export default async function SupportPage({ params }: Props) {

    const { trackingId } = await params;
    console.log(trackingId);
    const shipment = shipments[trackingId];


    if (!shipment) {notFound();}

    const currentIndex = steps.findIndex(s => s.key === shipment.currentStatus);
    const progressWidth = `${(currentIndex/(steps.length-1))*100}%`;

  return (
    <>
        <section className="page-header" style={{ backgroundImage: "url('/images/img(10).jpg')" }}>
            <div className="container page-header-content">
                  <h1 className="page-title">Shipment Overview</h1>
                  <div className="breadcrumb">
                      <Link href="/" >Home</Link>
                      <span className="breadcrumb-icon"><i className="fa-solid fa-angle-right"></i></span>
                      <span>Shipment</span>
                  </div>
            </div>
        </section>


            <section className="process-section pt-5">
              <div className="container">
                  <div className="row">
<section className="overflow-hidden bg-white w-full">
  {/* Header */}
  <div className="border-b border-amber-200 bg-amber-50 px-6 py-5">
    <div className="flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100">
        {/* <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-amber-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v4m0 4h.01M10.29 3.86L1.82 18A2 2 0 003.53 21h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
          />
        </svg> */}
      </div>

      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">
          Shipment Issue Detected
        </p>

        <h2 className="mt-1 text-2xl font-bold text-dark">
          Customs Clearance Pending
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Your shipment requires additional clearance before it can continue to
          the next delivery stage.
        </p>
      </div>
    </div>
  </div>

  {/* Body */}
  <div className="space-y-8 p-6">
    {/* Issue Details */}
    <div>
      <h3 className="text-lg font-semibold text-dark">Issue Details #{shipment.trackingId}</h3>

      <div className="mt-5 divide-y divide-slate-200 rounded-lg border border-slate-200 w-full">
        <div className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-3">
          <div className="font-medium text-dark">Issue Type</div>

          <div className="font-semibold text-slate-900 sm:col-span-2">
            Customs Duty &amp; Brokerage Fee Pending
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-3">
          <div className="font-medium text-dark">Status</div>

            <div className="font-semibold text-slate-900 sm:col-span-2">
              Awaiting Customer Action
            </div>
        </div>

        <div className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-3">
          <div className="font-medium text-dark">Description</div>

          <div className="space-y-4 sm:col-span-2">
            <p className="leading-7 text-slate-600">
              Customs authorities have reviewed your shipment and additional
              import charges are required before the shipment can be released.
            </p>

            <div className="mt-3">
              <p className="mb-2 font-medium text-dark">
                These charges include:
              </p>

              <ul className="space-y-2 text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-slate-400" />
                  Custom duties - £1,700.00
                </li>

                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-slate-400" />
                  Import VAT - £168.53
                </li>

                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-slate-400" />
                  Brokerage Service Charges - £85.00
                </li>

                <li className="flex items-center gap-2 mt-2">
                    <h5 className="mt-1 text-lg font-bold text-emerald-900">
                        TOTAL DUE - £1,953.53
                    </h5>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div className="border-t border-slate-200" />

    {/* Required Action */}
    <div className="mt-4">
      <h3 className="text-lg font-semibold text-slate-900">
        Required Action
      </h3>

      <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-5">
        <p className="leading-7 text-slate-700">
            To prevent further delays, please select your preferred payment option below and 
            submit the form. An invoice will then be generated and sent to your email address.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4 rounded-lg border border-emerald-200 bg-emerald-50 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-emerald-700">
            Estimated Clearance Time
          </p>

          <h4 className="mt-1 text-xl font-bold text-emerald-900">
            24-48 Business Hours
          </h4>

          <p className="mt-2 text-sm text-emerald-700">
            After payment has been successfully verified.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
</div>
</div>
</section>


            <section className="process-section pt-5">
              <div className="container">
                  <div className="row">
                      <div className="col-lg-5">
                          <div className="px-3 mb-0">
                                {/* <div className="col-md-5"> */}
                                    <h2 className="widget-title">Shipment Overview</h2>
                                    {/* <h3 className="h5-style mb-4">Shipment Info</h3> */}
                                    <div className="info-list-alt">
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="icon-box-small bg-light text-primary rounded-circle me-3 d-flex align-items-center justify-content-center">
                                                <i className="fa-solid fa-location-arrow"></i>
                                            </div>
                                            <div>
                                                <small className="text-muted d-block lh-1">Origin</small>
                                                <strong className="text-dark">{shipment.origin}</strong>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="icon-box-small bg-light text-primary rounded-circle me-3 d-flex align-items-center justify-content-center">
                                                <i className="fa-solid fa-location-dot"></i>
                                            </div>
                                            <div>
                                                <small className="text-muted d-block lh-1">Destination</small>
                                                <strong className="text-dark">{shipment.destination}</strong>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="icon-box-small bg-light text-primary rounded-circle me-3 d-flex align-items-center justify-content-center">
                                                <i className="fa-solid fa-weight-scale"></i>
                                            </div>
                                            <div>
                                                <small className="text-muted d-block lh-1">Weight</small>
                                                <strong className="text-dark">{shipment.weight}</strong>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="icon-box-small bg-light text-primary rounded-circle me-3 d-flex align-items-center justify-content-center">
                                                <i className="fa-solid fa-circle-exclamation"></i>
                                            </div>
                                            <div>
                                                <small className="text-muted d-block lh-1">Status</small>
                                                <strong className="text-dark">Awaiting Customs Payment</strong>
                                            </div>
                                        </div>

                                    </div>
                                {/* </div> */}


                          </div>
                      </div>
                      <div className="col-lg-7">
                          <div className="px-3 mb-0">
                              <h2 className="widget-title pt-lg-0 pt-5">Select Payment Method</h2>
                              <form 
                                className="row g-3" 
                                id="contact-form" 
                                action="/api/contact" 
                                method="POST">
                                  <input type="hidden" name="form_type" value="contact_form" />
                                  <div className="col-md-6">
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        defaultValue={shipment.receiverName}
                                        readOnly
                                    />
                                  </div>
                                  <div className="col-md-6">
                                    <input
                                        type="text"
                                        name="trackingId"
                                        className="form-control"
                                        defaultValue={shipment.trackingId}
                                        readOnly
                                    />
                                  </div>
                                  <div className="col-md-6">
                                    <input
                                        type="text"
                                        name="email"
                                        className="form-control"
                                        defaultValue={shipment.receiverEmail}
                                        readOnly
                                    />
                                  </div>
                                  <div className="col-md-6">
                                    <input
                                        type="text"
                                        name="total"
                                        className="form-control"
                                        defaultValue="£1,953.53"
                                        readOnly
                                    />
                                  </div>
                                <div className="col-md-12">
                                    <input
                                        type="text"
                                        name="reason"
                                        className="form-control"
                                        defaultValue="Customs Duty & Brokerage Fee"
                                        readOnly
                                    />
                                  </div>

                                  <div className="col-12">
                                      <select name="service" className="form-select" defaultValue="Not Specified">
                                          <option value="Not Specified">Select Payment Option</option>
                                          <option value="paypal">PayPal</option>
                                          <option value="bank transfer" disabled>Bank Transfer (Wire Transfer / SWIFT)</option>
                                          <option value="card" disabled>Credit / Debit Card</option>
                                          <option value="btc">Bitcoin (BTC)</option>
                                      </select>
                                  </div>
                                  <div className="col-12">
                                      <button type="submit" className="btn-hero btn-primary mt-3" data-hover="Submit"><span>Submit</span></button>
                                  </div>
                                  <div className="col-12 form-message"></div>
                              </form>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
      
    </>
  );
}
