export const site = {
  name: "Cherie Hua",
  role: "Frontend Engineer",
  loadingCaption: "website is growing…",
};

export const funFacts = [
  "Pears are my favorite fruit (obviously)",
  "I like biking, reading, and collecting slime in my free time",
  "Controversial opinion, but my favorite coding language is Python",
];

export const about = {
  kicker: "The Programmer",
  title: "Hi, I'm Cherie.",
  paragraphs: [
    "I'm a frontend engineer with ~3 years of experience. I love performance, design, and testing. I also enjoy doing self-taught courses, especially project-based ones! I find I learn best by doing.",
    `I was last at Atlassian, working on frontend performance for Confluence. Along with other Confluence frontend teams, we managed to <a href="https://community.atlassian.com/forums/Confluence-articles/Confluence-So-How-Did-We-Achieve-2x-Performance-in-1-Year/ba-p/3111358" target="_blank" rel="noopener noreferrer">make Confluence page load times 2x faster</a>!`,
  ],
  seedPackets: [
    { emoji: "🎨", label: "loves design" },
    { emoji: "🌱", label: "always learning" },
    { emoji: "🍐", label: "pear fan" }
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
  { name: "React", note: "where I'm most comfortable", growth: 1, variant: "sunflower" },
  { name: "TypeScript", note: "my most used language", growth: 0.92, variant: "fern" },
  { name: "CSS", note: "pure CSS is the most fun!", growth: 0.96, variant: "tulip" },
  { name: "Accessibility", note: "semantic UI that works with a keyboard", growth: 0.85, variant: "bush" },
  { name: "Node & APIs", note: "enough backend to get things done", growth: 0.7, variant: "sprout" },
  { name: "Testing", note: "Jest, React Testing Library, and Playwright", growth: 0.72, variant: "tulip" },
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
  kicker: "Let's chat",
  title: "Contact information",
  blurb: "Email preferred!",
  links: [
    { label: "Email", href: "mailto:cherie8hua@gmail.com" },
    { label: "GitHub", href: "https://github.com/cheriehua" },
    { label: "LinkedIn", href: "https://linkedin.com/in/cherie-hua" },
    { label: "Resume", href: "/CherieHua_Resume.pdf" },
  ],
};
