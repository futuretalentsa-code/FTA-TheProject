/**
 * Prototype content + art direction.
 *
 * Every `photo` value is a verified Unsplash photo ID standing in for a client
 * asset. Swapping one for a real academy photo is a one-line change here — no
 * component needs to be touched.
 */

export type Photo = {
  id: string;
  /** Alt text is part of the voice, not an accessibility afterthought. */
  alt: string;
};

export const photos = {
  hero: {
    id: "1431324155629-1a6deb1dec8d",
    alt: "Floodlit training pitch after dark, players scattered across the far half",
  },
  bootlace: {
    id: "1526494661200-9d7cfd4b2404",
    alt: "A coach kneeling on the touchline to retie a young player's boot",
  },
  huddleWhite: {
    id: "1636718419846-b1953bf34e71",
    alt: "Children in white training kit gathered close around their coach",
  },
  huddleRed: {
    id: "1526232761682-d26e03ac148e",
    alt: "A coach crouched mid-briefing inside a ring of players in red and white",
  },
  littleOnes: {
    id: "1680024436315-fb06267264b2",
    alt: "The youngest group chasing a loose ball across a sunlit training area",
  },
  matchPlay: {
    id: "1601176682258-172d20729a0c",
    alt: "A small-sided match in orange bibs running toward goal",
  },
  strike: {
    id: "1641280173256-0ac1b2f4cd78",
    alt: "An older player striking through the ball, planted foot braced",
  },
  keeperDive: {
    id: "1518905332052-b6cfda20ee45",
    alt: "A goalkeeper fully extended, gloves reaching across the frame",
  },
  keeperGolden: {
    id: "1544333323-ec9ed3218dd1",
    alt: "A young keeper in the goalmouth, backlit by low golden-hour sun",
  },
  keeperBlur: {
    id: "1517927033932-b3d18e61fb3a",
    alt: "Long-exposure blur of a shot arriving at the goal line",
  },
  venue: {
    id: "1493038950213-29266628eb06",
    alt: "Floodlight towers coming on over an empty pitch at dusk",
  },
  touchline: {
    id: "1529932398402-e0b30f66a559",
    alt: "A coach walking the touchline in conversation with a player",
  },
  cityPitch: {
    id: "1607417308151-cd5c149775b0",
    alt: "An evening session on a city pitch with the skyline behind",
  },
  closeControl: {
    id: "1605550498663-f270981a3cf8",
    alt: "Close control drill, ball tight to the laces mid-stride",
  },
  gloves: {
    id: "1632072820781-79f3a064f640",
    alt: "A pair of keeper gloves left on the corner marking",
  },
  squad: {
    id: "1652318696037-8d34c4d2f378",
    alt: "A squad in black kit lined up shoulder to shoulder before kickoff",
  },
  goalmouth: {
    id: "1644432501788-c3e823f12211",
    alt: "A young player standing alone in front of an empty net",
  },
} as const satisfies Record<string, Photo>;

/**
 * The pathway is a genuine ordered sequence — 4 to 18, each stage feeding the
 * next — which is what earns it numbering. No other section is numbered.
 */
export const pathway = [
  {
    step: "01",
    age: "4–6",
    name: "Little Talents",
    summary:
      "First touches, balance and the plain joy of chasing a ball. Sessions are short, loud and built around play rather than drills.",
    detail: ["45 min sessions", "1 coach per 6 players", "Saturdays"],
    photo: photos.littleOnes,
  },
  {
    step: "02",
    age: "7–9",
    name: "Foundation",
    summary:
      "Technique starts to hold under pressure. Players learn to receive on the half-turn, pass with intent, and read what is in front of them.",
    detail: ["60 min sessions", "Twice weekly", "Intro fixtures"],
    photo: photos.huddleRed,
  },
  {
    step: "03",
    age: "10–13",
    name: "Development",
    summary:
      "Tactical shape, positional responsibility and real competitive minutes across the DOFA and YFL calendars.",
    detail: ["90 min sessions", "Three times weekly", "League football"],
    photo: photos.matchPlay,
  },
  {
    step: "04",
    age: "14–18",
    name: "Elite Pathway",
    summary:
      "High-performance training for players chasing the next level — conditioning, video review, and exposure to scouting networks.",
    detail: ["Full programme", "Four times weekly", "Scouted fixtures"],
    photo: photos.strike,
  },
] as const;

export type StaffMember = {
  name: string;
  role: string;
  imageUrl: string;
  bio?: string;
};

const staffPlaceholder = "/images/staff-placeholder.svg";

