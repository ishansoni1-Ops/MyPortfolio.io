/* ============================================
   PORTFOLIO DATA - Ishan Soni's Portfolio
   ============================================ */

// Personal Information
export const personalInfo = {
  name: "Ishan Soni",
  nickname: null,
  title: "MBA - Product Management & Project Management",
  subtitle: "Driving business insights and process efficiency through data analytics and technical problem-solving.",
  email: "ishansoni8445@gmail.com",
  location: "Bhopal, India",
  resumeLink: "/documents/resume.pdf",
  avatarImage: null,
};

// Social Media Links
export const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/ishan-soni-mba", // keeping actual linkedin link
    icon: "linkedin",
  },
  {
    name: "Email",
    url: "mailto:ishansoni8445@gmail.com",
    icon: "email",
  },
];

// Skills Categories
export const skillCategories = [
  {
    id: 1,
    title: "Product Strategy",
    icon: "target",
    color: "#3b82f6",
    skills: [
      "Roadmapping",
      "Market Analysis",
      "Competitive Research",
      "GTM Strategy",
      "Monetization Planning"
    ]
  },
  {
    id: 2,
    title: "Execution & Delivery",
    icon: "code",
    color: "#10b981",
    skills: [
      "PRD Writing",
      "User Story Mapping",
      "A/B Testing",
      "Agile",
      "Release Management"
    ]
  },
  {
    id: 3,
    title: "Research & Analytics",
    icon: "chart",
    color: "#f59e0b",
    skills: [
      "User Interviews",
      "Data Analysis",
      "Metrics Definition",
      "Usability Testing",
      "Journey Mapping"
    ]
  },
  {
    id: 4,
    title: "Technical Tools",
    icon: "puzzle",
    color: "#8b5cf6",
    skills: [
      "SQL",
      "Excel",
      "Power BI",
      "JIRA",
      "Tableau"
    ]
  }
];

// Projects (Updated with custom projects)
export const projects = [
  {
    id: 1,
    name: "Blinkit: Predictive Inventory & Scheduled Delivery",
    description: "Conceptualized 'Project Infinity,' predicting staple replenishment cycles to schedule morning deliveries, capturing lost sales and increasing order values.",
    link: "#",
    type: "pdf",
    pdfUrl: "/documents/blinkit-inventory.pdf",
    tags: ["Product Strategy", "User Journey", "UX Design"],
    color: "#06b6d4",
    featured: true,
  },
  {
    id: 2,
    name: "Jio in Africa: Market Entry & Expansion Strategy",
    description: "Formulated a low-cost, high-volume market entry strategy bundling affordable connectivity with digital services across key African nations.",
    link: "#",
    type: "pdf",
    pdfUrl: "/documents/gtm-jio-africa.pdf",
    tags: ["GTM Strategy", "Market Entry", "Telecom"],
    color: "#f59e0b",
    featured: true,
  },
  {
    id: 3,
    name: "EchoFi in Nepal: Go-To-Market Strategy",
    description: "Developed a digital-first launch strategy for consumer audio products in Nepal, prioritizing ambassador programs and penetration pricing.",
    link: "#",
    type: "pdf",
    pdfUrl: "/documents/gtm-nepal.pdf",
    tags: ["GTM Strategy", "Marketing Strategy", "Consumer Electronics"],
    color: "#8b5cf6",
    featured: true,
  },
];

// Experience
export const experiences = [
  {
    id: "delhivery",
    company: "Delhivery Ltd.",
    role: "Assistant Team Leader",
    date: "May 2025 – Oct 2025",
    themeColor: "#3b82f6",
    logo: "/assets/images/delhivery-logo.png",
    description: "Led day-to-day team operations and automated reporting workflows.",
    highlights: [
      "Led day-to-day team operations: Managed rigorous data validation and quality checks, ensuring 100% precise completion of operational reports within strict daily deadlines.",
      "Automated reporting workflows: Leveraged Advanced MS Excel and Power BI to eliminate manual tracking, dramatically improving real-time data visibility and team productivity.",
      "Drove cross-functional process improvements: Collaborated with internal departments to resolve workflow bottlenecks, resulting in a 10% increase in overall customer satisfaction."
    ]
  },
  {
    id: "buzzart",
    company: "Buzzart Software",
    role: "Project Coordinator",
    date: "Sep 2022 – Apr 2025",
    themeColor: "#e11d48",
    logo: "/assets/images/buzzart-logo.jpeg",
    description: "Managed end-to-end client operations and Agile deliverables.",
    highlights: [
      "Managed end-to-end client operations: Executed US client projects using JIRA for task tracking, achieving zero delays and full compliance with standard operating procedures (SOPs).",
      "Spearheaded client communication: Acted as the primary liaison for ticket resolutions and quality assurance, maintaining high accuracy and a positive client experience.",
      "Streamlined Agile/Waterfall deliverables: Directed fast-paced project documentation and secured confidential data, seamlessly covering associate tasks to prevent workflow disruptions."
    ]
  }
];

// Education
export const education = [
  {
    id: "sage",
    university: "SAGE University",
    degree: "MBA (Information Technology)",
    logo: "/assets/images/sage-logo.png",
    date: "2025 – 2027",
    description: "Information Technology management and analytics focus.",
    highlights: [
      "Pursuing (Information Technology specialization)"
    ]
  },
  {
    id: "sirt",
    university: "Sagar Institute of Research & Technology (SIRT)",
    degree: "B.Tech (Electronics & Communication Engineering)",
    logo: "/assets/images/sirt-logo.jpg",
    date: "2018 – 2022",
    description: "Electronics & Communication Engineering foundations.",
    highlights: [
      "Graduated with Electronics & Communication specialization"
    ]
  }
];

// Navigation Links
export const navLinks = [
  { name: "Home", href: "#intro" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
];

// Resume
export const resumeLink = "/documents/resume.pdf";

// Footer
export const footerText = "Designed & Built with ❤️";

