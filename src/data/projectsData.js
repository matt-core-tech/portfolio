/**
 * Selected Projects & Technical Case Studies Data
 * 
 * Centralized repository of five verified Computer Science projects spanning
 * Information Retrieval, Applied Machine Learning, Automata Theory, and C++ Systems.
 * 
 * All project metrics, algorithms, and limitations reflect genuine verified implementations.
 * No claims, metrics, or achievements are fabricated.
 */

export const projectsSectionData = {
  marginalTag: "[SECTION 01 // SELECTED WORK & CASE STUDIES]",
  sectionTitle: "Selected Projects",
  headline: "Engineered systems across Information Retrieval, Applied Machine Learning, Automata Theory, and C++ Systems.",
  description:
    "A curated index of five verified Computer Science projects demonstrating first-principles problem solving, architectural trade-offs, and software design under concrete operational constraints."
};

export const projectsData = [
  {
    id: "library-search-engine",
    title: "Library Search & Information Retrieval System",
    category: "Information Retrieval",
    categoryCode: "IR-01",
    status: "Open Source // Tested",
    timeline: "Applied IR Milestone / 2026",
    featured: true,
    shortDescription:
      "Full-text document discovery engine implementing vector space text modeling with TF-IDF term weighting and high-dimensional cosine similarity ranking.",
    technologies: [
      "Python 3.10+",
      "Flask 3.x",
      "scikit-learn",
      "TF-IDF Vector Space",
      "Jinja2 / CSS3"
    ],
    links: {
      github: "https://github.com/matt-core-tech/northrise-library-search",
      demo: null,
      docs: null
    },
    caseStudy: {
      context:
        "Academic collections and technical libraries require fast, relevance-ranked discovery across lecture notes, algorithmic references, and research documents. Traditional substring or grep-based lookups cannot evaluate term importance across multi-document collections or produce ranked results.",
      problem:
        "Basic keyword matching fails to score relevance, lacks document-frequency normalization, and cannot distinguish informative domain terms from common English stop words. Furthermore, document collections evolve dynamically and require safe upload and instant indexing.",
      objectives: [
        "Implement an algebraic Vector Space Model (VSM) using TF-IDF feature extraction with English stop-word filtering",
        "Rank document relevance dynamically using high-dimensional cosine similarity scoring (0.0 to 1.0)",
        "Provide automatic corpus auto-indexing on application launch across departmental and technical lecture notes",
        "Support real-time .txt document uploads with strict filename sanitization and instant index expansion"
      ],
      constraints: [
        "Restricted strictly to plain text (.txt) documents; binary document formats (PDF, DOCX) are outside scope",
        "In-memory document index without persistent database backends",
        "Must prevent path traversal attacks during user file uploads"
      ],
      architecture:
        "Flask web server with root-relative path resolution. On startup, load_existing_documents() scans the documents directory, parses text, and assigns categories based on filename conventions. Upon query, TfidfVectorizer fits the filtered corpus and incoming query into sparse vectors, and cosine_similarity() computes relevance scores in descending order.",
      developmentProcess:
        "Developed originally as an algorithmic prototype, then refactored for production web deployment: added startup corpus loading, fixed duplicate form markup, secured file upload routines with secure_filename, and established a 12-test automated suite.",
      challenges: [
        "Queries consisting solely of English stop words (e.g. 'the and or') causing vocabulary exhaustion exceptions in scikit-learn",
        "Preventing path traversal and arbitrary code execution when allowing arbitrary document uploads"
      ],
      solutions: [
        "Wrapped TF-IDF transformation in exception handling to return empty result sets gracefully when vocabulary is empty",
        "Enforced ALLOWED_EXTENSIONS = {'txt'} and sanitized incoming filenames using werkzeug.utils.secure_filename"
      ],
      lessonsLearned: [
        "Mathematical relevance ranking (TF-IDF + Cosine Similarity) dramatically outperforms boolean substring search for unstructured notes",
        "Dynamic corpus loading on startup ensures zero-configuration portability across environments"
      ]
    }
  },
  {
    id: "student-performance-predictor",
    title: "Student Academic Performance Predictor & Advisory System",
    category: "Machine Learning",
    categoryCode: "ML-02",
    status: "Prototype Validated // Tested",
    timeline: "Applied ML Milestone / 2026",
    featured: true,
    shortDescription:
      "Soft-voting ensemble machine learning model and desktop application that identifies academic risk indicators and generates actionable, rule-based intervention advice.",
    technologies: [
      "Python 3.8+",
      "scikit-learn",
      "Random Forest",
      "Gradient Boosting",
      "pandas / NumPy",
      "Tkinter"
    ],
    links: {
      github: "https://github.com/matt-core-tech/student-performance-predictor",
      demo: null,
      docs: null
    },
    caseStudy: {
      context:
        "Academic advisors need early indicators to support students facing course failure. Traditional predictive models produce isolated probability numbers without actionable guidance, and real-world student data is bound by strict privacy restrictions.",
      problem:
        "Classifiers often operate as opaque black boxes without prescriptive interventions. Furthermore, training initial models requires generating realistic, synthetic student profiles without exposing sensitive real-world records.",
      objectives: [
        "Engineer a soft-voting ensemble combining Random Forest and Gradient Boosting classifiers",
        "Construct a transparent rule-based advisory engine mapping attendance, assignments, and extracurriculars to constructive guidance",
        "Generate a balanced, programmatically controlled 300-record synthetic student dataset",
        "Build an interactive desktop GUI using Tkinter with audit logging to CSV"
      ],
      constraints: [
        "Trained and evaluated entirely on synthetic data (student_data.csv); real-world validation on actual student populations remains untested",
        "Feature space scoped to 7 observable academic and behavioral indicators",
        "Model evaluation metric: 95% accuracy reported specifically on held-out synthetic test split"
      ],
      architecture:
        "Preprocessing pipeline combining one-hot categorical encoding, SelectKBest (ANOVA F-value) feature selection, and StandardScaler. The classifier uses a VotingClassifier with soft voting between a hyperparameter-tuned RandomForestClassifier and GradientBoostingClassifier. Predictions feed into a rule-based advisory engine that logs to predictions_feedback.csv.",
      developmentProcess:
        "Iterated from synthetic data generation to model training and hyperparameter tuning. Diagnosed and resolved class imbalance in synthetic generation, retrained the ensemble, serialized with joblib, and verified via a 6-test suite.",
      challenges: [
        "Initial synthetic distribution produced zero fail instances, causing undefined test recall and cross-validation warnings",
        "Pickled model deserialization failure (_loss module missing) due to scikit-learn version differences"
      ],
      solutions: [
        "Adjusted feature sampling bounds in student_data_generator.py to yield a balanced 69% pass / 31% fail distribution",
        "Retrained and serialized model and scaler artifacts cleanly under modern scikit-learn"
      ],
      lessonsLearned: [
        "Synthetic data generation requires rigorous distribution verification to avoid subtle class imbalances",
        "Actionable recommendations provide far higher utility to advisors than raw probability scores alone"
      ]
    }
  },
  {
    id: "regex-to-minimized-dfa",
    title: "Regular Expression to Minimized DFA Engine",
    category: "Automata & Theory",
    categoryCode: "AUT-03",
    status: "Open Source // Tested",
    timeline: "Theoretical CS Milestone / 2026",
    featured: false,
    shortDescription:
      "Pure Python automata theory compiler translating regular expressions into canonical minimal DFAs via Dijkstra's Shunting-Yard, Thompson's construction, and Hopcroft's minimization.",
    technologies: [
      "Python 3.8+",
      "Automata Theory",
      "Thompson's Construction",
      "Hopcroft's Algorithm",
      "Zero Dependencies"
    ],
    links: {
      github: "https://github.com/matt-core-tech/regex-to-minimized-dfa",
      demo: null,
      docs: null
    },
    caseStudy: {
      context:
        "Formal language theory and compiler lexical analysis rely on deterministic finite automata (DFAs) for linear-time string matching without backtracking. Translating human-readable regular expressions into minimal state machines requires a rigorous multi-stage compiler pipeline.",
      problem:
        "Regular expressions cannot be directly simulated without exponential state explosions or backtracking. Compiling them requires explicit concatenation insertion, precedence-aware parsing, epsilon-NFA conversion, determinization, and state minimization.",
      objectives: [
        "Implement an end-to-end automata pipeline from infix regular expressions to minimized DFAs with zero third-party dependencies",
        "Support standard operators: Kleene star (*), one-or-more (+), optional (?), alternation (|), and grouping (())",
        "Construct NFAs with epsilon-transitions via Thompson's Construction",
        "Convert NFA to DFA via subset construction and minimize states using Hopcroft's O(s * n log n) partition refinement"
      ],
      constraints: [
        "Grammar scoped to alphanumeric alphabet ([a-zA-Z0-9]); backslash character classes and backreferences are excluded",
        "Whitespace in regular expressions is not permitted by design"
      ],
      architecture:
        "Modular six-stage transformation: explicit concatenation insertion -> Dijkstra's Shunting-Yard infix-to-postfix parser -> Thompson's NFA construction -> subset construction with epsilon-closure -> Hopcroft's partition refinement minimization -> transition table execution simulator.",
      developmentProcess:
        "Modularized the original monolithic script into automata.py (engine core) and main.py (CLI REPL), added terminal Unicode-safe formatting for cross-platform terminals, and implemented a 16-test unit suite.",
      challenges: [
        "Correctly distinguishing implicit concatenation from literal characters without an explicit grammar lexer",
        "Handling epsilon-closure recursion cycles without falling into infinite state expansion"
      ],
      solutions: [
        "Implemented an explicit concatenation preprocessor that injects dot operators between adjacent literals and grouping symbols",
        "Computed epsilon-closures using iterative breadth-first set accumulation"
      ],
      lessonsLearned: [
        "Hopcroft's partition refinement guarantees the unique canonical minimal DFA for any regular language",
        "Adhering to zero-dependency standard library design yields maximum educational clarity and portability"
      ]
    }
  },
  {
    id: "magic-square-puzzle",
    title: "3x3 Magic Square Combinatorial Puzzle",
    category: "C++ Systems",
    categoryCode: "SYS-04",
    status: "CI Verified // Multi-Platform",
    timeline: "Systems & Algorithms Milestone / 2026",
    featured: false,
    shortDescription:
      "Interactive C++11 console game modeling a 3x3 combinatorial grid puzzle where players place unique numbers 1–9 to satisfy the magic constant of 15 across all rows, columns, and diagonals.",
    technologies: [
      "C++11",
      "Standard Library",
      "Combinatorial Logic",
      "Stream Validation",
      "GitHub Actions CI"
    ],
    links: {
      github: "https://github.com/matt-core-tech/magic-square-puzzle",
      demo: null,
      docs: null
    },
    caseStudy: {
      context:
        "Classic combinatorial constraint-satisfaction puzzle where an n x n matrix must have equal row, column, and diagonal sums (M = 15 for n = 3). Developing interactive console games requires strict input hardening against stream failures.",
      problem:
        "Interactive terminal games frequently crash or enter infinite loops when users enter non-numeric characters, duplicate numbers, or close the input stream unexpectedly.",
      objectives: [
        "Implement an interactive 3x3 terminal puzzle verifying unique numbers 1–9 and magic sum 15",
        "Validate move legality: coordinate range (1–3), number bounds (1–9), cell occupancy, and number uniqueness",
        "Implement an automatic board reset when all 9 cells are filled without satisfying the magic square condition",
        "Ensure robust stream handling with graceful EOF termination and buffer clearing"
      ],
      constraints: [
        "Scoped specifically to 3 x 3 grid dimensions and standard numbers 1–9",
        "Single-move backtracking (no in-game undo); state resets upon full-board failure"
      ],
      architecture:
        "Console state machine maintaining a 2D vector (3x3) and a boolean tracking array (10 elements). After every valid move, isMagicSquare() validates 3 row sums, 3 column sums, and 2 diagonal sums. Multi-platform CI builds on Ubuntu (GCC) and Windows (MSVC).",
      developmentProcess:
        "Recovered and sanitized ASS.cpp into main.cpp, added missing <limits> header, implemented cin.eof() stream termination, wrote an automated 12-test rule suite, and configured hosted GitHub Actions CI.",
      challenges: [
        "Missing standard <limits> header causing compilation failures on strict ISO toolchains",
        "Stream exhaustion (EOF) on piped inputs causing infinite retry loops"
      ],
      solutions: [
        "Explicitly included <limits> alongside <iostream>, <vector>, and <algorithm>",
        "Added cin.eof() guards across all extraction loops, terminating cleanly with exit code 0"
      ],
      lessonsLearned: [
        "Defensive stream input handling is essential for non-trivial interactive CLI applications",
        "Automated multi-platform CI catches compiler-specific header differences before deployment"
      ]
    }
  },
  {
    id: "ca-gpa-calculator",
    title: "Continuous Assessment (CA) & GPA Calculator",
    category: "C++ Systems",
    categoryCode: "SYS-05",
    status: "CI Verified // Multi-Platform",
    timeline: "Academic Systems Milestone / 2026",
    featured: false,
    shortDescription:
      "Interactive C++11 academic evaluation tool computing multi-track continuous assessment (CA) weightings, summative course percentages, and cumulative GPA under a standard 4.33 collegiate grading scale.",
    technologies: [
      "C++11",
      "Object-Oriented Design",
      "Academic Systems",
      "Memory Management",
      "GitHub Actions CI"
    ],
    links: {
      github: "https://github.com/matt-core-tech/ca-gpa-calculator",
      demo: null,
      docs: null
    },
    caseStudy: {
      context:
        "Collegiate academic evaluation combines semester-long Continuous Assessment (CA) with a summative Final Examination. Coursework weights differ between courses with mid-semester examinations (50% CA) and courses without (35% CA).",
      problem:
        "Students and advisors need an accurate tool to compute weighted CA marks and cumulative GPA. The recovered code contained a double-weighting bug that halved CA contributions, artificially capping the maximum possible score at 75% and making top GPAs (4.00/4.33) unreachable.",
      objectives: [
        "Implement dual assessment structures: Mid-Semester Track (50% CA + 50% Exam) and Coursework Track (35% CA + 65% Exam)",
        "Correct the double-weighting calculation bug so that scores accurately reach the full 0%–100% range",
        "Convert final unweighted arithmetic mean course percentages to a standardized 4.33 collegiate GPA scale",
        "Replace non-standard C99 variable-length arrays with standard ISO C++ std::vector<Course>"
      ],
      constraints: [
        "In the non-mid-semester track, the 65% final examination weighting is an engineering assumption based on the unallocated balance (35% + 65% = 100%)",
        "Courses are evaluated with equal weight; credit-hour weighting is not currently factored"
      ],
      architecture:
        "Object-oriented structure featuring Student (demographics) and Course (assessment tracking and calculations). Robust helper functions (readScore, readPositiveInt, readBoolean, readString) sanitize all terminal inputs. Multi-platform CI verifies GCC and MSVC compilation.",
      developmentProcess:
        "Audited original calculation math, identified the double-weighting flaw, refactored VLA to std::vector<Course>, added robust bounds checking, wrote a 9-test unit suite, and configured cross-platform GitHub Actions CI.",
      challenges: [
        "Non-standard C99 variable-length array (Course courses[numberOfCourses]) rejected by MSVC compiler (C2057 / C2466)",
        "Double-weighting bug multiplying pre-weighted 50-mark CA by 0.5 again, preventing GPA 4.0 or 4.33"
      ],
      solutions: [
        "Replaced VLA with standard ISO C++ std::vector<Course> courses(numberOfCourses)",
        "Corrected final formula to finalScore = caScore + (finalExam * 0.50) for mid-semester track and caScore + (finalExam * 0.65) for non-mid-semester track"
      ],
      lessonsLearned: [
        "Mathematical formulation errors in code can silently distort real-world outcomes if not verified against boundary extremes",
        "Adhering to standard ISO C++ containers ensures zero-friction cross-platform compilation across GCC, Clang, and MSVC"
      ]
    }
  }
];
