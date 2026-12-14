import { WEDDING, type DressCodeItem, type FamilySide, type WeddingEvent } from "./wedding";

export type InviteLang = "en" | "mr";

export interface InviteContent {
  lang: InviteLang;
  couple: {
    first: string;
    second: string;
    amp: string;
    monogram: string;
  };
  blessing: string;
  entry: {
    skip: string;
    dearEyebrow: string;
    cordiallyEyebrow: string;
    youAreInvited: string;
    toCelebrate: string;
    tapPrompt: string;
    volumeToast: string;
  };
  audio: {
    on: string;
    off: string;
  };
  hero: {
    dearPrefix: string;
    inviteLine: string;
    dateDisplay: string;
    venueShort: string;
    scrollHint: string;
  };
  countdown: {
    eyebrow: string;
    heading: string;
    started: string;
    labels: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
  };
  spotlight: {
    eyebrow: string;
    caption: string;
  };
  families: {
    eyebrow: string;
    heading: string;
    items: FamilySide[];
  };
  celebrations: {
    eyebrow: string;
    heading: string;
    mapButton: string;
    items: WeddingEvent[];
  };
  dressCode: {
    eyebrow: string;
    heading: string;
    summary: string;
    items: DressCodeItem[];
  };
  closing: {
    title: string;
    note: string;
    credit: string;
  };
  targetIso: string;
}

const EN_CONTENT: InviteContent = {
  lang: "en",
  couple: {
    first: WEDDING.couple.first,
    second: WEDDING.couple.second,
    amp: WEDDING.couple.amp,
    monogram: `${WEDDING.couple.first[0]} & ${WEDDING.couple.second[0]}`,
  },
  blessing: WEDDING.blessing,
  entry: {
    skip: "Skip",
    dearEyebrow: "Dear",
    cordiallyEyebrow: "Cordially Inviting You",
    youAreInvited: "You Are Invited",
    toCelebrate: "to celebrate the wedding of",
    tapPrompt: "Tap anywhere to open",
    volumeToast: "Turn up your volume for the full vibe",
  },
  audio: {
    on: "Sound On",
    off: "Muted",
  },
  hero: {
    dearPrefix: "Dear",
    inviteLine: WEDDING.inviteLine,
    dateDisplay: WEDDING.dateDisplay,
    venueShort: WEDDING.venueShort,
    scrollHint: "Scroll for details",
  },
  countdown: {
    eyebrow: "Counting down to the Muhurat",
    heading: "Until the Antarpat Drops",
    started: "The celebrations have begun!",
    labels: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },
  },
  spotlight: {
    eyebrow: "Together in Every Light",
    caption:
      "Two hearts, one promise — counting the moments until we celebrate with you.",
  },
  families: {
    eyebrow: WEDDING.blessingSub,
    heading: "With Love From Our Families",
    items: WEDDING.families,
  },
  celebrations: {
    eyebrow: "Schedule of Events",
    heading: "The Celebrations",
    mapButton: "View on Google Maps",
    items: WEDDING.events,
  },
  dressCode: {
    eyebrow: "What to Wear",
    heading: WEDDING.dressCode.heading,
    summary: WEDDING.dressCode.summary,
    items: WEDDING.dressCode.items,
  },
  closing: {
    title: WEDDING.closing.title,
    note: WEDDING.closing.note,
    credit: "Crafted with 🤍 by Sushant, Kshitij's brother",
  },
  targetIso: WEDDING.targetIso,
};

