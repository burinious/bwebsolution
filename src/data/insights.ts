export type InsightPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  sections: Array<{
    heading: string;
    body: string[];
  }>;
};

export const insights: InsightPost[] = [
  {
    slug: "businesses-need-operating-systems-not-just-websites",
    title: "Why Businesses Need Operating Systems, Not Just Websites",
    excerpt: "A website creates trust. A business operating system connects that trust to workflows, data, automation, and growth.",
    category: "Digital strategy",
    date: "2026-06-28",
    readTime: "5 min read",
    author: "B Web Solutions",
    sections: [
      {
        heading: "A website is no longer the whole digital strategy",
        body: [
          "For many businesses, the website is still treated as the final destination: launch a few pages, add a contact form, and wait for enquiries. That is no longer enough for organizations that depend on speed, visibility, and consistent execution.",
          "The website should be the front door to a broader operating layer. Leads, proposals, customer communication, reporting, internal tasks, and follow-up all need structure after someone decides to engage.",
        ],
      },
      {
        heading: "What a business operating system changes",
        body: [
          "A business operating system connects the public-facing experience with the internal workflow. It helps teams see what is happening, who owns the next action, what is delayed, and where automation can reduce repeated work.",
          "Instead of scattered tools and manual reminders, the business gets a clearer digital backbone for growth.",
        ],
      },
      {
        heading: "Where B Web Solutions fits",
        body: [
          "B Web Solutions designs websites, platforms, automations, and dashboards as connected infrastructure. The goal is not just a better interface. The goal is a business that works with more clarity.",
        ],
      },
    ],
  },
  {
    slug: "ai-automation-african-businesses-scale",
    title: "How AI Automation Can Help African Businesses Scale",
    excerpt: "AI is most useful when it removes bottlenecks in sales, service, documents, operations, and decision support.",
    category: "AI automation",
    date: "2026-06-28",
    readTime: "4 min read",
    author: "B Web Solutions",
    sections: [
      {
        heading: "AI should solve operational problems",
        body: [
          "The strongest AI use cases are not vague. They are tied to repeated work: answering common questions, sorting leads, drafting documents, summarizing requests, preparing reports, and routing tasks.",
          "For African businesses, this matters because teams often operate with lean staff, fragmented tools, and high customer-response pressure.",
        ],
      },
      {
        heading: "Automation before hype",
        body: [
          "A useful AI system starts with a workflow map. What happens today? Where does work slow down? Which decisions are repeated? Which documents are created often?",
          "Once the workflow is clear, AI can become an accelerator instead of a distracting experiment.",
        ],
      },
      {
        heading: "Practical examples",
        body: [
          "AI can qualify inbound leads, draft proposal outlines, summarize customer messages, prepare meeting notes, generate support responses, and detect missing information in forms.",
          "The value is not magic. The value is speed, consistency, and reduced manual effort.",
        ],
      },
    ],
  },
  {
    slug: "digital-infrastructure-schools-institutions",
    title: "Building Digital Infrastructure for Schools and Institutions",
    excerpt: "Institutions need digital platforms that improve records, communication, payments, trust, and administrative visibility.",
    category: "Institutions",
    date: "2026-06-28",
    readTime: "5 min read",
    author: "B Web Solutions",
    sections: [
      {
        heading: "Institutions run on trust and records",
        body: [
          "Schools, NGOs, churches, and public-facing institutions manage people, communication, approvals, payments, records, and recurring administrative tasks.",
          "When those processes live across paper, spreadsheets, WhatsApp threads, and memory, the institution becomes harder to manage as it grows.",
        ],
      },
      {
        heading: "The platform layer",
        body: [
          "A good institutional platform creates one place for the most important workflows: admissions, stakeholder communication, payments, records, announcements, reporting, and internal requests.",
          "The goal is not to replace every tool immediately. The goal is to create a reliable digital layer that makes the institution easier to operate.",
        ],
      },
      {
        heading: "Designing for real users",
        body: [
          "Institutional systems must be simple enough for non-technical users, structured enough for administrators, and reliable enough for leadership decisions.",
        ],
      },
    ],
  },
  {
    slug: "manual-processes-to-business-operating-systems",
    title: "From Manual Processes to Business Operating Systems",
    excerpt: "How to identify repeatable workflows that can become dashboards, automations, and connected tools.",
    category: "Operations",
    date: "2026-06-28",
    readTime: "4 min read",
    author: "B Web Solutions",
    sections: [
      {
        heading: "Start with repetition",
        body: [
          "The easiest way to find system opportunities is to look for repeated work. If the same information is collected, copied, chased, approved, or reported every week, it may belong inside a system.",
        ],
      },
      {
        heading: "Turn workflows into modules",
        body: [
          "A manual process can become a dashboard, a form, a queue, an approval flow, a notification, a document generator, or an automation.",
          "The best systems are built around the language and sequence of the business, not around generic software categories.",
        ],
      },
      {
        heading: "Build in stages",
        body: [
          "A business operating system does not need to launch all at once. Start with the workflow that creates the most delay or confusion, then expand from there.",
        ],
      },
    ],
  },
  {
    slug: "what-makes-a-website-enterprise-ready",
    title: "What Makes a Website Enterprise-Ready",
    excerpt: "Performance, accessibility, content hierarchy, security posture, and maintainability all matter.",
    category: "Engineering",
    date: "2026-06-28",
    readTime: "4 min read",
    author: "B Web Solutions",
    sections: [
      {
        heading: "Enterprise-ready is not about size",
        body: [
          "A website can be enterprise-ready even for a small organization if it is fast, accessible, maintainable, secure, and clear enough to support serious business conversations.",
        ],
      },
      {
        heading: "The core standards",
        body: [
          "Strong content hierarchy, responsive layouts, form validation, SEO foundations, accessible navigation, optimized assets, and clean deployment practices all contribute to trust.",
        ],
      },
      {
        heading: "Why it matters",
        body: [
          "Visitors judge operational seriousness through the website. A weak site can make a capable organization feel unprepared. A strong site makes the next conversation easier.",
        ],
      },
    ],
  },
  {
    slug: "founders-guide-to-saas-mvp-scope",
    title: "The Founder's Guide to SaaS MVP Scope",
    excerpt: "A practical way to decide what belongs in version one and what should wait until after learning.",
    category: "Product",
    date: "2026-06-28",
    readTime: "5 min read",
    author: "B Web Solutions",
    sections: [
      {
        heading: "Scope is a product decision",
        body: [
          "A SaaS MVP is not the smallest thing that can be coded. It is the smallest product that can prove the most important business assumption.",
        ],
      },
      {
        heading: "Define the core workflow",
        body: [
          "Before features are listed, define the primary user, the painful workflow, the desired outcome, and the action the user must complete for the product to create value.",
        ],
      },
      {
        heading: "What should wait",
        body: [
          "Advanced settings, complex dashboards, multi-role permissions, deep analytics, and secondary integrations often belong after the first learning cycle unless they are central to the product promise.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}
