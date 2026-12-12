export type ScriptFontKey =
  | "cormorant-italic"
  | "great-vibes"
  | "alex-brush"
  | "pinyon";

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
  fonts: {
    /** Switchable font for couple names: "pinyon" | "great-vibes" | "alex-brush" | "cormorant-italic" */
    coupleNames: "pinyon" as ScriptFontKey,
    /** Switchable font for section & event headings: "cormorant-italic" | "great-vibes" | "alex-brush" | "pinyon" */
    sectionHeadings: "cormorant-italic" as ScriptFontKey,
  },
  couple: {
    first: "Kshitij",
    second: "Janhavi",
    amp: "&",
  },
  blessing: "॥ श्री गणेशाय नमः ॥",
  blessingSub: "With the blessings of our elders",
  inviteLine: "Together with our families, we joyfully invite you to celebrate the wedding of",
  dateDisplay: "Monday, 4 January 2027",
  timeDisplay: "12:35 PM IST",
  /** ISO 8601 timestamp with IST (+05:30) offset for the live countdown */
  targetIso: "2027-01-04T12:35:00+05:30",
  venueShort: "Aditya Lawns, Bhadgaon",
  families: [
    {
      side: "Groom",
      label: "Groom's Family",
      parents: "Smt. Surekha & Shri Sudarshan",
      hometown: "and Behre Parivar",
    },
    {
      side: "Bride",
      label: "Bride's Family",
      parents: "Smt. Bhagyashree & Shri Satish",
      hometown: "and Jadhav Parivar",
    },
  ] satisfies FamilySide[],
  events: [
    {
      id: "sangeet",
      title: "Sangeet",
      subtitle: "An evening of music, dance & celebration",
      date: "Saturday, 2 January 2027",
      time: "Evening onwards",
      venue: "Aditya Lawns",
      address: "Bhadgaon, Maharashtra",
      mapsUrl: "https://maps.google.com/?q=Aditya+Lawns+Bhadgaon",
    },
    {
      id: "haldi",
      title: "Haldi",
      subtitle: "An auspicious morning of turmeric & joy",
      date: "Sunday, 3 January 2027",
      time: "Morning onwards",
      venue: "Aditya Lawns",
      address: "Bhadgaon, Maharashtra",
      mapsUrl: "https://maps.google.com/?q=Aditya+Lawns+Bhadgaon",
    },
    {
      id: "wedding-muhurat",
      title: "Wedding Muhurat",
      subtitle: "Mangalashtak, Saptapadi & Blessings",
      date: "Monday, 4 January 2027",
      time: "Muhurat at 12:35 PM IST",
      venue: "Aditya Lawns",
      address: "Bhadgaon, Maharashtra",
      mapsUrl: "https://maps.google.com/?q=Aditya+Lawns+Bhadgaon",
    },
  ] satisfies WeddingEvent[],
  dressCode: {
    heading: "Dress Code",
    summary: "Festive attire for every celebration.",
    items: [
      {
        occasion: "Sangeet",
        attire: "Western / Indo-Western",
        palette: ["#3e0f22", "#b4607a", "#e8a33d"],
      },
      {
        occasion: "Haldi",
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
    title: "Kshitij & Janhavi — Wedding Invitation",
    description:
      "With the blessings of our families, you are warmly invited to celebrate the wedding of Kshitij & Janhavi on 4 January 2027 at Aditya Lawns, Bhadgaon.",
  },
} as const;
