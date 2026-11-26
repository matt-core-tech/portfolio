/**
 * Skills Section Data
 * 
 * Technical domains grounded strictly in authentic implementations from
 * the 5 published computer science projects, verified academic coursework,
 * and professional experience.
 * 
 * Zero vanity proficiency percentages or arbitrary progress bars.
 */

export const skillsData = {
  marginalTag: "[SECTION 03 // TECHNICAL CAPABILITIES]",
  sectionTitle: "Technical Skills",
  headline: "Domain capabilities grounded in formal computer science, verifiable codebases, and production engineering practices.",

  domains: [
    {
      id: "languages",
      title: "Programming Languages",
      code: "DOM_01",
      description: "Languages used across core projects, algorithm implementations, and academic peer mentoring.",
      skills: [
        { name: "Python", context: "Primary language: Automata engine, ML predictor, Vector IR search, Magic Square solver, and GPA engine." },
        { name: "C++", context: "Academic peer mentoring, OOP architecture, memory management, and data structures tutoring." },
        { name: "C", context: "Low-level computing foundations, procedural systems design, and pointer arithmetic." },
        { name: "JavaScript (ES6+)", context: "Modern client-side engineering, component state management, and asynchronous DOM lifecycles." },
        { name: "HTML5 & CSS3", context: "Semantic document architecture, custom design token systems, and responsive layouts." }
      ]
    },
    {
      id: "foundations",
      title: "Computer Science Foundations",
      code: "DOM_02",
      description: "Formal theoretical principles implemented directly from scratch without third-party abstraction crutches.",
      skills: [
        { name: "Automata & Compiler Theory", context: "Thompson's ε-NFA construction, powerset subset construction, Hopcroft DFA minimization, and lexical analysis." },
        { name: "Information Retrieval & Vector Models", context: "TF-IDF weighting, inverted indexes, query tokenization, and vector cosine similarity scoring." },
        { name: "Data Structures & Algorithms", context: "State-transition graphs, disjoint sets, recursion, backtracking constraint solvers, and matrix algorithms." },
        { name: "Formal Verification & State Testing", context: "Equivalence partitioning, edge-case boundary testing, and state table verification." }
      ]
    },
    {
      id: "ai-ml",
      title: "Applied Machine Learning & Data",
      code: "DOM_03",
      description: "Supervised predictive modeling, feature engineering pipelines, and professional data labeling.",
      skills: [
        { name: "Scikit-Learn & Classical ML", context: "Random Forest Classifier, Logistic Regression, hyperparameter tuning, and cross-validation." },
        { name: "Feature Engineering & Imputation", context: "Numeric imputation, standard scaling, categorical one-hot encoding, and pipeline serialization." },
        { name: "Commercial Data Annotation", context: "Professional dataset annotation, labeling, quality assurance, and taxonomy structuring at YENDA." },
        { name: "Model Evaluation & Contextualization", context: "Precision, recall, F1-score, confusion matrix diagnostics, and baseline contextualization." }
      ]
    },
    {
      id: "systems-web",
      title: "Systems & Web Engineering",
      code: "DOM_04",
      description: "Web client architectures, REST backends, and operational computing systems.",
      skills: [
        { name: "React 18 & Component Design", context: "Stateful hooks, modular UI components, theme token switching, and accessible modal dialogs." },
        { name: "Vite & Modern Tooling", context: "Fast development compilation, production tree-shaking, and asset bundling." },
        { name: "Flask & RESTful Architecture", context: "Lightweight Python HTTP backends, API endpoints, and clean request-response serialization." },
        { name: "Linux / CLI & Shell Scripting", context: "Command-line execution, script automation, environment management, and process diagnostics." }
      ]
    },
    {
      id: "tools-devops",
      title: "Tools, Testing & CI/CD",
      code: "DOM_05",
      description: "Rigorous software engineering practices ensuring reproducibility, determinism, and code quality.",
      skills: [
        { name: "Git & Semantic Versioning", context: "Git discipline, clean atomic commit messages, feature branches, and GitHub remote workflows." },
        { name: "GitHub Actions CI/CD", context: "Automated continuous integration matrices testing across Ubuntu, macOS, and Windows runners." },
        { name: "Test Automation (Pytest & Unittest)", context: "Automated test suites covering algorithmic invariants, state transitions, and edge cases." },
        { name: "Desktop GUI (Tkinter)", context: "Cross-platform desktop user interfaces with responsive event loops and input validation." }
      ]
    }
  ],

  // Academic Mentorship & Certification Badges
  certifications: [
    {
      title: "Peer Academic Mentor",
      issuer: "Northrise University (Faculty of CS & IT)",
      detail: "Certified in C++, Algorithms & Data Structures, Compiler Construction, and Network Security & Firewalls."
    },
    {
      title: "Dean's List GPA Award",
      issuer: "Northrise University",
      detail: "Academic Excellence Recognition (3.53 GPA in Computer Science)."
    },
    {
      title: "Basic First Aid & Humanitarian Service",
      issuer: "Zambia Red Cross Society",
      detail: "Certified in emergency first aid response, community public health, and pandemic relief operations."
    }
  ]
};
