export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
}

export interface FamilySide {
  side: "Bride" | "Groom";
  label: string;
  parents: string;
  hometown: string;
  note?: string;
}

export interface DressCodeItem {
  occasion: string;
  attire: string;
  palette: string[];
}

export const WEDDING = {
  couple: {
    first: "Kshitij",
    second: "Janhvi",
    amp: "&",
  },
  blessing: "॥ श्री गणेशाय नमः ॥",
  blessingSub: "With the blessings of our elders",
  inviteLine: "Together with our families, we joyfully invite you to celebrate the wedding of",
  dateDisplay: "Sunday, 14 February 2027",
  timeDisplay: "6:00 PM IST",
  /** ISO 8601 timestamp with IST (+05:30) offset for the live countdown */
  targetIso: "2027-01-04T18:00:00+05:30",
  venueShort: "Aditya Lawns, Jalgaon",
  families: [
    {
      side: "Groom",
      label: "Groom's Family",
      parents: "Smt. & Shri [Groom's Parents Name]",
      hometown: "Jalgaon, Maharashtra",
    },
    {
      side: "Bride",
      label: "Bride's Family",
      parents: "Smt. & Shri [Bride's Parents Name]",
      hometown: "Pune, Maharashtra",
    },
  ] satisfies FamilySide[],
  events: [
    {
      id: "haldi-sangeet",
      title: "Haldi & Sangeet",
      subtitle: "An afternoon of turmeric, music & dance",
      date: "Saturday, 13 February 2027",
      time: "4:00 PM onwards",
      venue: "Rose Garden Lawns — Courtyard",
      address: "Koregaon Park Annexe, Pune, Maharashtra",
      mapsUrl: "https://maps.google.com/?q=Rose+Garden+Lawns+Pune",
    },
    {
      id: "wedding-muhurat",
      title: "Wedding Muhurat",
      subtitle: "Mangalashtak, Saptapadi & Dinner Reception",
      date: "Sunday, 14 February 2027",
      time: "Muhurat at 6:00 PM IST",
      venue: "Rose Garden Lawns — Main Pavilion",
      address: "Koregaon Park Annexe, Pune, Maharashtra",
      mapsUrl: "https://maps.google.com/?q=Rose+Garden+Lawns+Pune",
    },
  ] satisfies WeddingEvent[],
  dressCode: {
    heading: "Dress Code",
    summary: "Traditional Indian & festive attire.",
    items: [
      {
        occasion: "Haldi & Sangeet",
        attire: "Breezy ethnic wear in marigold, mustard, or blush",
        palette: ["#f2b13d", "#e8832d", "#b4607a"],
      },
      {
        occasion: "Wedding Muhurat",
        attire: "Silk sarees, kurtas, or festive traditional attire",
        palette: ["#5c1a33", "#e8a33d", "#fbe6d0"],
      },
    ] satisfies DressCodeItem[],
  },
  closing: {
    title: "Two Hearts, One Journey",
    note: "Your presence and blessings mean the world to us.",
  },
  meta: {
    title: "Kshitu & Janhvi — Wedding Invitation",
    description:
      "With the blessings of our families, you are warmly invited to celebrate the wedding of Kshitu & Janhvi on 14 February 2027 in Pune.",
  },
} as const;
