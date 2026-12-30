/*
  All the words and links on the site live here.
  - Text in [square brackets] is a placeholder.
  - Dates are "YYYY-MM-DD" or "YYYY-MM". Leave "" if unknown: it shows as [Date].
  - An empty url shows no link.
*/
const WITH_SWETHA = "Swetha A";
const HASGEEK = "https://hasgeek.com/fifthelephant/";
const SAHAJ = "https://sahaj.ai/events/";
const GITHUB = "https://github.com/Mahita07";
const MEDIUM = "https://medium.com/@dhavalasaisrimahita/";

const CONTENT = {
  brand: "Field Notes · Mahita D",
  // Path to your photo, for example "images/mahita.jpg". Leave "" for a placeholder.
  aboutPhoto: "",

  hero: {
    heading: "Currently making sense of things.",
    intro: "Mostly software, AI agents and the occasional confusing error message. Sometimes I write about it. Sometimes I make a workshop out of it.",
    label: "Entry no. 1",
    note: "error messages pending",
  },

  links: {
    email: "dhavalasaisrimahita@gmail.com",
    github: GITHUB,
    linkedin: "https://www.linkedin.com/in/mahita07/",
  },

  project: {
    name: "Contextify",
    tagline: "Merge request context for AI coding assistants.",
    note: "read only, on purpose",
    // Short button names for the diagram, in the same order as "does".
    tools: ["MR changes", "commit by commit", "discussions", "one commit", "signed-in user"],
    summary: "An MCP server that allows AI coding assistants to fetch merge request details and code changes from GitLab, to help gain context and review MRs.",
    repo: `${GITHUB}/contextify`,
    does: [
      "Whole merge request diff, with title, author, description and state",
      "Diffs commit by commit",
      "Discussion threads on a merge request",
      "A single commit's diff",
      "Details of the signed-in GitLab user",
    ],
    decisions: [
      "Diffs are trimmed to added and removed lines, and each file is labelled new, modified, deleted or renamed.",
      "It only reads from GitLab, using a private token.",
    ],
    tech: ["Python", "FastMCP", "FastAPI", "Pydantic", "GitLab REST API"],
  },

  featured: {
    title: "The Hard Part Is Changing an Agent",
    description: "A “simple” API upgrade turned a list into a tree, the agent started behaving differently, and the evals went stale overnight. On fixing the evals first and the prompt second.",
    event: "AAIF Chennai Meetup",
    city: "Chennai",
    date: "2026-12-12",
    eventUrl: "https://luma.com/5o0q8dvk",
    deck: "deck/the-hard-part.html",
    slides: [
      { src: "images/slides/slide-1.png", alt: "Title slide: The hard part isn’t building an agent. It’s changing one." },
      { src: "images/slides/slide-2.png", alt: "Slide: Its list became a tree, comparing the old flat categories with the new hierarchy" },
      { src: "images/slides/slide-3.png", alt: "Slide: Three ways it breaks, comparing what users asked, what the agent returned and what was expected" },
    ],
  },

  posts: [
    {
      id: "memory",
      art: "images/art/memory.svg",
      featured: true,
      title: "To Recall, or to Not Recall: Making Your Agent Remember What Matters",
      url: `${MEDIUM}to-recall-or-to-not-recall-making-your-agent-remember-what-matters-8d8bbe3ee4b5`,
      topics: ["Agents", "Memory"],
      description: "Agent memory, and deciding what an agent should actually keep.",
    },
    {
      id: "hacktoberfest",
      art: "images/art/hacktoberfest.svg",
      title: "7 Learnings from Hacktoberfest I Wish I Knew Before Starting",
      url: `${MEDIUM}7-learnings-from-hacktoberfest-i-wish-i-knew-before-starting-c73d5aac9fdd`,
      topics: ["Open source"],
      description: "Open-source participation and the practical lessons that came with it.",
    },
    {
      id: "import",
      art: "images/art/import.svg",
      title: "How a Wrong Import Caused Hours of Debugging: Why Runtime Validation Matters",
      url: `${MEDIUM}how-a-wrong-import-caused-hours-of-debugging-why-runtime-validation-matters-9158c650d7d4`,
      topics: ["Debugging", "Runtime validation"],
      description: "Debugging, runtime validation and software engineering.",
    },
    {
      id: "crewai",
      art: "images/art/crewai.svg",
      title: "What Really Works with CrewAI: 10 Insights That Took My Results to the Next Level",
      url: `${MEDIUM}what-really-works-with-crew-ai-10-insights-that-took-my-results-to-the-next-level-db177d7d7983`,
      topics: ["CrewAI", "Multi-agent"],
      description: "Practical experience with CrewAI and multi-agent systems.",
    },
  ],

  sessions: [
    {
      kind: "workshop",
      photo: "",
      title: "From amnesia to photographic memory: building memory into agentic systems",
      event: "The Fifth Elephant",
      city: "Bengaluru",
      date: "2026-08-08",
      with: WITH_SWETHA,
      related: ["memory"],
      links: [
        { label: "Event", url: `${HASGEEK}from-amnesia-to-photographic-memory-workshop/` },
        { label: "Workshop repo", url: `${GITHUB}/memory-in-agentic-systems-workshop` },
        { label: "Participant repo", url: `${GITHUB}/participants-memory-in-agentic-ai-workshop` },
      ],
    },
    {
      kind: "workshop",
      photo: "",
      title: "Crafting multi-agent systems that think and act",
      event: "The Fifth Elephant",
      city: "Pune and Bengaluru",
      date: "2026-05-16",
      with: WITH_SWETHA,
      related: ["crewai"],
      links: [
        { label: "Pune, 16 May", url: `${HASGEEK}crafting-multi-agent-systems-pune-edition/` },
        { label: "Bengaluru, 14 Mar", url: `${HASGEEK}crafting-multi-agent-systems-blr-edition/` },
        { label: "Workshop repo", url: `${GITHUB}/hasgeek-agentic-workshop-blr` },
        { label: "Participant repo", url: `${GITHUB}/hasgeek-agentic-workshop-participants` },
      ],
    },
    {
      kind: "workshop",
      photo: "",
      title: "Building Multi Agentic AI Systems with LangGraph: Hands-on Workshop",
      event: "Sahaj DevDay",
      city: "Hyderabad",
      date: "",
      with: WITH_SWETHA,
      related: ["crewai"],
      links: [{ label: "Event", url: `${SAHAJ}building-multi-agentic-ai-systems-with-langgraph-hands-on-workshop/` }],
    },
    {
      kind: "talk",
      title: "Under the Hood of Agentic AI",
      event: "Sahaj DevDay",
      city: "Chennai",
      date: "",
      with: WITH_SWETHA,
      links: [{ label: "Event", url: `${SAHAJ}under-the-hood-of-agentic-ai/` }],
    },
    {
      kind: "talk",
      title: "Agentic AI 101",
      event: "",
      city: "",
      date: "",
      with: WITH_SWETHA,
      links: [{ label: "Recording", url: "https://youtu.be/zWWWi5tfkn4" }],
    },
    {
      kind: "talk",
      title: "Reimagining SDLC with Claude Code",
      event: "Lightning talk at intelligent Engineering, Sahaj DevDay",
      city: "Bengaluru",
      date: "",
      with: "Sara Paul",
      links: [{ label: "Event", url: `${SAHAJ}intelligent-engineering-reimagining-how-software-is-built-operated-and-evolved-with-ai/` }],
    },
    {
      kind: "talk",
      title: "Journey of Elevating Search with AI",
      event: "AI Search and Kubernetes Operators Explained, Sahaj DevDay",
      city: "Chennai",
      date: "",
      with: "Venkata Subramani A T",
      links: [{ label: "Event", url: `${SAHAJ}ai-search-and-kubernetes-operators-explained/` }],
    },
  ],

  community: {
    title: "Hacktoberfest 2025",
    badge: "Supercontributor",
    detail: "Completed. Holopin awards this badge for 6+ accepted PRs/MRs.",
    url: "https://www.holopin.io/hacktoberfest2025/userbadge/cmhkjmyt20052l804tb548h3l",
    related: "hacktoberfest",
  },

  about: [
    "I'm interested in software, AI agents and the little details that make systems work (or don't).",
    "I also enjoy writing about things I learn and sharing technical ideas through talks and workshops.",
  ],
  // Leave a value "" to hide it.
  currently: { exploring: "[What you are exploring]", reading: "[What you are reading or learning]" },

  closing: "Have something interesting in mind? Get in touch.",
};

if (typeof window !== "undefined") window.CONTENT = CONTENT;
if (typeof module !== "undefined") module.exports = CONTENT;