const MR_CONTENT: InviteContent = {
  lang: "mr",
  couple: {
    first: "क्षितिज",
    second: "जान्हवी",
    amp: "आणि",
    monogram: "क्षि व जा",
  },
  blessing: WEDDING.blessing,
  entry: {
    skip: "वगळा",
    dearEyebrow: "सस्नेह निमंत्रण",
    cordiallyEyebrow: "सस्नेह निमंत्रण",
    youAreInvited: "आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे",
    toCelebrate: "आमच्या कुटुंबातील शुभविवाह सोहळ्यासाठी",
    tapPrompt: "निमंत्रण पाहण्यासाठी कोठेही स्पर्श करा",
    volumeToast: "संगीताचा आनंद घेण्यासाठी आवाज वाढवा",
  },
  audio: {
    on: "संगीत चालू",
    off: "मूक",
  },
  hero: {
    dearPrefix: "प्रिय",
    inviteLine:
      "आमच्या कुटुंबियांच्या स्नेहपूर्ण आशीर्वादाने आपणांस सस्नेह निमंत्रित करीत आहोत",
    dateDisplay: "सोमवार, ४ जानेवारी २०२७",
    venueShort: "आदित्य लॉन्स, भडगाव",
    scrollHint: "तपशीलासाठी खाली पहा",
  },
  countdown: {
    eyebrow: "शुभमुहूर्ताची प्रतीक्षा",
    heading: "अंतरपाट सुटेपर्यंत",
    started: "शुभमंगल सोहळ्यास प्रारंभ झाला आहे!",
    labels: {
      days: "दिवस",
      hours: "तास",
      minutes: "मिनिटे",
      seconds: "सेकंद",
    },
  },
  spotlight: {
    eyebrow: "प्रत्येक प्रकाशात सोबत",
    caption:
      "दोन मने, एक वचन — आपल्या सर्वांसोबत हा आनंद सोहळा साजरा करण्याची आतुरता.",
  },
  families: {
    eyebrow: "वडिलधाऱ्यांच्या आशीर्वादाने",
    heading: "आमचे परिवार",
    items: [
      {
        side: "Groom",
        label: "वर पक्ष",
        parents: "सौ. सुरेखा व श्री. सुदर्शन",
        hometown: "आणि बेहरे परिवार",
      },
      {
        side: "Bride",
        label: "वधू पक्ष",
        parents: "सौ. भाग्यश्री व श्री. सतीश",
        hometown: "आणि जाधव परिवार",
      },
    ],
  },
  celebrations: {
    eyebrow: "कार्यक्रमाची रूपरेषा",
    heading: "मंगल सोहळे",
    mapButton: "नकाशावर पहा",
    items: [
      {
        id: "sangeet",
        title: "संगीत सोहळा",
        subtitle: "सूर, ताल आणि आनंदाची संध्याकाळ",
        date: "शनिवार, २ जानेवारी २०२७",
        time: "संध्याकाळी",
        venue: "दत्त मंदिर, भडगाव",
        address: "",
        mapsUrl: WEDDING.events[0].mapsUrl,
      },
      {
        id: "haldi",
        title: "हळदी समारंभ",
        subtitle: "हळदीच्या रंगात न्हाऊन निघणारी मंगल संध्याकाळ",
        date: "रविवार, ३ जानेवारी २०२७",
        time: "संध्याकाळी",
        venue: "आदित्य लॉन्स",
        address: "भडगाव, महाराष्ट्र",
        mapsUrl: WEDDING.events[1].mapsUrl,
      },
      {
        id: "wedding-muhurat",
        title: "शुभविवाह मुहूर्त",
        subtitle: "मंगलाष्टक, सप्तपदी आणि स्नेहभोजन",
        date: "सोमवार, ४ जानेवारी २०२७",
        time: "दुपारी १२:३५ वा. (शुभमुहूर्त)",
        venue: "आदित्य लॉन्स",
        address: "भडगाव, महाराष्ट्र",
        mapsUrl: WEDDING.events[2].mapsUrl,
      },
    ],
  },
  dressCode: {
    eyebrow: "पेहराव",
    heading: "समारंभाचा पेहराव",
    summary: "प्रत्येक सोहळ्यासाठी पारंपरिक व उत्सवी पेहराव.",
    items: [
      {
        occasion: "संगीत सोहळा",
        attire: "वेस्टर्न किंवा इंडो-वेस्टर्न पोशाख",
        palette: WEDDING.dressCode.items[0].palette,
      },
      {
        occasion: "हळदी समारंभ",
        attire: "पिवळ्या, झेंडू किंवा फिकट गुलाबी रंगाचा पारंपरिक पेहराव",
        palette: WEDDING.dressCode.items[1].palette,
      },
      {
        occasion: "शुभविवाह मुहूर्त",
        attire: "रेशमी साडी, कुर्ता किंवा पारंपरिक मंगल पेहराव",
        palette: WEDDING.dressCode.items[2].palette,
      },
    ],
  },
  closing: {
    title: "दोन मने, एक प्रवास",
    note: "आपली स्नेहपूर्ण उपस्थिती आणि आशीर्वाद आमच्यासाठी अत्यंत मोलाचे आहेत.",
    credit: "क्षितिजचा भाऊ सुशांतकडून सस्नेह निर्मित 🤍",
  },
  targetIso: WEDDING.targetIso,
};

export function getInviteContent(lang: InviteLang): InviteContent {
  return lang === "mr" ? MR_CONTENT : EN_CONTENT;
}
