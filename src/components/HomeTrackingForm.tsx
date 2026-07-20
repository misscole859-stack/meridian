"use client"
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function HomeTrackingForm() {
    const [trackingId, setTrackingId] = useState("");
    const router = useRouter();

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const id = trackingId.trim().toUpperCase();

        if (!id) return;

        router.push(`/track/${encodeURIComponent(id)}`);
  };
    return (
        <form
            onSubmit={handleSubmit}
            className="track-form"
        >
            <div className="input-group">
                <input 
                type="text" 
                placeholder="Tracking ID" 
                className="track-input"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)} />
                <button type="submit" className="track-btn"><i className="fa-solid fa-magnifying-glass"></i></button>
            </div>
        </form>
    )
}