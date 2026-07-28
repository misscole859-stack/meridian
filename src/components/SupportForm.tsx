"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function SupportForm() {
  const router = useRouter();
  const [trackingId, setTrackingId] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const id = trackingId.trim().toUpperCase();

    if (!id) return;

    router.push(`/customer-support/${encodeURIComponent(id)}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="position-relative z-1 mx-auto"
      style={{ maxWidth: "600px" }}
    >
      <div className="input-group shadow-sm rounded-pill overflow-hidden border">
        <span className="input-group-text bg-white border-0 ps-4 text-muted">
          <i className="fa-solid fa-magnifying-glass"></i>
        </span>

        <input
          type="text"
          className="form-control border-0 px-3 shadow-none"
          placeholder="Tracking Number (e.g. AAA-1234567)"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
        />

        <button
          type="submit"
          className="btn btn-primary px-4 px-md-5 fw-bold"
          data-hover="Track Now"
        >
          Track Now
        </button>
      </div>
    </form>
  );
}