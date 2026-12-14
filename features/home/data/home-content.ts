/**
 * Copy and image references for the SKYA ALTURA home page
 * (Figma: "SKYA ALTURA Homepage V3 / Desktop 1440").
 * Bracketed values are placeholders waiting on approved client content.
 */

const IMG = "/images/home";

export const HERO = {
  eyebrow: "A premium residential project by SKYA",
  lead: "A higher",
  accent: "sense of home.",
  image: {
    src: `${IMG}/hero-living-room.jpg`,
    alt: "Open-plan living room with a timber feature wall, grey sofa and kitchen beyond",
    title: "SKYA ALTURA living room",
  },
  rera: "RERA No. [Pending approval]",
};

export const MARQUEE_ITEMS = ["A higher sense of home", "Thoughtfully Built", "The thought behind better living"];

export const THOUGHT = {
  label: "01 · The thought",
  lead: "The thought behind",
  accent: "better living.",
  quote: "“Before a place becomes a home, it begins with a question. How do we want to live?”",
  body: "At SKYA, every plan starts with that question and with the people who will answer it each day. ALTURA is what that thinking looks like once it becomes a home.",
  mainImage: {
    src: `${IMG}/thought-gallery-living.jpg`,
    alt: "Sunlit living room with a gallery wall, leather sofa and indoor plants",
    title: "Conceptual living room",
  },
  detailImage: {
    src: `${IMG}/thought-reading-corner.jpg`,
    alt: "Reading corner with an orange armchair, sideboard and plants",
    title: "Conceptual reading corner",
  },
  captionLabel: "Material study",
  caption: "Light, timber and quiet corners.",
};

export const DESIGN_THINKING = {
  label: "02 · Design thinking",
  lead: "The thought behind",
  accent: "the detail.",
  intro:
    "Every decision at ALTURA starts with an everyday question and ends with a benefit you can verify. Look closer at each one.",
  image: {
    src: `${IMG}/detail-master-bedroom.jpg`,
    alt: "Master bedroom with an upholstered bed, brass chandelier and floor-to-ceiling windows",
    title: "Conceptual master bedroom",
  },
  details: [
    {
      number: "01",
      question: "How does your day begin?",
      decision: "[Verified design detail]",
      benefit: "[Verified benefit]",
      loupe: `${IMG}/detail-loupe-1.png`,
      loupeAlt: "Close-up of the brass chandelier",
      /** Hotspot position on the photo (percent of its width / height). */
      hotspot: { x: 64.571, y: 21.111 },
    },
    {
      number: "02",
      question: "Where does the family gather?",
      decision: "[Verified design detail]",
      benefit: "[Verified benefit]",
      loupe: `${IMG}/detail-loupe-2.png`,
      loupeAlt: "Close-up of the channel-tufted bed frame",
      hotspot: { x: 40.286, y: 69.722 },
    },
    {
      number: "03",
      question: "Where do you go to unwind?",
      decision: "[Verified design detail]",
      benefit: "[Verified benefit]",
      loupe: `${IMG}/detail-loupe-3.png`,
      loupeAlt: "Close-up of the window, curtains and stools",
      hotspot: { x: 84.571, y: 57.222 },
    },
  ],
};

export const EVERYDAY = {
  label: "03 · A day at ALTURA",
  lead: "Everyday life",
  accent: "at ALTURA.",
  intro: "Hover or tap a moment to open it. One home, seen across a single day.",
  moments: [
    {
      number: "01",
      time: "6:30 am",
      name: "Morning",
      caption: "The day begins slowly, with time to wake up properly.",
      image: { src: `${IMG}/day-morning-kitchen.jpg`, alt: "Bright kitchen with fresh fruit on the counter" },
    },
    {
      number: "02",
      time: "2:00 pm",
      name: "Afternoon",
      caption: "[Approved afternoon caption.]",
      image: { src: `${IMG}/day-afternoon-room.jpg`, alt: "Calm living room in soft afternoon light" },
    },
    {
      number: "03",
      time: "7:30 pm",
      name: "Evening",
      caption: "[Approved evening caption.]",
      image: { src: `${IMG}/day-evening-gathering.jpg`, alt: "Friends watching the sunset together" },
    },
    {
      number: "04",
      time: "10:00 pm",
      name: "Night",
      caption: "[Approved night caption.]",
      image: { src: `${IMG}/day-night-lounge.jpg`, alt: "Lounge with a sofa and large painting at night" },
    },
  ],
};

export const RESIDENCES = {
  label: "04 · Residences",
  lead: "Homes planned around",
  accent: "how you live.",
  configurations: [
    {
      id: "config-1",
      name: "[Configuration 1]",
      specs: [
        { label: "Carpet area", value: "[Carpet area] sq ft" },
        { label: "Layout", value: "[e.g. 3 BHK + study]" },
        { label: "Outdoor space", value: "[Balcony or deck area]" },
        { label: "Price", value: "[On request]" },
      ],
      note: "[One verified line on what makes this layout work for daily life.]",
    },
    {
      id: "config-2",
      name: "[Configuration 2]",
      specs: [
        { label: "Carpet area", value: "[Carpet area] sq ft" },
        { label: "Layout", value: "[e.g. 3 BHK + study]" },
        { label: "Outdoor space", value: "[Balcony or deck area]" },
        { label: "Price", value: "[On request]" },
      ],
      note: "[One verified line on what makes this layout work for daily life.]",
    },
    {
      id: "config-3",
      name: "[Configuration 3]",
      specs: [
        { label: "Carpet area", value: "[Carpet area] sq ft" },
        { label: "Layout", value: "[e.g. 3 BHK + study]" },
        { label: "Outdoor space", value: "[Balcony or deck area]" },
        { label: "Price", value: "[On request]" },
      ],
      note: "[One verified line on what makes this layout work for daily life.]",
    },
  ],
};

