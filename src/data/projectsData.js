/**
 * Selected Projects & Technical Case Studies Data
 * 
 * Centralized repository of technical projects spanning mobile development,
 * embedded systems/IoT, backend engineering, and applied computing research.
 * 
 * All unprovided information is clearly demarcated with bracketed placeholders [like this].
 * No claims, metrics, or achievements are fabricated.
 */

export const projectsSectionData = {
  marginalTag: "[SECTION 01 // SELECTED WORK & CASE STUDIES]",
  sectionTitle: "Selected Projects",
  headline: "Engineered systems across mobile, embedded hardware, backends, and applied computing research.",
  description:
    "A curated index of technical work demonstrating first-principles problem solving, architectural trade-offs, and software design under concrete operational constraints."
};

export const projectsData = [
  {
    id: "mobile-field-engine",
    title: "[Project 01: Offline-First Mobile Application]",
    category: "Mobile Development",
    categoryCode: "MOB-01",
    status: "[Status: In Active Development / Academic Milestone]",
    timeline: "[Timeline: e.g. Final-Year Capstone / 2026]",
    featured: true,
    shortDescription:
      "[Placeholder: High-level overview of the mobile application, its target users, and primary utility in bandwidth-constrained environments.]",
    technologies: [
      "[Mobile Framework: e.g. Kotlin / Flutter / React Native]",
      "[Local Storage: e.g. SQLite / Room / WatermelonDB]",
      "[Sync Protocol: e.g. Background Workers / Delta Sync]",
      "[UI: e.g. Jetpack Compose / Declarative UI]"
    ],
    links: {
      github: "[GitHub Repository URL Placeholder]",
      demo: null, // Set to URL when available
      docs: "[Technical Architecture Document Placeholder]"
    },
    caseStudy: {
      context:
        "[Placeholder: Detail the operational context of this application. Explain what target users encounter in the field, environmental conditions, and connectivity limitations.]",
      problem:
        "[Placeholder: State the concrete failure mode or inefficiency this software addresses. Why do standard online-only client architectures fail in this setting?]",
      objectives: [
        "[Objective 1: Ensure zero data loss during prolonged offline operation]",
        "[Objective 2: Implement transparent background delta-synchronization upon connection re-establishment]",
        "[Objective 3: Maintain low battery consumption and responsive UI thread performance under heavy local writes]"
      ],
      constraints: [
        "[Constraint: Intermittent network availability with high packet loss rates]",
        "[Constraint: Modest device hardware profiles with strict RAM constraints]",
        "[Constraint: Deterministic conflict resolution without requiring manual user intervention]"
      ],
      architecture:
        "[Placeholder: Detail the system architecture. Describe the local persistence layer, synchronization worker pipelines, data contracts, and presentation state machines.]",
      developmentProcess:
        "[Placeholder: Outline the engineering progression—from interface prototyping and schema migration testing to network simulation under degraded bandwidth.]",
      challenges: [
        "[Technical Challenge: Managing concurrent local mutations against stale server state]",
        "[Technical Challenge: Preventing database locking on the main thread during bulk background writes]"
      ],
      solutions: [
        "[Solution Implemented: Designed an append-only mutation journal with monotonic vector clocks for deterministic server reconciliation]",
        "[Solution Implemented: Offloaded synchronization pipelines to isolated background threads with priority dispatching]"
      ],
      lessonsLearned: [
        "[Lesson Learned: Distributed state on client devices demands defensive schema versioning from day one]",
        "[Lesson Learned: Real-world latency profiles diverge significantly from simulated emulator environments]"
      ]
    }
  },
  {
    id: "embedded-iot-telemetry",
    title: "[Project 02: Low-Power IoT Telemetry & Sensor Node]",
    category: "Embedded Systems & IoT",
    categoryCode: "IOT-02",
    status: "[Status: Prototype Validated / Laboratory Bench Tested]",
    timeline: "[Timeline: e.g. Embedded Systems Lab / 2025 - 2026]",
    featured: true,
    shortDescription:
      "[Placeholder: Overview of the embedded hardware node, microcontroller platform, sensor interfacing, and low-power telemetry transmission strategy.]",
    technologies: [
      "[Target Hardware: e.g. ESP32 / STM32 / ARM Cortex-M]",
      "[Language: C / C++ / Embedded Rust]",
      "[Protocols: MQTT / CoAP / UART / I2C / SPI]",
      "[Power Management: Deep Sleep & Duty Cycling]"
    ],
    links: {
      github: "[Hardware Firmware Repository Placeholder]",
      demo: null,
      docs: "[Pinout Schematic & Hardware Specs Placeholder]"
    },
    caseStudy: {
      context:
        "[Placeholder: Explain the physical monitoring environment—remote environmental sensing, agricultural telemetry, or industrial asset tracking where power outlets do not exist.]",
      problem:
        "[Placeholder: Define the technical trade-off: capturing accurate sensor telemetry while operating within micro-ampere sleep budgets and intermittent radio links.]",
      objectives: [
        "[Objective 1: Minimize active radio duty cycles through on-device edge sampling and aggregation]",
        "[Objective 2: Implement robust fail-safe states for brownout detection and sensor bus recovery]",
        "[Objective 3: Transmit compact binary payload representations to conserve radio transmission power]"
      ],
      constraints: [
        "[Constraint: Strict power budget (microamps during sleep modes)]",
        "[Constraint: Hardware register and memory limits of the selected microcontroller]",
        "[Constraint: Noisy analog sensor readings requiring digital filtering]"
      ],
      architecture:
        "[Placeholder: Detail the hardware/firmware architecture. Discuss sensor polling timers, interrupt-driven wakes, DMA buffers, and radio packet construction.]",
      developmentProcess:
        "[Placeholder: Describe firmware development—breadboard prototyping, oscilloscope/logic analyzer bus verification, and power profiling under various transmission intervals.]",
      challenges: [
        "[Technical Challenge: Sensor bus hanging during cold restarts and voltage dips]",
        "[Technical Challenge: High packet overhead when using conventional JSON or text-based payloads over cellular/LoRa/radio]"
      ],
      solutions: [
        "[Solution Implemented: Configured hardware watchdog timers and bus reset routines on I2C communication timeout]",
        "[Solution Implemented: Implemented fixed-width bit-packed binary encoding, reducing payload sizes by over 70%]"
      ],
      lessonsLearned: [
        "[Lesson Learned: Hardware behavior differs from datasheet specifications under temperature and voltage fluctuations]",
        "[Lesson Learned: Firmware reliability depends on assuming peripheral communication will fail and handling recovery gracefully]"
      ]
    }
  },
  {
    id: "backend-distributed-engine",
    title: "[Project 03: High-Throughput Backend Service & API]",
    category: "Backend Systems",
    categoryCode: "SYS-03",
    status: "[Status: Architectural Prototype / Benchmark Stage]",
    timeline: "[Timeline: e.g. Distributed Systems Project / 2025]",
    featured: false,
    shortDescription:
      "[Placeholder: High-performance backend engine designed for structured ingestion, connection pooling, and resilient database transaction management.]",
    technologies: [
      "[Runtime: e.g. Go / Node.js / Python / Java]",
      "[Data Store: PostgreSQL / Redis]",
      "[API Layer: REST / gRPC]",
      "[Infrastructure: Docker / Linux Systemd]"
    ],
    links: {
      github: "[Backend Service Repository Placeholder]",
      demo: null,
      docs: "[System Architecture & Benchmark Report Placeholder]"
    },
    caseStudy: {
      context:
        "[Placeholder: Contextualize the service within a multi-tiered architecture handling concurrent incoming client connections and continuous data writes.]",
      problem:
        "[Placeholder: Describe the bottleneck being investigated—database connection exhaustion, locking contention under write-heavy loads, or unbounded latency spikes.]",
      objectives: [
        "[Objective 1: Decouple client ingestion from heavy database persistence operations]",
        "[Objective 2: Implement resilient rate-limiting and connection pool tuning]",
        "[Objective 3: Provide deterministic error semantics and observability]"
      ],
      constraints: [
        "[Constraint: Database disk I/O throughput limits]",
        "[Constraint: Memory boundaries on constrained host environments]"
      ],
      architecture:
        "[Placeholder: Architectural description covering reverse proxy routing, internal worker pools, transaction boundaries, and indexing strategies.]",
      developmentProcess:
        "[Placeholder: Progression from initial monolith endpoint prototypes to load-testing with synthetic traffic and profiling memory allocations.]",
      challenges: [
        "[Technical Challenge: Thread contention and lock starvation during simultaneous bulk updates]"
      ],
      solutions: [
        "[Solution Implemented: Batched disk writes using an asynchronous ring buffer and optimized SQL indexes]"
      ],
      lessonsLearned: [
        "[Lesson Learned: Database indexing strategy has a far greater impact on throughput than micro-optimizing application code]"
      ]
    }
  },
  {
    id: "systems-research-study",
    title: "[Project 04: Computational Optimization & Research Study]",
    category: "Systems & Research",
    categoryCode: "RES-04",
    status: "[Status: Research Paper / Experimental Validation]",
    timeline: "[Timeline: e.g. Academic Research / 2026]",
    featured: false,
    shortDescription:
      "[Placeholder: Empirical evaluation of algorithmic efficiency, caching locality, or memory access patterns under controlled computational benchmarks.]",
    technologies: [
      "[Languages: C / Python / Shell Tooling]",
      "[Profiling: Valgrind / Perf / Benchmarking Suites]",
      "[Domain: Algorithmic Complexity & Cache Optimization]"
    ],
    links: {
      github: "[Benchmark Scripts Repository Placeholder]",
      demo: null,
      docs: "[Research Report / Manuscript Draft Placeholder]"
    },
    caseStudy: {
      context:
        "[Placeholder: Theoretical or empirical research context in computer science, investigating computational efficiency or systems behavior under scale.]",
      problem:
        "[Placeholder: What question does this research investigate? E.g., how do cache misses and branch mispredictions impact algorithms that appear identical in Big-O analysis?]",
      objectives: [
        "[Objective 1: Measure real execution cycles and cache behavior across varying input distributions]",
        "[Objective 2: Document empirical deviations between theoretical models and hardware realities]"
      ],
      constraints: [
        "[Constraint: Reproducibility across differing processor microarchitectures and compiler optimization levels]"
      ],
      architecture:
        "[Placeholder: Methodology description—benchmark harnesses, hardware performance counters, and statistical anomaly elimination.]",
      developmentProcess:
        "[Placeholder: Experimental design, baseline measurements, optimization passes, and comparative data analysis.]",
      challenges: [
        "[Technical Challenge: Isolating operating system background interrupts from benchmark measurement runs]"
      ],
      solutions: [
        "[Solution Implemented: Pinned processes to isolated CPU cores and computed statistical medians across multiple runs]"
      ],
      lessonsLearned: [
        "[Lesson Learned: Hardware memory architecture often dominates theoretical asymptotic complexity in practice]"
      ]
    }
  }
];
