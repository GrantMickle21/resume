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
        "Started as an intern on CIL Suite and moved to full-time four months later. " +
        "Since then I've led data migrations, become the company's go-to developer for Shopify, " +
        "and worked directly with clients from onboarding through launch.",
      workstreams: [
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
          title: "Shopify app development",
          period: "2023 – Present",
          color: "green",
          summary: "Primary developer for everything Shopify-related at Q90, including custom apps and a public App Store app.",
          points: [
            "Learned the Shopify app stack from scratch and now maintain custom apps for individual merchants as well as the public Medpaid HSA/FSA app.",
            "Keep apps current with Shopify's API versions and UI component changes.",
          ],
          skills: ["JavaScript", "React", "Remix", "Shopify Polaris", "Shopify GraphQL Admin API", "Liquid", "Git and GitHub"],
        },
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
          title: "Client onboarding and platform testing",
          period: "2023 – Present",
          color: "cyan",
          summary: "Helped new clients get set up and tested the platform before releases.",
          points: [
            "Took part in onboarding new clients onto Q90's platforms, working directly with their teams.",
            "Tested platform features and releases.",
          ],
          skills: ["Client onboarding", "Client communication", "Platform testing"],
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
   * Projects. `kind` controls the layout:
   *  - "feature": a large row with a description and link
   *  - "packGrid": a set of related Modrinth projects shown as a grid
   *  - "channel": the YouTube card
   * `modrinthSlug` values are used to fetch live download counts.
   * `fallbackDownloads` is shown if Modrinth can't be reached (last updated Dec 2026).
   */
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
    {
      kind: "packGrid",
      title: "Cobblemon Spawn Filters",
      where: "Modrinth",
      url: "https://modrinth.com/user/TacoSocks21",
      color: "teal",
      description:
        "Nine data packs for the Cobblemon mod, one per Pokémon generation. Each limits natural spawns, including fishing, " +
        "herds, habitats, and Alphas, to its generation. Install one for a single-generation playthrough, or combine them to pick your own mix.",
      skills: ["Minecraft data packs", "JSON"],
      packs: [
        { label: "Gen 1: Kanto", modrinthSlug: "cobblemon-spawn-filter-gen-1-kanto", fallbackDownloads: 2134, icon: "https://cdn.modrinth.com/data/uFifduFD/0f68948048176d0fa7ed7fee4ec58121ce9f1782.png" },
        { label: "Gen 2: Johto", modrinthSlug: "cobblemon-spawn-filter-gen-2-johto", fallbackDownloads: 1350, icon: "https://cdn.modrinth.com/data/CK75CjPJ/76f22e56918bbe50beb16967275b7c9e069dd591.png" },
        { label: "Gen 3: Hoenn", modrinthSlug: "cobblemon-spawn-filter-gen-3-hoenn", fallbackDownloads: 1317, icon: "https://cdn.modrinth.com/data/uA5jnNAT/309def1c87753294fcb750f7468043cfe96807b8.png" },
        { label: "Gen 4: Sinnoh", modrinthSlug: "cobblemon-spawn-filter-gen-4-sinnoh", fallbackDownloads: 1099, icon: "https://cdn.modrinth.com/data/vjrQGk3P/9cbfd6e6844cda356c74aeccf71ea77bf14334c7.png" },
        { label: "Gen 5: Unova", modrinthSlug: "cobblemon-spawn-filter-gen-5-unova", fallbackDownloads: 918, icon: "https://cdn.modrinth.com/data/82ipSBcy/c31aa2b62461ffa14a803301b48ce2631b5b61c5.png" },
        { label: "Gen 6: Kalos", modrinthSlug: "cobblemon-spawn-filter-gen-6-kalos", fallbackDownloads: 832, icon: "https://cdn.modrinth.com/data/5h0JGIjC/1b91f5fa46888b81e3b77ab3accb04840f403637.png" },
        { label: "Gen 7: Alola", modrinthSlug: "cobblemon-spawn-filter-gen-7-alola", fallbackDownloads: 791, icon: "https://cdn.modrinth.com/data/rTx7fTZF/89f63210bd2befb044eff8f7a7e1cadbe3fcc628.png" },
        { label: "Gen 8: Galar", modrinthSlug: "cobblemon-spawn-filter-gen-8-galar", fallbackDownloads: 739, icon: "https://cdn.modrinth.com/data/RMQo9Ieu/d7ddd128537797109d4d0202f55ad9c941807560.png" },
        { label: "Gen 9: Paldea", modrinthSlug: "cobblemon-spawn-filter-gen-9-paldea", fallbackDownloads: 732, icon: "https://cdn.modrinth.com/data/57JGoN7j/3b7a97d271864afeb45f870b27ae275de2ccc8ff.png" },
      ],
    },
    {
      kind: "feature",
      title: "Cobblemon Paintings",
      where: "Modrinth",
      url: "https://modrinth.com/project/cobblemon-paintings-dp",
      linkLabel: "Get the data pack",
      secondaryUrl: "https://modrinth.com/project/cobblemon-paintings-rp",
      secondaryLabel: "Get the resource pack",
      color: "teal",
      icon: "https://cdn.modrinth.com/data/DAp0jnl6/7813b054bf89cafe708c37466296d50dfbb8136e.png",
      modrinthSlugs: ["cobblemon-paintings-dp", "cobblemon-paintings-rp"],
      fallbackDownloads: 2353,
      description:
        "Pokémon-themed paintings for a Cobblemon playthrough, drawn as my own pixel art. " +
        "Published as a data pack that adds the paintings and a resource pack that supplies the art.",
      skills: ["Minecraft data packs", "JSON", "Pixel art"],
    },
    {
      kind: "feature",
      title: "Block, Paper, Scissors: Stairs & Slabs",
      where: "Modrinth",
      url: "https://modrinth.com/project/block-paper-scissors",
      linkLabel: "Get the data pack",
      color: "teal",
      icon: "https://cdn.modrinth.com/data/bk8N1vqL/751c475360ea7af62ce22c208bff173665e42be7.png",
      modrinthSlugs: ["block-paper-scissors"],
      fallbackDownloads: 59,
      description:
        "Custom recipes that turn blocks, slabs, and stairs into each other in the 2×2 inventory crafting grid, so you don't need a crafting table.",
      skills: ["Minecraft data packs", "JSON"],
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

  education: [
    {
      school: "Brigham Young University–Idaho",
      credential: "B.S. in Computer Science",
      end: "Dec 2022",
    },
  ],

  // Short extra lines shown beside education.
  extras: ["Eagle Scout. Led and trained the volunteers on my Eagle project."],
};