export const AMENITIES = {
  label: "05 · Amenities",
  lead: "Grouped by how",
  accent: "your day uses them.",
  /** `image` is the photo on the tablet / mobile card. Placeholder photos until each amenity has its own. */
  items: [
    {
      number: "01",
      name: "[Verified amenity 1]",
      use: "[One line on how it is used]",
      moment: "Morning",
      image: { src: `${IMG}/amenity-pool.jpg`, alt: "Resort-style swimming pool lit at dusk" },
    },
    {
      number: "02",
      name: "[Verified amenity 2]",
      use: "[One line on how it is used]",
      moment: "Daytime",
      image: { src: `${IMG}/amenity-gym.jpg`, alt: "Fitness studio with weights and machines" },
    },
    {
      number: "03",
      name: "[Verified amenity 3]",
      use: "[One line on how it is used]",
      moment: "Evening",
      image: { src: `${IMG}/amenity-pool.jpg`, alt: "Resort-style swimming pool lit at dusk" },
    },
    {
      number: "04",
      name: "[Verified amenity 4]",
      use: "[One line on how it is used]",
      moment: "Weekend",
      image: { src: `${IMG}/amenity-gym.jpg`, alt: "Fitness studio with weights and machines" },
    },
    {
      number: "05",
      name: "[Verified amenity 5]",
      use: "[One line on how it is used]",
      moment: "Everyday",
      image: { src: `${IMG}/amenity-pool.jpg`, alt: "Resort-style swimming pool lit at dusk" },
    },
  ],
  /** Preview photos, cycled through as amenities are hovered. */
  images: [
    { src: `${IMG}/amenity-pool.jpg`, alt: "Resort-style swimming pool lit at dusk" },
    { src: `${IMG}/amenity-gym.jpg`, alt: "Fitness studio with weights and machines" },
  ],
  detailImage: { src: `${IMG}/amenity-spa-circle.png`, alt: "Spa treatment detail" },
};

export const LOCATION = {
  label: "06 · Location",
  lead: "Close to what",
  accent: "your week needs.",
  intro: "[Approved location line]. Travel times are verified before they appear here.",
  travel: [
    { place: "Work hubs", time: "[Travel time]" },
    { place: "Schools", time: "[Travel time]" },
    { place: "Hospitals", time: "[Travel time]" },
    { place: "Metro and expressway", time: "[Travel time]" },
  ],
  address: "SKYA ALTURA · [Approved address]",
  directionsHref: "#",
};

export const FILM = {
  label: "07 · The film",
  lead: "Before a place",
  accent: "becomes a home.",
  meta: "75 seconds  ·  Captions available",
  duration: "01:15",
  /** Film file for the popup player (e.g. "/videos/skya-film.mp4"). Empty until the approved film is supplied. */
  videoSrc: "",
  poster: {
    src: `${IMG}/film-poster-terrace.jpg`,
    alt: "Terrace with outdoor seating, glass balustrade and pool",
    title: "SKYA corporate film poster frame",
  },
  chapters: [
    { time: "00:00", title: "The question", image: `${IMG}/film-chapter-1.jpg` },
    { time: "00:18", title: "Light", image: `${IMG}/film-chapter-2.jpg` },
    { time: "00:34", title: "Gathering", image: `${IMG}/film-chapter-3.jpg` },
    { time: "00:52", title: "Rest", image: `${IMG}/film-chapter-4.jpg` },
    { time: "01:08", title: "Thoughtfully Built", image: `${IMG}/film-chapter-5.jpg` },
  ],
};

export const ABOUT = {
  label: "08 · About SKYA",
  lead: "Thoughtfully",
  accent: "Built.",
  founderNote:
    "“[Founder note, pending approval. Two or three sentences on why SKYA builds the way it does.]”",
  founderName: "[Founder name]",
  founderTitle: "[Title], SKYA",
  beliefs: [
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
  ],
  footnote: "Team profiles and photography from skya.co.in can be reused here once approved.",
};

export const FAQ = {
  label: "09 · Clear answers",
  lead: "Questions worth asking before",
  accent: "choosing your next home.",
  items: [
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
  ],
};

export const ENQUIRE = {
  label: "10 · Enquire",
  lead: "Let’s talk about",
  accent: "your next home.",
  intro: "Share a few details and someone from the SKYA team will call you at a time that suits you.",
  image: {
    src: `${IMG}/enquire-living-room.jpg`,
    alt: "Living room with a cream sofa, wall clock and woven wall decor seen through a window",
    title: "Conceptual living room",
  },
  quote: ["“A home is the one place", "where every detail is felt.”"],
  callTimes: ["Any time", "Morning (9 am – 12 pm)", "Afternoon (12 – 4 pm)", "Evening (4 – 8 pm)"],
  consent:
    "I agree to be contacted by SKYA about SKYA ALTURA by call, SMS or WhatsApp. [Consent wording to be reviewed under the DPDP Act.]",
  /** Replace with the approved numbers. */
  callHref: "#",
  whatsappHref: "#",
};
