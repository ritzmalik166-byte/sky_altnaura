/**
 * Static content for the home page sections.
 * Square-bracket values are placeholders from the design that are still
 * waiting for approved copy.
 */

const IMG = "/images/home";

export const MARQUEE_ITEMS = [
  "A higher sense of home",
  "Thoughtfully Built",
  "The thought behind better living",
];

export const DESIGN_DETAILS = [
  {
    id: "01",
    question: "How does your day begin?",
    decision: "[Verified design detail]",
    benefit: "[Verified benefit]",
    // Where the numbered hotspot sits on the bedroom photo (percent)
    hotspot: { x: 67, y: 23.6 },
    // transform-origin for the zoomed round crop of the bedroom photo
    focus: "78% 0%",
  },
  {
    id: "02",
    question: "Where does the family gather?",
    decision: "[Verified design detail]",
    benefit: "[Verified benefit]",
    hotspot: { x: 42.7, y: 72.2 },
    focus: "38% 70%",
  },
  {
    id: "03",
    question: "Where do you go to unwind?",
    decision: "[Verified design detail]",
    benefit: "[Verified benefit]",
    hotspot: { x: 87, y: 59.7 },
    focus: "84% 69%",
  },
] as const;

export const DAY_MOMENTS = [
  {
    id: "01",
    time: "6:30",
    label: "6:30 AM · Morning",
    caption: "The day begins slowly, with time to wake up properly.",
    image: `${IMG}/day-morning-kitchen.jpg`,
    alt: "Bright modern kitchen with fresh fruit on a marble counter in the morning",
  },
  {
    id: "02",
    time: "2:00",
    label: "2:00 PM · Afternoon",
    caption: "Afternoon light settles into quieter rooms.",
    image: `${IMG}/day-afternoon-room.jpg`,
    alt: "Calm living room with framed art and soft afternoon light",
  },
  {
    id: "03",
    time: "7:30",
    label: "7:30 PM · Evening",
    caption: "Evenings belong to the people who matter.",
    image: `${IMG}/day-evening-gathering.jpg`,
    alt: "Friends embracing as they watch the sunset together",
  },
  {
    id: "04",
    time: "10:00",
    label: "10:00 PM · Night",
    caption: "The house exhales and the day closes gently.",
    image: `${IMG}/day-night-lounge.jpg`,
    alt: "Quiet lounge with a white sofa, blue cushions and abstract art",
  },
] as const;

export const CONFIGURATIONS = [
  {
    id: "config-1",
    name: "[Configuration 1]",
    carpetArea: "[Carpet area] sq ft",
    layout: "[e.g. 3 BHK + study]",
    outdoorSpace: "[Balcony or deck area]",
    price: "[On request]",
    note: "[One verified line on what makes this layout work for daily life.]",
  },
  {
    id: "config-2",
    name: "[Configuration 2]",
    carpetArea: "[Carpet area] sq ft",
    layout: "[e.g. 4 BHK]",
    outdoorSpace: "[Balcony or deck area]",
    price: "[On request]",
    note: "[One verified line on what makes this layout work for daily life.]",
  },
  {
    id: "config-3",
    name: "[Configuration 3]",
    carpetArea: "[Carpet area] sq ft",
    layout: "[e.g. Penthouse]",
    outdoorSpace: "[Terrace area]",
    price: "[On request]",
    note: "[One verified line on what makes this layout work for daily life.]",
  },
] as const;

export const AMENITIES = [
  { id: "01", name: "[Verified amenity 1]", time: "Morning", usage: "[One line on how it is used]" },
  { id: "02", name: "[Verified amenity 2]", time: "Daytime", usage: "[One line on how it is used]" },
  { id: "03", name: "[Verified amenity 3]", time: "Evening", usage: "[One line on how it is used]" },
  { id: "04", name: "[Verified amenity 4]", time: "Weekend", usage: "[One line on how it is used]" },
  { id: "05", name: "[Verified amenity 5]", time: "Everyday", usage: "[One line on how it is used]" },
] as const;

export const TRAVEL_TIMES = [
  { place: "Work hubs", time: "[Travel time]" },
  { place: "Schools", time: "[Travel time]" },
  { place: "Hospitals", time: "[Travel time]" },
  { place: "Metro and expressway", time: "[Travel time]" },
] as const;

export const FILM_CHAPTERS = [
  {
    time: "00:00",
    title: "The question",
    image: `${IMG}/hero-living-room.jpg`,
    alt: "Open-plan living room with timber wall and kitchen beyond",
  },
  {
    time: "00:18",
    title: "Light",
    image: `${IMG}/film-light-living.jpg`,
    alt: "Living room with woven pendant lights and indoor plants",
  },
  {
    time: "00:34",
    title: "Gathering",
    image: `${IMG}/day-evening-gathering.jpg`,
    alt: "Friends standing together at sunset",
  },
  {
    time: "00:52",
    title: "Rest",
    image: `${IMG}/day-night-lounge.jpg`,
    alt: "Quiet lounge with sofa and abstract art",
  },
  {
    time: "01:08",
    title: "Thoughtfully Built",
    image: `${IMG}/film-house-exterior.jpg`,
    alt: "Modern home exterior with timber cladding",
  },
] as const;

export const PILLARS = [
  {
    numeral: "I",
    title: "Market-Focused Intelligence",
    text: "We study every market before entering it, building for what's missing.",
  },
  {
    numeral: "II",
    title: "Experience-Driven Design",
    text: "Not just for how it looks, but for how people live, work and connect.",
  },
  {
    numeral: "III",
    title: "Sustainability & Responsibility",
    text: "We build responsibly for the people inside and the environment around them.",
  },
  {
    numeral: "IV",
    title: "Community & Service",
    text: "Our commitment to the people here doesn't end at handover. It begins there.",
  },
] as const;

export const FAQS = [
  {
    question: "What configurations are available at SKYA ALTURA?",
    answer:
      "[Approved answer from Client Servicing. Two or three sentences that answer the question directly.]",
  },
  {
    question: "What is the RERA registration number?",
    answer:
      "[Approved answer from Client Servicing. Two or three sentences that answer the question directly.]",
  },
  {
    question: "When is possession expected?",
    answer:
      "[Approved answer from Client Servicing. Two or three sentences that answer the question directly.]",
  },
  {
    question: "How is pricing shared?",
    answer:
      "[Approved answer from Client Servicing. Two or three sentences that answer the question directly.]",
  },
  {
    question: "How do I arrange a conversation with the team?",
    answer:
      "[Approved answer from Client Servicing. Two or three sentences that answer the question directly.]",
  },
] as const;

export const CALL_TIMES = ["Any time", "Morning", "Afternoon", "Evening"] as const;

export const CONTACT = {
  phone: "tel:+910000000000",
  whatsapp: "https://wa.me/910000000000",
} as const;
