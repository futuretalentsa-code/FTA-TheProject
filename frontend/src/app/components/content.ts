/* Prototype content and art direction. Every `photo` is a verified Unsplash id
   standing in for a client asset; swapping in a real photo is a one-line change
   here, with no component touched. */

import type { StaticImageData } from "next/image";
import aboutActionImage from "@/assets/images/about1.png";
import aboutDevelopingImage from "@/assets/images/about2.png";
import aboutHappyFeetImage from "@/assets/images/aboutHappyFeet.jpg";
import aboutProfileImage from "@/assets/images/aboutProfile.png";
import aboutTalentDevImage from "@/assets/images/aboutTalentdevSession.png";
import islamSlimaniImage from "@/assets/images/IslamSlimani.jpg";
import madjidBougherraImage from "@/assets/images/MadjidBougherra.jpg";
import portrait1Image from "@/assets/images/portrait1.jpeg";
import portrait2Image from "@/assets/images/portrait2.jpeg";

/* A photo is either a stand-in (Unsplash id) or a delivered client asset (a static
   import) - exactly one of the two, so `Img` can tell them apart without a flag. */
export type Photo =
  | {
      id: string;
      src?: never;
      alt: string;
    }
  | {
      id?: never;
      /** Imported, not a bare path, so next/image gets the intrinsic size. */
      src: StaticImageData;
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

  // Delivered client assets. Both carry an EXIF rotation flag (stored landscape,
  // shot portrait), which next/image's optimizer honours and a bare <img> does not.
  portrait1: {
    src: portrait1Image,
    alt: "Two academy players in white and gold FTA tracksuits, seated for a studio portrait",
  },
  portrait2: {
    src: portrait2Image,
    alt: "An academy player in the black FTA match shirt, boots in hand, in front of the kit rail",
  },

  // Delivered client assets for the About page, keyed by the slot they fill
  // rather than their subject, so a re-shoot swaps the file and nothing else.
  aboutAction: {
    src: aboutActionImage,
    alt: "A player volleying the ball mid-air on the training pitch, Dubai towers behind",
  },
  aboutDeveloping: {
    src: aboutDevelopingImage,
    alt: "Young players working a cone drill with their coach on the covered pitch",
  },
  aboutProfile: {
    src: aboutProfileImage,
    alt: "Two players dribbling through orange cones as a coach watches from the touchline",
  },
  aboutTalentDev: {
    src: aboutTalentDevImage,
    alt: "The squad lined up with their trophies and medals, Dubai skyline behind them",
  },
  aboutHappyFeet: {
    src: aboutHappyFeetImage,
    alt: "Academy players in FTA kit in the studio, the youngest seated at the centre",
  },
} as const satisfies Record<string, Photo>;

/* The pathway is a genuine ordered sequence, 4 to 18, each stage feeding the next,
   which is what earns it numbering. No other section is numbered. */
