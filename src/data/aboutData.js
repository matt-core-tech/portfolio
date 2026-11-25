/**
 * About Section Data
 * 
 * Centralized data store for biographical and intellectual background.
 * Placeholders are clearly marked with brackets [like this] for easy customization.
 */
export const aboutData = {
  marginalTag: "[SECTION 02 // INTELLECTUAL BACKGROUND]",
  sectionTitle: "About",
  headline: "A first-principles perspective on software engineering, systems design, and applied problem-solving.",

  // Academic Identity (Placeholders to be filled with your verified details)
  academic: {
    degree: "[Degree Title, e.g. B.Sc. in Computer Science]",
    institution: "[Institution / University Name]",
    standing: "Final-Year Undergraduate",
    expectedGraduation: "[Expected Graduation Year, e.g. 2026 / 2027]",
    coreFocus: [
      "Distributed Systems & Backends",
      "Embedded Systems & IoT Telemetry",
      "Mobile Architecture & Ergonomics",
      "Applied Algorithmic Research"
    ]
  },

  // Narrative Blocks
  narrative: [
    {
      id: "journey",
      subtitle: "The Journey Into Computing",
      content:
        "My introduction to computer science began with curiosity about how software translates abstract mathematics into concrete physical outcomes. Through my academic progression, that curiosity matured from writing standalone scripts into reasoning about complete systems: understanding the trade-offs between memory footprints, network latencies, database consistency models, and client responsiveness."
    },
    {
      id: "philosophy",
      subtitle: "How I Approach Engineering Problems",
      content:
        "I approach problems by decomposing them to their fundamental operational constraints rather than reaching immediately for popular frameworks. Whether writing firmware for an IoT sensor or designing a backend schema, I prioritize clarity, deterministic behavior, and resilience under edge conditions. The best solutions are often the simplest architectures that solve the problem with zero unnecessary complexity."
    }
  ],

  // Current Explorations (Active technical areas you are currently reading or experimenting with)
  explorations: [
    {
      domain: "Embedded & Edge Systems",
      detail: "Exploring intermittent network telemetry, power-conscious transmission protocols, and real-time microcontroller constraints."
    },
    {
      domain: "Offline-First Mobile Architecture",
      detail: "Investigating robust local database caching, background sync pipelines, and predictable conflict handling on mobile clients."
    },
    {
      domain: "Backend Concurrency & Reliability",
      detail: "Analyzing transaction isolation levels, connection pooling behavior under load, and fault-tolerant message handling."
    }
  ],

  // Personal Dimensions (Authentic, non-corporate personal interests)
  personalNote: {
    title: "Beyond the Terminal",
    content:
      "[Placeholder: Add 2-3 genuine personal interests or hobbies here, e.g., reading technical history, long-distance running, mechanical tinkering, music, or photography. Avoid generic corporate phrasing.]"
  }
};
