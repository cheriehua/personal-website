// ------------------------------------------------------------------
// All site copy lives here. Everything below is PLACEHOLDER content —
// swap in your real bio, projects, and links whenever you're ready.
// ------------------------------------------------------------------

export const site = {
  name: "Cherie Hua",
  role: "Frontend Engineer",
  tagline: "I build friendly, well made corners of the web.",
  loadingCaption: "cherie is growing…",
};

export const about = {
  kicker: "The Gardener",
  title: "Hi, I'm Cherie.",
  paragraphs: [
    "I'm a frontend engineer with 3 years of experience turning rough ideas into clean, accessible interfaces. I care about the small details that make a page feel good to use.",
    "When I'm not writing code, I'm usually taking care of my plants, looking for a good pear at the farmers market, or sketching interface ideas I keep meaning to build.",
  ],
  seedPackets: [
    { emoji: "🍐", label: "pear fan" },
    { emoji: "🎨", label: "loves design" },
    { emoji: "♿", label: "cares about access" },
    { emoji: "🌱", label: "always learning" },
  ],
};

export type Skill = {
  name: string;
  note: string;
  /** relative plant height, 0.6–1 */
  growth: number;
  variant: "sprout" | "tulip" | "fern" | "sunflower" | "bush";
};

export const skills: Skill[] = [
  { name: "React", note: "where I feel most at home", growth: 1, variant: "sunflower" },
  { name: "TypeScript", note: "typed and happy about it", growth: 0.92, variant: "fern" },
  { name: "CSS", note: "layouts and animation by hand", growth: 0.96, variant: "tulip" },
  { name: "Framer Motion", note: "springs, gestures, and motion", growth: 0.8, variant: "sprout" },
  { name: "Accessibility", note: "semantic UI that works with a keyboard", growth: 0.85, variant: "bush" },
  { name: "Node & APIs", note: "enough backend to get things done", growth: 0.7, variant: "sprout" },
  { name: "Testing", note: "vitest and testing library", growth: 0.72, variant: "tulip" },
  { name: "Design Systems", note: "tokens, components, and docs", growth: 0.88, variant: "fern" },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Interactive Robot Therapist",
    description:
      "A Cozmo robot that holds therapy style conversations. It uses the GPT-3.5 API along with facial emotion detection, sentiment analysis, and movement. The robot tracks your face to keep it in frame and responds with matching animations to keep you engaged.",
    tags: ["Python", "GPT-3.5", "Cozmo SDK"],
    repo: "https://github.com/cheriehua-cmu/15494Project",
  },
  {
    title: "Search Engine",
    description:
      "A search engine built in Java from scratch, with no outside search libraries. It indexes a large text corpus into an inverted index, parses queries, and ranks results using TF-IDF and BM25 scoring. This makes it fast to search across large sets of documents and get the most relevant results first.",
    tags: ["Java", "TF-IDF", "BM25", "Information Retrieval"],
  },
  {
    title: "Minesweeper Teacher",
    description:
      "A Minesweeper game that teaches you how to play. It works out the chance of a mine in each nearby square, and when you click a tile it explains how it got that number. There is also an AI teacher that walks through how it would solve the board one move at a time.",
    tags: ["Python", "AI", "Probability"],
    repo: "https://github.com/cheriehua-cmu/minesweeper_project",
  },
];

export const contact = {
  kicker: "Come say hi",
  title: "Let's build something together.",
  blurb: "The gate is always open. Reach out about work, ideas, or your favorite kind of pear.",
  links: [
    { label: "Email", href: "mailto:cherie8hua@gmail.com" },
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://linkedin.com/in/your-username" },
  ],
};