export const pathway = [
  {
    step: "01",
    age: "4-6",
    name: "Little Talents",
    summary:
      "First touches, balance and the plain joy of chasing a ball. Sessions are short, loud and built around play rather than drills.",
    detail: ["45 min sessions", "1 coach per 6 players", "Saturdays"],
    photo: photos.littleOnes,
  },
  {
    step: "02",
    age: "7-9",
    name: "Foundation",
    summary:
      "Technique starts to hold under pressure. Players learn to receive on the half-turn, pass with intent, and read what is in front of them.",
    detail: ["60 min sessions", "Twice weekly", "Intro fixtures"],
    photo: photos.huddleRed,
  },
  {
    step: "03",
    age: "10-13",
    name: "Development",
    summary:
      "Tactical shape, positional responsibility and real competitive minutes across the DOFA and YFL calendars.",
    detail: ["90 min sessions", "Three times weekly", "League football"],
    photo: photos.matchPlay,
  },
  {
    step: "04",
    age: "14-18",
    name: "Elite Pathway",
    summary:
      "High-performance training for players chasing the next level: conditioning, video review, and exposure to scouting networks.",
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
      name: "SID ALI BOUTELDJA",
      role: "Founder & CEO",
      imageUrl: staffPlaceholder,
      bio: "Sidali boutledja is an integral leader at Future Talent Academy, serving as our dynamic Chief Administrative Officer. Renowned for his exceptional management skills, he adeptly oversees our staff and coaches, ensuring a harmonious and high-performing team. His expertise in administration is unparalleled, streamlining operations and fostering an environment where young talents can thrive. With a strategic vision and unwavering commitment, sidali boutledja plays a pivotal role in driving the academy's success and nurturing the future stars of football. His dedication and innovative approach make him an invaluable asset to our organization.",
    },
  ],
  technical: [
    {
      name: "ABDERRAHMENE ZEKRAOUI",
      role: "Head Coach",
      imageUrl: staffPlaceholder,
      bio: "The visionary Technical Director at our academy. with a dynamic background as a professional football player and an impressive tenure of over 6 years in the UAE, abderrahmene zekraoui embodies a wealth of experience and passion for the sport .",
    },
    {
      name: "Coach MEHDI",
      role: "Senior Coach",
      imageUrl: staffPlaceholder,
      bio: "Coach Mehdi is a seasoned football coach with over six years of experience developing young talents in competitive environments across the UAE. As the Head Coach of Future Talent Academy, Mehdi brings a forward-thinking approach to youth football, emphasizing technical precision, tactical intelligence, and strong character building. Renowned for his ability to inspire and motivate players, Mehdi is passionate about fostering a culture of growth and high performance. His training sessions are a blend of discipline and creativity, ensuring that each player is pushed to achieve their best while enjoying the journey of the sport. With his deep knowledge of the game and a genuine commitment to the holistic development of every athlete, Mehdi is central to the academy's mission of producing the next generation of football talent..",
    },
    {
      name: "Nabil amir Djeilas",
      role: "Foundation Coach",
      imageUrl: staffPlaceholder,
      bio: "Creates an energetic learning environment that develops strong fundamentals, confidence, and a lasting love for the game.",
    },
    {
      name: "Mahdi Amairi",
      role: " Physical education Coach",
      imageUrl: staffPlaceholder,
      bio: "COACH MAHDI AMAIRI MASTER'S DEGREE IN SPORTS BUSINESS | PHYSICAL EDUCATION TEACHER | PROFESSIONAL FOOTBALL PLAYER COACH MAHDI AMAIRI BRINGS A WEALTH OF EXPERIENCE AND PASSION TO OUR ACADEMY. WITH A MASTER'S DEGREE IN SPORTS BUSINESS AND A BACKGROUND AS A QUALIFIED PHYSICAL EDUCATION TEACHER, MAHDI COMBINES ACADEMIC KNOWLEDGE WITH REAL-WORLD EXPERTISE. HE IS A FORMER PROFESSIONAL FOOTBALL PLAYER, BRINGING FIRSTHAND INSIGHT INTO THE DEMANDS OF HIGH-LEVEL COMPETITION."
    },
  ],
  specialists: [
    {
      name: "coach AiMEN",
      role: "Baby Group Specialist",
      imageUrl: staffPlaceholder,
      bio: "Kids Football Coach | Baby Group Specialist Building confidence, coordination, and love for the game through fun and safe training.",
    },
    {
      name: "Coach SHAMEL",
      role: "Baby Group lead Coach",
      imageUrl: staffPlaceholder,
      bio: "Coach SHAMEL leads our baby groups at Future Talent Academy, bringing both expertise and care to our youngest players.",
    },
    {
      name: "[Staff Name]",
      role: "Admin Assistant",
      imageUrl: staffPlaceholder,
      bio: "Supports players and families with registrations, schedules, communication, and the details that keep the academy moving.",
    },
    {
      name: "[Staff Name]",
      role: "Media Manager",
      imageUrl: staffPlaceholder,
      bio: "Coordinates training logistics, matchday requirements, and academy operations across every program and age group.",
    },
  ],
} satisfies Record<"leadership" | "technical" | "specialists", StaffMember[]>;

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
    body: "Regular DOFA and YFL fixtures across Dubai, not just training against teammates.",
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
    quote: "[Placeholder: a real parent testimonial belongs here.]",
    name: "Academy parent",
    meta: "Foundation, 2 seasons",
  },
  {
    quote: "[Placeholder: a real parent testimonial belongs here.]",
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
  ["Venues", "/#venue"],
  ["Partners", "/partners"],
  ["Contact Us", "/contact"],
] as const;

