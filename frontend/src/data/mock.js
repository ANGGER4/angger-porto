// Mock data for Angger's portfolio
export const portfolioData = {
  personal: {
    name: "Angger Naufal Abror",
    nickname: "Angger",
    title: "IT Enthusiast & Cyber Security Learner",
    bio: "Passionate about technology and cybersecurity, constantly learning and growing in the IT field. Focused on building secure, innovative solutions while pursuing excellence in programming and digital security.",
    email: "angger.naufal@example.com",
    phone: "+62 123 4567 8900",
    location: "Magelang, Jawa Tengah",
    profileImage: "/api/placeholder/300/300"
  },

  education: [
    {
      id: 1,
      institution: "MAN 1 Magelang",
      degree: "Madrasah Aliyah",
      period: "2021 - 2024",
      description: "Focusing on science and technology track with excellent academic performance.",
      status: "Graduate"
    },
    {
      id: 2,
      institution: "SMP Negeri 12 Kota Magelang",
      degree: "Sekolah Menengah Pertama",
      period: "2018 - 2021",
      description: "Active in academic and extracurricular activities.",
      status: "Graduate"
    },
    {
      id: 3,
      institution: "SD Negeri Rejowinangun Selatan 4",
      degree: "Sekolah Dasar",
      period: "2012 - 2018",
      description: "Foundation of academic excellence and character building.",
      status: "Graduate"
    }
  ],

  experience: [
    {
      id: 1,
      company: "Trio NR",
      position: "PKL Student",
      period: "2023",
      description: "Gained practical experience in IT operations, system administration, and technical support. Learned industry best practices and professional work ethics.",
      achievements: [
        "Successfully completed 3-month internship program",
        "Contributed to system maintenance and troubleshooting",
        "Gained hands-on experience with enterprise-level IT infrastructure"
      ]
    }
  ],

  organizations: [
    {
      id: 1,
      name: "MPK MAN 1 Magelang",
      position: "Member",
      period: "2022 - 2023",
      description: "Active member of the Student Council, contributing to school governance and student welfare programs.",
      achievements: [
        "Organized school events and student activities",
        "Participated in decision-making processes",
        "Developed leadership and organizational skills"
      ]
    }
  ],

  skills: {
    programming: [
      { name: "HTML", level: 85, category: "Frontend" },
      { name: "CSS", level: 80, category: "Frontend" },
      { name: "JavaScript", level: 75, category: "Frontend" },
      { name: "Python", level: 70, category: "Backend" }
    ],
    editing: [
      { name: "After Effects", level: 80, category: "Video" },
      { name: "Photoshop", level: 85, category: "Graphics" },
      { name: "CorelDraw", level: 75, category: "Graphics" },
      { name: "Canva", level: 90, category: "Design" }
    ]
  },

  certificates: [
    {
      id: 1,
      title: "MPK Certificate",
      issuer: "MAN 1 Magelang",
      date: "2023",
      description: "Certificate of recognition for outstanding contribution to student council activities",
      image: "/api/placeholder/400/300",
      category: "Leadership"
    },
    {
      id: 2,
      title: "Python Programming Certificate",
      issuer: "Online Learning Platform",
      date: "2023",
      description: "Completed comprehensive Python programming course covering fundamentals to advanced concepts",
      image: "/api/placeholder/400/300",
      category: "Programming"
    },
    {
      id: 3,
      title: "Cyber Security Certificate",
      issuer: "Cybersecurity Institute",
      date: "2024",
      description: "Foundation course in cybersecurity principles, threat analysis, and security best practices",
      image: "/api/placeholder/400/300",
      category: "Security"
    }
  ],

  projects: [
    {
      id: 1,
      title: "Portfolio Website",
      description: "Personal portfolio website built with modern technologies",
      technologies: ["React", "Node.js", "MongoDB"],
      status: "In Progress",
      category: "Web Development"
    }
  ]
};

// Animation variants for framer motion
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};