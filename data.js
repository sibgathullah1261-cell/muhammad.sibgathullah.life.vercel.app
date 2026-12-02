// ============================================================
// CONTENT DATA — Edit this file or use the Admin Dashboard
// All personal content lives here for easy maintenance
// ============================================================

const SITE_DATA = {
  // ---- PERSONAL ----
  personal: {
    fullName: "Muhammad Sibgathullah",
    shortName: "Sibgathullah",
    tagline: "Student of Aqidah & Philosophy · Aspiring Technology Leader",
    subtitle: "From Bihar to Kerala — building knowledge, character, and impact",
    photo: "assets/profile-placeholder.jpg", // Replace with your actual photo
    email: "sibgathullah@example.com", // Update with your real email
    location: "Darul Huda Islamic University, Kerala, India",
    hometown: "Bihar, India",
    institution: "Darul Huda Islamic University",
    department: "Aqidah and Philosophy",
    degree: "Undergraduate Student",
    joinedYear: "2019"
  },

  // ---- SOCIAL LINKS ----
  social: {
    linkedin: "https://linkedin.com/in/your-profile",
    twitter: "https://x.com/your-handle",
    github: "https://github.com/your-username",
    email: "mailto:sibgathullah@example.com"
  },

  // ---- STATISTICS (Home animated counters) ----
  stats: [
    { value: 2019, label: "Joined DHIU", suffix: "" },
    { value: 5, label: "Leadership Roles", suffix: "+" },
    { value: 4, label: "Languages", suffix: "" },
    { value: 8, label: "Skill Domains", suffix: "+" }
  ],

  // ---- ABOUT ----
  about: {
    intro: `I am Muhammad Sibgathullah, an undergraduate student in the Department of Aqidah and Philosophy at Darul Huda Islamic University, Kerala. Born and raised in Bihar, India, my journey from my hometown to one of the region’s distinguished Islamic institutions has shaped both my intellectual outlook and personal character.`,
    childhood: `Growing up in Bihar, I developed a deep respect for knowledge, discipline, and community. These early years instilled in me the values of perseverance and continuous learning that continue to guide my academic and personal life.`,
    journey: `In 2019 I joined Darul Huda Islamic University. The move to Kerala marked a significant transition — academically rigorous, culturally enriching, and personally transformative. At DHIU I found an environment that encouraged both traditional scholarship and contemporary engagement.`,
    interests: `My academic interests centre on Aqidah (Islamic creed) and Philosophy, with a growing curiosity about how classical thought intersects with modern questions of technology, ethics, and leadership. Outside the classroom I am drawn to design, digital tools, and organisational work.`,
    philosophy: `I believe education is not merely the acquisition of information but the formation of character and the capacity to serve. Clarity of thought, integrity in action, and a commitment to continuous improvement form the core of my personal philosophy.`,
    vision: `Looking ahead, I aspire to become a technology-oriented business leader — someone who combines intellectual depth with practical skill, and who can build organisations that create lasting value in education, technology, and community development.`
  },

  // ---- JOURNEY TIMELINE ----
  journey: [
    {
      year: "Early Years",
      title: "Life in Bihar",
      description: "Grew up in Bihar, India, where foundational values of learning, discipline, and community were formed."
    },
    {
      year: "Pre-2019",
      title: "Beginning the Educational Journey",
      description: "Completed foundational education and prepared for higher studies, developing an early interest in knowledge and personal growth."
    },
    {
      year: "2019",
      title: "Joined Darul Huda Islamic University",
      description: "Moved to Kerala and enrolled at DHIU in the Department of Aqidah and Philosophy — a pivotal step in academic and personal development."
    },
    {
      year: "2019–Present",
      title: "Academic Development",
      description: "Engaged in rigorous study of Aqidah and Philosophy while expanding skills in design, technology, languages, and organisational leadership."
    },
    {
      year: "Campus Years",
      title: "Leadership & Responsibilities",
      description: "Served in multiple student roles including Class Secretary, Housing Manager, IT Club Convener, and SIBAQ Leader."
    },
    {
      year: "Ongoing",
      title: "Research & Conferences",
      description: "Participated in academic activities, paper presentations, and campus intellectual life. (Details to be added as they become available.)"
    },
    {
      year: "Future",
      title: "Aspirations",
      description: "Aiming to grow into a technology business leader who bridges scholarship, innovation, and meaningful impact."
    }
  ],

  // ---- EDUCATION ----
  education: [
    {
      institution: "Darul Huda Islamic University",
      location: "Kerala, India",
      department: "Department of Aqidah and Philosophy",
      degree: "Undergraduate Programme",
      period: "2019 – Present",
      details: "Core studies in Islamic creed (Aqidah), philosophy, and related classical and contemporary disciplines. Active participation in campus academic and extracurricular life."
    }
  ],
  additionalCourses: [
    // Add certificates or short courses here when available
    { title: "Placeholder – Additional Course / Certification", issuer: "To be updated", year: "—" }
  ],

  // ---- ACHIEVEMENTS ----
  achievements: [
    {
      category: "Leadership",
      title: "Class Secretary & Core Committee Member",
      description: "Served as Class Secretary and active core committee member, supporting academic coordination and student representation."
    },
    {
      category: "Campus Roles",
      title: "Housing Manager",
      description: "Managed housing-related responsibilities, contributing to student welfare and organisational order on campus."
    },
    {
      category: "Technology",
      title: "IT Club Convener",
      description: "Convened the IT Club, promoting digital skills, technology awareness, and collaborative projects among students."
    },
    {
      category: "Leadership",
      title: "SIBAQ Leader",
      description: "Took on leadership responsibilities in SIBAQ, contributing to organisation and student engagement."
    },
    {
      category: "Campus Life",
      title: "Student Events & Organisational Contributor",
      description: "Actively involved in planning and executing student events and organisational initiatives."
    },
    {
      category: "Academic",
      title: "Research & Conference Participation",
      description: "Engaged in research activities and conference participation. Specific paper titles and dates can be added here."
    }
  ],

  // ---- RESEARCH & PUBLICATIONS ----
  research: [
    {
      title: "Placeholder – Research Paper / Abstract Title",
      category: "Conference Presentation",
      conference: "To be updated",
      date: "—",
      abstract: "Abstract and details will appear here once available. You can add full titles, abstracts, and PDF links via the Admin Dashboard.",
      pdf: null
    }
  ],

  // ---- LEADERSHIP & EXPERIENCES ----
  experiences: [
    {
      role: "Class Secretary & Core Committee Member",
      period: "Campus years",
      description: "Represented classmates, coordinated academic and administrative matters, and contributed to core committee decisions."
    },
    {
      role: "Housing Manager",
      period: "Campus years",
      description: "Oversaw housing-related coordination, supporting a structured and supportive residential environment for students."
    },
    {
      role: "IT Club Convener",
      period: "Campus years",
      description: "Led the IT Club, organising activities that encouraged digital literacy, design, and technology exploration."
    },
    {
      role: "SIBAQ Leader",
      period: "Campus years",
      description: "Provided leadership within SIBAQ, contributing to programme coordination and student mobilisation."
    },
    {
      role: "Student Event & Organisational Contributor",
      period: "Ongoing",
      description: "Supported the planning and execution of campus events, workshops, and organisational initiatives."
    }
  ],

  // ---- SKILLS ----
  skills: [
    {
      category: "Design",
      items: ["Graphic Design", "Poster Design", "Visual Communication"]
    },
    {
      category: "Media",
      items: ["Video Editing", "Content Creation"]
    },
    {
      category: "Technology",
      items: ["AI Tools & Artificial Intelligence", "HTML, CSS & JavaScript", "Digital Productivity"]
    },
    {
      category: "Office & Data",
      items: ["MS Office", "Excel", "Data Entry"]
    },
    {
      category: "Communication",
      items: ["Content Writing", "Arabic–English Translation"]
    }
  ],

  // ---- LANGUAGES ----
  languages: [
    { name: "Urdu", level: "Native / Fluent" },
    { name: "Hindi", level: "Fluent" },
    { name: "English", level: "Proficient" },
    { name: "Arabic", level: "Academic / Working knowledge" }
  ],

  // ---- VISION ----
  vision: {
    headline: "Becoming a Technology Business Leader",
    paragraphs: [
      "My long-term vision is to grow into a technology-oriented business leader who combines scholarly depth with practical capability. I aim to build and lead organisations that create meaningful impact in education, technology, and community development.",
      "I am committed to continuous learning — in classical disciplines, contemporary technology, design, and leadership. The skills I am developing today in design, AI tools, web technologies, and organisational work form the foundation for that future.",
      "Whether through research, entrepreneurship, educational initiatives, or technology ventures, I want my work to reflect integrity, clarity, and service."
    ]
  },

  // ---- GALLERY (placeholders) ----
  gallery: [
    { category: "Academic Life", caption: "Campus academic moments", src: "assets/gallery-placeholder-1.jpg" },
    { category: "Campus Memories", caption: "Life at DHIU", src: "assets/gallery-placeholder-2.jpg" },
    { category: "Conferences", caption: "Academic gatherings", src: "assets/gallery-placeholder-3.jpg" },
    { category: "Events", caption: "Student events", src: "assets/gallery-placeholder-4.jpg" },
    { category: "Travel", caption: "Journeys and places", src: "assets/gallery-placeholder-5.jpg" },
    { category: "Personal Photography", caption: "Personal frames", src: "assets/gallery-placeholder-6.jpg" }
  ]
};
