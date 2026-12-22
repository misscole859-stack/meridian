// app/track/data.ts

export type TrackingStatus =
  | "processed"
  | "pickup"
  | "shipped"
  | "transit"
  | "arrived";

export interface TrackingHistory {
  title: string;
  description: string;
  date: string;
  time: string;
  icon: string;
  badge?: string;
}

export interface Shipment {
  trackingId: string;
  senderName: string;
  senderEmail: string;
  receiverName: string;
  receiverEmail: string;
  expectedDelivery: string;

  origin: string;
  destination: string;
  weight: string;

  currentStatus: TrackingStatus;

  history: TrackingHistory[];
}

export const shipments: Record<string, Shipment> = {
  "CRGZ-8829100": {
    trackingId: "CRGZ-8829100",
    senderName: "James twedt",
    receiverName: "David Hope",
    senderEmail: "Davidhope101010@gmail.com",
    receiverEmail: "hope12839@msn.com",

    expectedDelivery: "Oct 28, 2026",

    origin: "Shanghai, China",
    destination: "Jakarta, Indonesia",
    weight: "2,500 KG",

    currentStatus: "transit",

    history: [
      {
        title: "In Transit (Ocean)",
        description:
          "Vessel departed from Port of Shanghai. Currently in transit to Jakarta.",
        date: "Oct 24",
        time: "11:00",
        icon: "ship",
        badge: "Ocean Freight",
      },
      {
        title: "Departure from Origin",
        description:
          "Shipment has left the origin facility and is en route to the port.",
        date: "Oct 21",
        time: "14:15",
        icon: "truck",
      },
      {
        title: "Package Received",
        description: "Shipment received at Shanghai Origin Facility.",
        date: "Oct 20",
        time: "09:30",
        icon: "box",
      },
    ],
  },

  "CRGZ-9938112": {
    trackingId: "CRGZ-9938112",
    senderName: "James twedt",
    receiverName: "David Hope",
    senderEmail: "Davidhope101010@gmail.com",
    receiverEmail: "hope12839@msn.com",

    expectedDelivery: "Nov 02, 2026",

    origin: "Hamburg, Germany",
    destination: "Lagos, Nigeria",
    weight: "820 KG",

    currentStatus: "shipped",

    history: [
      {
        title: "Shipment Dispatched",
        description: "Cargo departed Hamburg warehouse.",
        date: "Oct 30",
        time: "08:20",
        icon: "truck",
      },
      {
        title: "Shipment Processed",
        description: "Package processed and ready for dispatch.",
        date: "Oct 29",
        time: "16:30",
        icon: "box",
      },
    ],
  },

  "MG-2026-847291": {
    trackingId: "MG-2026-847291",
    senderName: "Alexis XJ",
    receiverName: "Thomas Carl Walstrom",
    senderEmail: "privategmail900@gmail.com",
    receiverEmail: "thomaswalstrom808@gmail.com",
    expectedDelivery: "Pending vessel booking",
    origin: "Fort Worth, Texas, USA",
    destination: "Honolulu, Hawaii, USA",
    currentStatus: "processed",
    weight: "",

  // vehicles: [
  //   {
  //     vehicle: "2015 Jeep Grand Cherokee",
  //     colour: "Pearl White",
  //     condition: "Used - Running",
  //     status: "collected",
  //   },
  //   {
  //     vehicle: "1978 Jeep Wagoneer",
  //     colour: "Dark Brown",
  //     condition: "Used - Running",
  //     status: "collected",
  //   },
  // ],

  // shippingMethod: "RoRo Shipping",
  // vehicleCount: 2,

    history: [
      {
        title: "Vehicle Pickup Completed",
        description:
          "Both vehicles were successfully collected from Fort Worth, Texas, and are now in the custody of Meridian Global Logistics.",
        date: "Dec 22, 2026",
        time: "10:30",
        icon: "truck",
      },
      {
        title: "Pickup Arrangements Confirmed",
        description:
          "Transportation arrangements were confirmed for two Jeep vehicles scheduled for delivery to Honolulu, Hawaii.",
        date: "Dec 21, 2026",
        time: "09:00",
        icon: "clipboard-check",
      },
      {
        title: "Shipment Request Received",
        description:
          "Meridian Global Logistics received the vehicle transportation request initiated by Alexis XJ.",
        date: "Dec 21, 2026",
        time: "08:30",
        icon: "package",
      },
    ],
  },
    "CASD-7938122": {
    trackingId: "CASD-7938122",
    senderName: "James twedt",
    receiverName: "David Hope",
    senderEmail: "Davidhope101010@gmail.com",
    receiverEmail: "hope12839@msn.com",
    expectedDelivery: "Aug 11, 2026",

    origin: "Brussels, Belgium",
    destination: "San Diego, CA, USA",
    weight: "6.4 KG",

    currentStatus: "transit",

    history: [
      {
        title: "U.S. Customs Clearance Fee Payment Confirmed",
        description: "Your payment for the required customs clearance fees has been successfully received and verified.",
        date: "Aug 09",
        time: "11:13",
        icon: "truck",
      },
      {
        title: "U.S. Customs Clearance Pending",
        description: "Shipment at Los Angeles International Airport (LAX) is currently undergoing U.S. customs clearance. The shipment will proceed to San Diego once clearance and any applicable import requirements have been completed.",
        date: "Aug 6",
        time: "04:58",
        icon: "truck",
      },
      {
        title: "Arrived at Los Angeles Gateway",
        description: "Your shipment has arrived at Los Angeles International Airport (LAX) and is awaiting processing before being forwarded to its next destination or local distribution facility.",
        date: "Aug 5",
        time: "01:24",
        icon: "truck",
      },
      {
        title: "Customs Duty & Brokerage Fee Payment Confirmed",
        description: "Your payment for the required customs duty and brokerage fees has been successfully received and verified.",
        date: "Aug 1",
        time: "10:08",
        icon: "truck",
      },
      {
        title: "Cargo Withheld at Heathrow Airport",
        description: "Your shipment is temporarily on hold at Heathrow Airport pending customs and security clearance.",
        date: "Jul 27",
        time: "14:01",
        icon: "truck",
      },
      {
        title: "Cargo arrived Heathrow",
        description: "The shipment has arrived at Heathrow Airport",
        date: "Jul 27",
        time: "11:37",
        icon: "truck",
      },
      {
        title: "Shipment Dispatched",
        description: "Cargo departed Brussels warehouse.",
        date: "Jul 25",
        time: "12:16",
        icon: "truck",
      },
      {
        title: "Shipment Processed",
        description: "Package processed and ready for dispatch.",
        date: "Jul 25",
        time: "09:34",
        icon: "ox",
      },
    ],
  },
};
