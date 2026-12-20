import scholar from "./scholar.json";

// Content provenance is recorded in docs/project-sources.md.

export const profile = {
  name: "Sunghoo Jung",
  summary:
    "Computer science and mathematics student at Rutgers University working on machine learning interpretability, systems, and reverse engineering.",
  email: "sunghoojungg@gmail.com",
  photo: {
    src: "/images/sunghoo-jung.webp",
    width: 308,
    height: 308,
  },
  links: [
    { icon: "github", label: "GitHub", href: "https://github.com/sunghoojung" },
    {
      icon: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sunghoo-jung",
    },
    { icon: "x", label: "X", href: "https://x.com/sunghoo_jung" },
    { icon: "scholar", label: "Google Scholar", href: scholar.profileUrl },
  ],
} as const;

export const scholarProfile = {
  url: scholar.profileUrl,
  savedAt: scholar.savedAt,
  // A script-free copy written by `npm run scholar:snapshot`.
  embedPath: "/scholar/profile.html",
};

// Author order, volume, and pages follow the Crossref record for each DOI.
export const publications = [
  {
    authorsBefore: "J. Cevallos, E. Eubanks, ",
    authorsAfter: ", Y. Huang, E. Guadagno, N. Jaber, Y. Xia, et al.",
    title:
      "Lipid droplets promote aberrant liquid-liquid phase separation of alpha-synuclein impairing energy homeostasis",
    journal: "EMBO Reports",
    reference: "27(15), 4299–4331",
    year: 2026,
    href: "https://doi.org/10.1038/s44319-026-00856-8",
  },
  {
    authorsBefore: "B. Sacks, J. Mody, Y. Huang, ",
    authorsAfter: ", R. Kimelman, E. Eubanks, E. Guadagno, et al.",
    title:
      "Protocol for automated analysis of biological images using Python code",
    journal: "STAR Protocols",
    reference: "7(1), 104368",
    year: 2026,
    href: "https://doi.org/10.1016/j.xpro.2026.104368",
  },
];

export type Project = {
  id: string;
  title: string;
  // A short phrase that keeps the whole entry on one line.
  summary: string;
  // Shown before the title, as [devpost] [github] [site] [poster]. A poster is
  // an image under public/images/projects; a site is a page under public/ or
  // the project's own live address.
  links: { label: "devpost" | "github" | "site" | "poster"; href: string }[];
};

export const projects: Project[] = [
  {
    id: "reverse-engineering-browser",
    title: "Reverse Engineering Browser",
    summary: "A Brave build and Mac app that trace requests to code",
    links: [
      {
        label: "github",
        href: "https://github.com/sunghoojung/reverse-engineering-browser",
      },
      { label: "site", href: "/reverse-engineering-browser/" },
    ],
  },
  {
    id: "playscroll",
    title: "PlayScroll",
    summary: "A scrolling feed of indie web games you play right in the page",
    links: [{ label: "site", href: "https://playscroll-two.vercel.app/" }],
  },
  {
    id: "astra",
    title: "Astra NFT Bot",
    summary: "An NFT purchasing bot from a team of six; I wrote the Go backend",
    links: [],
  },
  {
    id: "lifesaver",
    title: "LifeSaver",
    summary:
      "A surgical training simulator with AI voice guidance, 2nd at YHack 2026",
    links: [
      {
        label: "devpost",
        href: "https://devpost.com/software/lifesaver-lnm0tz",
      },
      { label: "github", href: "https://github.com/akhilm2223/yale" },
    ],
  },
  {
    id: "microscopy",
    title: "Alpha-synuclein Analysis",
    summary:
      "A microscopy pipeline that segments and classifies cell inclusions",
    links: [
      {
        label: "github",
        href: "https://github.com/sunghoojung/segment-classify-pipeline",
      },
    ],
  },
  {
    id: "crime-tracker",
    title: "New Brunswick Crime Tracker",
    summary: "A crime map with safe walking routes, won at HackRU",
    links: [
      {
        label: "devpost",
        href: "https://devpost.com/software/new-brunswick-crime-tracker",
      },
      {
        label: "github",
        href: "https://github.com/sunghoojung/crime_lookup_nb",
      },
    ],
  },
  {
    id: "ng-autolns",
    title: "NG-AutoLNS",
    summary:
      "A NASA NPWEE proposal for rover navigation with NeRF and Gaussian splatting",
    links: [
      { label: "poster", href: "/images/projects/ng-autolns-poster.webp" },
    ],
  },
  {
    id: "opensea-monitor",
    title: "OpenSea Monitor",
    summary:
      "A cache bypass I found let it see listings faster and made me $100,000",
    links: [
      {
        label: "github",
        href: "https://github.com/sunghoojung/openseamonitor",
      },
    ],
  },
];

export type Video = {
  id: string;
  title: string;
  // The day it was posted (UTC), as YYYY-MM-DD.
  date: string;
  // Length as m:ss.
  duration: string;
  // The post on X, where the video plays.
  href: string;
  // A 450×800 WebP of the video's poster frame, under public/images/videos.
  thumbnail: string;
};

// Newest first.
export const videos: Video[] = [
  {
    id: "claude-guardrails",
    title: "Claude guardrails explained",
    date: "2026-12-19",
    duration: "3:21",
    href: "https://x.com/sunghoo_jung/status/2134427281250783691",
    thumbnail: "/images/videos/claude-guardrails.webp",
  },
  {
    id: "agents-look-human",
    title: "I counted every startup teaching AI agents to look human",
    date: "2026-12-11",
    duration: "2:40",
    href: "https://x.com/sunghoo_jung/status/2131511329077035190",
    thumbnail: "/images/videos/agents-look-human.webp",
  },
  {
    id: "nft-botting",
    title: "How NFT botting worked",
    date: "2026-12-10",
    duration: "6:44",
    href: "https://x.com/sunghoo_jung/status/2130844435525337449",
    thumbnail: "/images/videos/nft-botting.webp",
  },
  {
    id: "sneaker-bots",
    title: "How sneaker bots work",
    date: "2026-12-07",
    duration: "2:57",
    href: "https://x.com/sunghoo_jung/status/2129961681044599167",
    thumbnail: "/images/videos/sneaker-bots.webp",
  },
];