/* Real academy sponsors, in the client's display order. `name` keys the artwork in
   sponsors-strip.tsx; `mark` is the text stand-in used when no logo matches. */
export const sponsors = [
  { name: "Funding Horizons", mark: "FH", detail: "" },
  { name: "First Access Properties", mark: "FA", detail: "Properties" },
  { name: "toga", mark: "toga", detail: "" },
  { name: "Ludott.", mark: "Ludott.", detail: "" },
  { name: "Nike", mark: "Nike", detail: "" },
  { name: "PS Studio", mark: "PS Studio", detail: "" },
] as const;

export const ambassadors = [
  {
    name: "Madjid Bougherra",
    initials: "MB",
    image: madjidBougherraImage,
    imageAlt: "Portrait of Madjid Bougherra",
    role: "Ambassador",
    bio: "One of the ambassadors of Future Talents Academy is the current football manager of Algeria A' National Team and a former professional football player of the same team with 70 international caps and, and he served as team's captain for the 2014 FIFA World Cup.",
  },
  {
    name: "Islam Slimani",
    initials: "IS",
    image: islamSlimaniImage,
    imageAlt: "Portrait of Islam Slimani",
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

/* The three training locations behind the home page's Venue switcher.

   Names and addresses are resolved from the map links the client sent, so they
   are real. Everything else is still owed by the client and is therefore
   OPTIONAL rather than invented:

     photo   - omitted, so the panel shows a plain black plate. Real photos are
               coming; adding one is a single line here and nothing else moves.
     phone   - omitted, so the panel falls back to the Settings number the
               dashboard edits. Per-venue numbers can be filled in later.
     summary - omitted rather than written from guesswork about each ground.
     badges  - same: facility claims have to come from the academy, not from us.

   Anything left out is simply not rendered, so the section is complete and
   truthful as it stands and gains detail as the client supplies it. */
export type VenueLocation = {
  step: string;
  name: string;
  address: string;
  /** The client's own Google Maps link for this ground. */
  mapUrl: string;
  /** Marker for the in-page map. Read out of `mapUrl` itself (the !3d/!4d pair
      in the resolved Google link), so it is the client's own pin, not a guess.
      Omitted = no embedded map for that ground, only the Directions link. */
  coords?: { lat: number; lng: number };
  /** Falls back to the Settings primary phone when omitted. */
  phone?: string;
  summary?: string;
  badges?: string[];
  photo?: Photo;
};

export const venues: VenueLocation[] = [
  {
    step: "01",
    name: "Dubai Polo & Equestrian Club",
    address: "Polo Homes, Arabian Ranches, Dubai",
    mapUrl: "https://maps.app.goo.gl/QN836sCjnkyaYFUY8",
    coords: { lat: 25.0380251, lng: 55.2532308 },
  },
  {
    step: "02",
    name: "HCT Dubai, Academic City",
    address: "Sheikh Zayed bin Hamdan Al Nahyan Street, Academic City, Dubai",
    mapUrl: "https://maps.app.goo.gl/Jkhc6bVPvstihjDP9",
    coords: { lat: 25.1080423, lng: 55.3906462 },
  },
  {
    step: "03",
    name: "Ballers",
    address: "Al Ohood Street, Downtown Dubai, Dubai",
    mapUrl: "https://maps.app.goo.gl/keAu3oCwkxkianhD6",
    coords: { lat: 25.189598, lng: 55.280186 },
  },
];
