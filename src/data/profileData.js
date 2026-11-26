/**
 * Profile & Personal Identity Data
 * 
 * Verified identity, contact channels, and core navigation structure.
 */
export const profileData = {
  // Identity & Core Information
  name: "Mathews Chishimba",
  shortName: "Mathews",
  role: "Computer Science Student & Software Engineer",
  focus: "Systems, Formal Automata & Applied Software Engineering",
  availabilityStatus: "Available for Software Engineering & Research Roles (2026/2027)",
  location: "Ndola / Kitwe, Zambia",

  // Hero Section Statements
  heroTitle: "Building software with algorithmic rigor, system restraint, and practical purpose.",
  heroSummary: 
    "I am a 4th-year Computer Science student at Northrise University (3.53 GPA, Dean's List Award recipient) exploring systems programming, automata & compiler theory, applied machine learning, and clean web engineering. I design and build software grounded in first-principles correctness.",

  // External Verification & Social Links
  links: {
    github: "https://github.com/matt-core-tech",
    linkedin: "https://www.linkedin.com/in/mathews-chishimba-082a9333a/",
    email: "mathews.nate29@gmail.com",
    phones: ["+260 761 439 030", "+260 978 935 141"],
    cv: `${import.meta.env.BASE_URL}documents/Mathews_Chishimba_Resume.pdf`
  },

  // Navigation Links
  navigation: [
    { label: "Selected Work", href: "#projects", index: "01" },
    { label: "Technical Skills", href: "#skills", index: "02" },
    { label: "Experience", href: "#experience", index: "03" },
    { label: "Education & Background", href: "#education", index: "04" },
    { label: "Contact", href: "#contact", index: "05" }
  ]
};