export const staffData = {
  leadership: [
    {
      name: "[Founder Name]",
      role: "Founder & CEO",
      imageUrl: staffPlaceholder,
      bio: "Guides the academy's vision, culture, and long-term mission to create meaningful football pathways for young players in Dubai.",
    },
  ],
  technical: [
    {
      name: "[Head Coach Name]",
      role: "Head Coach",
      imageUrl: staffPlaceholder,
    },
    {
      name: "[Coach Name]",
      role: "Senior Coach",
      imageUrl: staffPlaceholder,
      bio: "Builds technically confident players through purposeful sessions focused on decision-making, movement, and game understanding.",
    },
    {
      name: "[Coach Name]",
      role: "Foundation Coach",
      imageUrl: staffPlaceholder,
      bio: "Creates an energetic learning environment that develops strong fundamentals, confidence, and a lasting love for the game.",
    },
    {
      name: "[Coach Name]",
      role: "Goalkeeping Coach",
      imageUrl: staffPlaceholder,
    },
  ],
  specialists: [
    {
      name: "[Specialist Name]",
      role: "Baby Group Specialist",
      imageUrl: staffPlaceholder,
      bio: "Introduces our youngest players to movement and the ball through welcoming, age-appropriate sessions built around play.",
    },
    {
      name: "[Staff Name]",
      role: "Media Manager",
      imageUrl: staffPlaceholder,
      bio: "Captures academy life and shares the stories, milestones, and matchday moments that connect our football community.",
    },
    {
      name: "[Staff Name]",
      role: "Admin Assistant",
      imageUrl: staffPlaceholder,
      bio: "Supports players and families with registrations, schedules, communication, and the details that keep the academy moving.",
    },
    {
      name: "[Staff Name]",
      role: "Operations Coordinator",
      imageUrl: staffPlaceholder,
      bio: "Coordinates training logistics, matchday requirements, and academy operations across every program and age group.",
    },
  ],
} satisfies Record<"leadership" | "technical" | "specialists", StaffMember[]>;

/**
 * Facility panels for the stacked scroll section. Deliberately described by
 * what the client actually has photographed — swap the ids for real assets and
 * add panels here; the component reads the array length, nothing is hardcoded.
 */
export const facilities = [
  {
    index: "01",
    name: "The Pitch",
    caption: "Full-size grass, marked and maintained to league standard all season.",
    photo: photos.venue,
  },
  {
    index: "02",
    name: "Floodlights",
    caption: "Evening sessions run to the same standard as daylight training.",
    photo: photos.cityPitch,
  },
  {
    index: "03",
    name: "The Touchline",
    caption: "Coaching happens beside the play, close enough to correct in the moment.",
    photo: photos.touchline,
  },
  {
    index: "04",
    name: "Matchday",
    caption: "Squads line up on the same pitch they train on every week.",
    photo: photos.squad,
  },
] as const;

export const galleryItems = [
  { photo: photos.keeperGolden, caption: "Portraits", span: "wide" },
  { photo: photos.keeperBlur, caption: "DOFA League", span: "tall" },
  { photo: photos.closeControl, caption: "Camp 24/25", span: "normal" },
  { photo: photos.gloves, caption: "Bare Foot", span: "normal" },
  { photo: photos.squad, caption: "YFL League", span: "wide" },
  { photo: photos.goalmouth, caption: "Beach Sessions", span: "normal" },
] as const;

export const commitments = [
  {
    title: "Certified coaching",
    body: "Every session is led by qualified staff working to a written curriculum, not improvised on the day.",
  },
  {
    title: "One clear pathway",
    body: "A player who joins at five knows exactly what the next twelve years look like.",
  },
  {
    title: "Real competition",
    body: "Regular DOFA and YFL fixtures across Dubai — not just training against teammates.",
  },
  {
    title: "A club, not a class",
    body: "Families stay for years. Parents know the coaches by name and the players grow up together.",
  },
] as const;

export const tickerItems = [
  "DOFA League",
  "YFL League",
  "Camp 24/25",
  "Beach Sessions",
  "Bare Foot Challenge",
  "Street Foot Challenge",
  "Talents in Action",
] as const;

export const testimonials = [
  {
    quote: "[Placeholder — a real parent testimonial belongs here.]",
    name: "Academy parent",
    meta: "Foundation, 2 seasons",
  },
  {
    quote: "[Placeholder — a real parent testimonial belongs here.]",
    name: "Academy parent",
    meta: "Elite Pathway, 4 seasons",
  },
] as const;

// Homepage anchors are absolute (/#…) so the nav works from every page.
export const navLinks = [
  ["Academy", "/#academy"],
  ["About Us", "/about"],
  ["Pathway", "/#pathway"],
  ["Staff", "/staff"],
  ["Schedule", "/schedule"],
  ["Venue", "/#venue"],
  ["Partners", "/partners"],
  ["Contact Us", "/contact"],
] as const;

/**
 * Real academy sponsors. `mark` is a text stand-in for the logo — swap each for
 * the client's real logo asset (an <Img> or <Image>) when they arrive.
 */
export const sponsors = [
  { name: "First Access Properties", mark: "FA", detail: "Properties" },
  { name: "YAY Food", mark: "YAY", detail: "Food" },
  { name: "YAY Portal", mark: "YAY", detail: "Portal" },
  { name: "YAY Drive", mark: "YAY", detail: "Drive" },
  { name: "Adidas", mark: "adidas", detail: "" },
] as const;

export const ambassadors = [
  {
    name: "Madjid Bougherra",
    initials: "MB",
    role: "Ambassador",
    bio: "One of the ambassadors of Future Talents Academy is the current football manager of Algeria A' National Team and a former professional football player of the same team with 70 international caps and, and he served as team's captain for the 2014 FIFA World Cup.",
  },
  {
    name: "Islam Slimani",
    initials: "IS",
    role: "Ambassador",
    bio: "Islam Slimani, the ambassador for Future Talent Academy, is an active professional footballer currently playing for Coritiba in Brazil. With a storied career, he has been Algeria's all-time leading scorer, and his experience in top leagues such as the Premier League and Ligue 1 brings invaluable insights and inspiration to our young talents.",
  },
] as const;

export const contact = {
  phonePrimary: "+971 55 141 6261",
  phoneSecondary: "+971 52 722 1443",
  site: "www.futuretalents.ae",
  instagram: "futuretalents.academy",
  location: "Damac Hills, Dubai, United Arab Emirates",
} as const;
