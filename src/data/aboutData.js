/**
 * About Section Data
 * 
 * Centralized data store for biographical and intellectual background.
 * Verified details reflect Mathews Chishimba's academic progression at Northrise University.
 */
export const aboutData = {
  marginalTag: "[SECTION 02 // INTELLECTUAL BACKGROUND]",
  sectionTitle: "About",
  headline: "A first-principles perspective on software engineering, formal computation, and applied problem-solving.",

  // Academic Identity
  academic: {
    degree: "B.Sc. in Computer Science",
    institution: "Northrise University",
    standing: "4th-Year Undergraduate & Peer Academic Mentor",
    gpa: "3.53 / 4.00 (Dean's List Award)",
    expectedGraduation: "Expected June 2026",
    coreFocus: [
      "Automata, Grammars & Compiler Theory",
      "Applied Machine Learning & Vector Search",
      "Data Structures & Algorithmic Optimization",
      "Systems Engineering & Web Platforms"
    ],
    honors: [
      {
        title: "Dean's List GPA Award",
        detail: "Awarded in 3rd Year at Northrise University for academic excellence (Cumulative GPA: 3.53)."
      },
      {
        title: "Peer Academic Mentor",
        detail: "Appointed to mentor undergraduates in OOP C++, Compiler Theory & Design, and Network Security & Firewalls."
      }
    ]
  },

  // Narrative Blocks
  narrative: [
    {
      id: "journey",
      subtitle: "The Journey Into Computing",
      content:
        "My introduction to computer science began with curiosity about how software translates abstract mathematics and formal grammars into concrete computational outcomes. Through my academic progression at Northrise University, that curiosity matured from writing standalone scripts into reasoning about complete systems: understanding the trade-offs between memory footprints, state machine complexity, vector space search models, and client responsiveness."
    },
    {
      id: "philosophy",
      subtitle: "How I Approach Engineering Problems",
      content:
        "I approach problems by decomposing them to their fundamental operational constraints rather than reaching immediately for ephemeral abstractions. Whether building an NFA-to-DFA subset construction engine, optimizing vector space document retrieval, or engineering clean React web clients, I prioritize mathematical clarity, deterministic behavior, and resilience under edge conditions. The best solutions are often the simplest architectures that solve the problem with zero unnecessary complexity."
    }
  ],

  // Current Explorations
  explorations: [
    {
      domain: "Automata & Compiler Construction",
      detail: "Investigating Thompson's epsilon-NFA construction, powerset determinization, and Hopcroft's partition-refinement algorithm for state minimization."
    },
    {
      domain: "Information Retrieval & Vector Models",
      detail: "Exploring TF-IDF term weighting, inverted indexing, sublinear cosine similarity retrieval, and lexical ranking algorithms for catalog search."
    },
    {
      domain: "Applied Machine Learning & Contextualized AI",
      detail: "Evaluating predictive classification models (Random Forest, Logistic Regression), feature imputation robustness, and supervised data annotation pipelines."
    }
  ],

  // Authentic Personal Dimensions
  personalNote: {
    title: "Beyond the Terminal",
    content:
      "Outside systems architecture and algorithms, I actively read existential and classical philosophy—including the writings of Marcus Aurelius, Franz Kafka, Fyodor Dostoevsky, and Immanuel Kant. I also stay active on the court through basketball, football, and volleyball, and serve as a certified first aid volunteer with the Zambia Red Cross Society."
  }
};
