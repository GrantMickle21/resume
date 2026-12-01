/**
 * content.js — every piece of resume content on the site lives here.
 *
 * To update the site, edit this file only. The layout (index.html),
 * styling (css/styles.css), and rendering logic (js/main.js) read from
 * this object and should not need to change for content updates.
 *
 * Conventions:
 *  - `skills` arrays on experience workstreams and projects must use the
 *    exact same spelling as a skill in `skillGroups`. That shared spelling
 *    is what powers the "filter my work by skill" feature.
 *  - `color` values map to the four accent colors pulled from the logo:
 *    "yellow" (d-pad), "green" (A button), "pink" (B button), "cyan" (start/select).
 */
window.RESUME = {
  person: {
    name: "Grant Mickle",
    role: "Software Engineer",
    company: "Q90",
    location: "Remote",
    // Short intro shown in the hero. Keep it to two or three sentences.
    intro:
      "I move local governments and disability service centers onto new systems without losing a record, " +
      "lead Shopify app development at Q90, and build AI agents into how I work. " +
      "Outside work I make Minecraft data packs and gaming videos.",
    // The email is stored in two parts and assembled in the browser,
    // so it never appears as one plain string for scrapers to harvest.
    emailParts: ["grant.mickle21", "gmail.com"],
    links: {
      linkedin: "https://www.linkedin.com/in/grant-mickle-097486212/",
      github: "https://github.com/GrantMickle21",
      youtube: "https://www.youtube.com/@TacoSocks21",
      modrinth: "https://modrinth.com/user/TacoSocks21",
    },
  },

  /**
   * Skill groups. Each group's color is reused on every workstream and
   * project tagged with one of its skills.
   */
  skillGroups: [
    {
      id: "data",
      label: "Data and migration",
      color: "yellow",
      skills: ["SQL", "MySQL", "Data migration", "Data mapping"],
    },
    {
      id: "web",
      label: "Web and Shopify",
      color: "green",
      skills: [
        "JavaScript",
        "React",
        "Remix",
        "Shopify Polaris",
        "Shopify GraphQL Admin API",
        "Liquid",
        "HTML and CSS",
        "Git and GitHub",
      ],
    },
    {
      id: "ai",
      label: "AI-assisted development",
      color: "pink",
      skills: ["Claude Code", "Codex", "GitHub Copilot", "ChatGPT"],
    },
    {
      id: "people",
      label: "Working with people",
      color: "cyan",
      skills: [
        "Client communication",
        "Client onboarding",
        "Platform testing",
        "Developer training",
        "Project coordination",
      ],
    },
    {
      id: "mods",
      label: "Modding and creative",
      color: "teal",
      skills: ["Minecraft data packs", "JSON", "Pixel art", "Video production"],
    },
  ],

  /**
   * Work history, most recent first.
   * `roles` lists title changes at the same company, most recent first.
   * `workstreams` are the expandable rows under a job.
   */
  experience: [
    {
      company: "Q90",
      location: "Remote",
      roles: [
        { title: "Software Engineer", start: "Jun 2023", end: "Present" },
        { title: "Software Engineering Intern", start: "Feb 2023", end: "Jun 2023" },
      ],
      summary:
        "Started as an intern for Q90 and moved to full-time 4 months later. " +
        "Since then I've led data migrations, become the company's go-to developer for Shopify, " +
        "and worked directly with clients from onboarding through launch.",
      workstreams: [
        {
          title: "AI-assisted development",
          period: "2026 – Present",
          color: "pink",
          summary: "Built AI tools and agents into my daily workflow to ship faster without lowering the bar on quality.",
          points: [
            "Started with GitHub Copilot and ChatGPT, then moved to Claude Code as my main development tool, with Codex reviewing pull requests.",
            "Used Claude Code to upgrade a production Shopify app to the latest API version, rebuilding its UI on Shopify's new components while keeping the look and behavior consistent. The work took a few days instead of several weeks.",
          ],
          skills: ["Claude Code", "Codex", "GitHub Copilot", "ChatGPT", "Shopify Polaris", "Shopify GraphQL Admin API"],
        },
        {
          title: "Shopify app development",
          period: "2024 – Present",
          color: "green",
          summary: "Primary developer for everything Shopify-related at Q90, including custom apps and a public App Store app.",
          points: [
            "Learned the Shopify app stack from scratch and now maintain custom apps for individual merchants as well as the public Medpaid HSA/FSA app.",
            "Keep apps current with Shopify's API versions and UI component changes.",
          ],
          skills: ["JavaScript", "React", "Remix", "Shopify Polaris", "Shopify GraphQL Admin API", "Liquid", "Git and GitHub"],
        },
        {
          title: "Client onboarding and platform testing",
          period: "2024 – Present",
          color: "cyan",
          summary: "Helped new clients get set up and tested the platform before releases.",
          points: [
            "Took part in onboarding new clients onto Q90's platforms, working directly with their teams.",
            "Tested platform features and releases.",
          ],
          skills: ["Client onboarding", "Client communication", "Platform testing"],
        },
        {
          title: "CIL Suite migrations",
          period: "2024 – Present",
          color: "yellow",
          summary: "Migrated 7+ Centers for Independent Living across the country into CIL Suite.",
          points: [
            "Each migration moves several thousand administrative records along with demographic and personal data for the people each center serves.",
            "Matched each center's existing data to the best fit in CIL Suite's structure, working directly with center staff.",
          ],
          skills: ["SQL", "MySQL", "Data migration", "Data mapping", "Client communication"],
        },
        {
          title: "CIL Suite development",
          period: "2023 – Present",
          color: "cyan",
          summary: "Feature updates and bug fixes for CIL Suite, case-management software for Centers for Independent Living.",
          points: [
            "Shipped updates to CIL Suite's LAMP-stack codebase as an intern, and still handle recurring feature and bug work.",
          ],
          skills: ["MySQL", "JavaScript", "HTML and CSS", "Git and GitHub"],
        },
        {
          title: "City government migrations for Caselle",
          period: "2023 – 2024",
          color: "yellow",
          summary: "Lead developer moving 10+ cities from legacy systems onto Caselle's platform.",
          points: [
            "Each migration carried tens of thousands of accounting and administrative records, and some reached the hundreds of thousands.",
            "Wrote the SQL scripts that transformed and mapped each city's legacy data to fit Caselle's structure.",
            "Worked directly with clients to decide how records should map when the old and new systems didn't line up.",
            "Became lead developer for the migration program, trained other developers on the process, and took on project management duties.",
          ],
          skills: ["SQL", "MySQL", "Data migration", "Data mapping", "Client communication", "Developer training", "Project coordination"],
        },
      ],
    },
    {
      company: "BYU–Idaho Housing Department",
      roles: [{ title: "Webmaster (part-time)", start: "Jun 2022", end: "Dec 2022" }],
      summary:
        "Converted the tool that builds reports from student housing survey data from PHP to Python, " +
        "and managed content for the university's housing web pages.",
      workstreams: [],
      skills: ["HTML and CSS"],
    },
    {
      company: "Aptive Environmental",
      roles: [{ title: "Data Engineer Intern", start: "Aug 2021", end: "Dec 2021" }],
      summary:
        "Full-time data engineering internship working in SQL and building visualizations and presentations in the Sigma BI tool.",
      workstreams: [],
      skills: ["SQL"],
    },
  ],

  /**
   * Projects, split into groups. Each group gets its own subheading.
   * A project's `kind` controls its layout:
   *  - "feature": icon, description, and link(s)
   *  - "packCollection": one card listing several Modrinth data packs
   *  - "channel": the YouTube card
   * Download counts load live from Modrinth using `modrinthSlugs`.
   * `fallbackDownloads` only shows if Modrinth can't be reached (last updated Dec 2026).
   */
  projectGroups: [
    {
      title: "Professional projects",
      projects: [
        {
          kind: "feature",
          title: "Medpaid HSA/FSA",
          where: "Shopify App Store",
          url: "https://apps.shopify.com/medpaid",
          linkLabel: "View on the Shopify App Store",
          color: "green",
          description:
            "A public Shopify app that lets health and wellness merchants qualify their products for HSA/FSA payment, " +
            "show eligibility badges, and give customers the paperwork to get reimbursed. I'm the primary developer at Q90.",
          skills: ["JavaScript", "React", "Remix", "Shopify Polaris", "Shopify GraphQL Admin API", "Claude Code"],
        },
      ],
    },
    {
      title: "Passion projects",
      projects: [
        {
          kind: "packCollection",
          title: "Minecraft data packs",
          where: "Modrinth",
          url: "https://modrinth.com/user/TacoSocks21",
          linkLabel: "See all my packs on Modrinth",
          color: "teal",
          description: "Data packs I've built and published for Minecraft, most of them for the Cobblemon mod.",
          skills: ["Minecraft data packs", "JSON", "Pixel art"],
          packs: [
            {
              title: "Cobblemon Spawn Filters",
              icon: "https://cdn.modrinth.com/data/uFifduFD/0f68948048176d0fa7ed7fee4ec58121ce9f1782.png",
              description:
                "Nine packs, one per Pokémon generation. Each limits natural spawns, including fishing, herds, habitats, " +
                "and Alphas, to its generation. Use one for a single-generation playthrough, or combine them for your own mix.",
              fallbackDownloads: 9912,
              // One link per generation. The slug doubles as the Modrinth ID for live download counts.
              links: [
                { label: "Gen 1: Kanto", slug: "cobblemon-spawn-filter-gen-1-kanto" },
                { label: "Gen 2: Johto", slug: "cobblemon-spawn-filter-gen-2-johto" },
                { label: "Gen 3: Hoenn", slug: "cobblemon-spawn-filter-gen-3-hoenn" },
                { label: "Gen 4: Sinnoh", slug: "cobblemon-spawn-filter-gen-4-sinnoh" },
                { label: "Gen 5: Unova", slug: "cobblemon-spawn-filter-gen-5-unova" },
                { label: "Gen 6: Kalos", slug: "cobblemon-spawn-filter-gen-6-kalos" },
                { label: "Gen 7: Alola", slug: "cobblemon-spawn-filter-gen-7-alola" },
                { label: "Gen 8: Galar", slug: "cobblemon-spawn-filter-gen-8-galar" },
                { label: "Gen 9: Paldea", slug: "cobblemon-spawn-filter-gen-9-paldea" },
              ],
            },
            {
              title: "Cobblemon Paintings",
              icon: "https://cdn.modrinth.com/data/DAp0jnl6/7813b054bf89cafe708c37466296d50dfbb8136e.png",
              description:
                "Pokémon-themed paintings drawn as my own pixel art, published as a data pack plus a matching resource pack.",
              fallbackDownloads: 2353,
              links: [
                { label: "Data pack", slug: "cobblemon-paintings-dp" },
                { label: "Resource pack", slug: "cobblemon-paintings-rp" },
              ],
            },
            {
              title: "Block, Paper, Scissors: Stairs & Slabs",
              icon: "https://cdn.modrinth.com/data/bk8N1vqL/751c475360ea7af62ce22c208bff173665e42be7.png",
              description:
                "Recipes that turn blocks, slabs, and stairs into each other in the 2×2 inventory crafting grid, so you don't need a crafting table.",
              fallbackDownloads: 59,
              links: [{ label: "Data pack", slug: "block-paper-scissors" }],
            },
          ],
        },
        {
          kind: "channel",
          title: "TacoSocks21 on YouTube",
          where: "YouTube",
          url: "https://www.youtube.com/@TacoSocks21",
          linkLabel: "Visit the channel",
          color: "pink",
          description: "My gaming channel, with videos built around the games I'm playing.",
          skills: ["Video production"],
        },
      ],
    },
  ],

  education: [
    {
      school: "Brigham Young University–Idaho",
      credential: "B.S. in Computer Science",
      end: "Dec 2022",
    },
  ],

  // Optional short lines shown under education (e.g. certifications). Leave empty to show none.
  extras: [],
};
