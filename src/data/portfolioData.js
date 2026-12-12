export const portfolioData = {
  loading: {
    title: "MY PROFILE",
    credit: "Designed by Prathamesh",
  },

  navLinks: [
    { id: "home", label: "Home", icon: "fa-regular fa-house" },
    { id: "about", label: "About", icon: "fa-regular fa-address-card" },
    { id: "project", label: "Projects", icon: "fa-regular fa-folder-open" },
    { id: "experience", label: "Professional Experience", icon: "fa-solid fa-code" },
    { id: "contact", label: "Contact", icon: "fa-regular fa-envelope" },
  ],

  hero: {
    badge: "Open to Opportunities",
    greeting: "Hi, I'm Prathamesh",
    // Words shown in the typing animation:
    roles: [
      "Software Engineer",
      "Mulesoft Developer",
      "Data Science Enthusiast",
      "React Developer",

    ],
    bio: "Software Developer passionate about building scalable APIs, intelligent integrations, and data driven solutions. Skilled in Python, Java, SQL, React with a keen interest in Data Science and modern technologies.",
    location: "Based in Pune",
    availability: "Available Now",
    image: "/images/animated_image.jpeg",
    cvLink: "#", // Put "/cv.pdf" later if you add a CV inside public/
  },

  socials: [
    { name: "GitHub", url: "https://github.com/Parth20000", icon: "fa-brands fa-github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/prathamesh-kale-aa5b721b9/", icon: "fa-brands fa-linkedin" },
    { name: "Instagram", url: "https://www.instagram.com/parthh_______?jplx=czFybTh5MmRmbDJ2&utm_source=qr", icon: "fa-brands fa-instagram" },
    { name: "Discord", url: "https://discord.com/users/704978829487374347", icon: "fa-brands fa-discord" },
  ],

  about: {
    label: "ABOUT ME",
    headingLine1: "Building Meaningful",
    headingLine2: "Digital Experiences",
    paragraphs: [
      "I'm a Software Engineer passionate about building scalable solutions, seamless API integrations, and meaningful digital experiences. My work revolves around connecting systems, solving complex problems, and turning ideas into reliable applications. With hands-on experience in MuleSoft, Python, Java, SQL, Dataweave, AWS and REST APIs, I enjoy exploring how technology can simplify processes and create real-world impact.",
      "Beyond code, I'm curious mind who loves experimenting with new technologies, learning continously, and pushing my limits. When I'm not developing something, you'll probably find me exploring the world of PC gaming, discovering new ideas, or working on something creative. I believe there's always something more to learn, and aother challenge work conquering.",
    ],
    image: "/images/my_image.jpeg",
    image: "/images/my_image.jpeg",
     idCard: {
   name: "Prathamesh",
   role: "Software Engineer",
   code: "ID-2026",
   status: "ACTIVE",
   hint: "Drag or click the card",
 },
    skillsMarquee: [
      { name: "Python", icon: "devicon-python-plain" },
      { name: "Java", icon: "devicon-java-plain" },
      { name: "SQL", icon: "devicon-mysql-plain" },
      { name: "React", icon: "devicon-react-original" },
      { name: "MuleSoft / APIs", icon: "fa-solid fa-diagram-project" },
      { name: "Data Science", icon: "fa-solid fa-chart-line" },
      { name: "JavaScript", icon: "devicon-javascript-plain" },
      { name: "HTML5", icon: "devicon-html5-plain" },
      { name: "CSS3", icon: "devicon-css3-plain" },
      { name: "Git", icon: "devicon-git-plain" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "Spring Boot", icon: "devicon-spring-original" },
      { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark" },
      { name: "PySpark", icon: "devicon-apachespark-original" }
    ],
  },

  projectsSection: {
    label: "PROJECTS",
    title: "Featured Work",
    subtitle:
      "A showcase of my recent projects demonstrating expertise in modern web development and creative problem-solving.",
    items: [
      {
        title: "Flights Booking System",
        description:
          "Developed a system that simplifies flight search, booking and reservation management through a user friendly interface and seamless backend functionality.",
        image: "/images/flights_final.jpg",
        tags: ["Mulesoft", "MySQL", "API-led Architecture", "Dataweave", "RAML"],
        githubUrl: "https://github.com/Parth20000/flights-booking-system"
      },
      {
        title: "Portfolio Website",
        description:
          "Personal portfolio to showcase my design and coding projects.",
        image: "/images/Portfolio_img.jpg",
        tags: ["HTML", "CSS", "React", "JavaScript", "Figma"],
        githubUrl: "https://github.com/Parth20000/parth-portfolio"
      }
    ],
  },

    experienceSection: {
    label: "EXPERIENCE",
    title: "Professional Experience",
    subtitle:
      "Key enterprise integration, API migration, and data engineering projects delivered in my professional roles.",
    items: [
      {
        date: "09/2025 - 10/2026",
        title: "Mule Enhancement",
        company: "Capgemini",
        description:
          "Developed Mule APIs to enhance the client's existing system by adding a feedback mechanism for both vendor and customer. Optimized SQL queries for performance boosts and provided production support.",
        tags: ["MuleSoft", "MySQL", "DataWeave"],
        active: false,
      },
      {
        date: "02/2025 - 08/2025",
        title: "DataStage Modernization",
        company: "Capgemini",
        description:
          "Designed and developed AWS Glue jobs using PySpark to transform and migrate data from DataFrames according to business logic.",
        tags: ["Python", "PySpark", "AWS", "MySQL"],
        active: false,
      },
      {
        date: "06/2024 - 01/2025",
        title: "Dell Boomi Migration",
        company: "Capgemini",
        description:
          "Worked on multiple Boomi integration processes along with providing production support to ensure smooth execution of workflows.",
        tags: ["Dell Boomi", "AWS", "MySQL"],
        active: false,
      },
      {
        date: "04/2023 - 05/2024",
        title: "Mule Migration",
        company: "Capgemini",
        description:
          "Migrated Mule APIs to Spring Boot APIs and hosted them on Kong API Gateway. Built a Java program that helped partially automate the migration process.",
        tags: ["MuleSoft", "Java", "MySQL", "Spring Boot"],
        active: false,
      },
    ],
  },

  contact: {
    label: "CONTACT",
    title: "Get in Touch",
    intro:
      "I'm always open to discuss exciting projects and new opportunities. Let's collaborate!",
    email: "prathameshkale527@gmail.com",
    phone: "+919665722462",
    location: "Pune",
    socials: [
      { name: "GitHub", url: "https://github.com/Parth20000", icon: "fa-brands fa-github" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/prathamesh-kale-aa5b721b9/", icon: "fa-brands fa-linkedin" },
      { name: "WhatsApp", url: "https://wa.me/919665722462", icon: "fa-brands fa-whatsapp" },
    ],
  },

  footer: {
    logo: "Parth",
    copyright: "© 2026 Parth. All Rights Reserved.",
  },
};