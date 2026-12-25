// ============================================
// EDITABLE CONTENT
// Change the text below to update the whole website.
// Images: place files in assets/images/ and update image paths.
// ============================================

const siteData = {
  personal: {
    name: "Linzhuo Bai",
    chineseName: "白林卓",
    title: "Undergraduate Student",
    tagline: "Do good deeds without worrying about the future.",
    taglineZh: "但行好事，莫问前程。",
    location: "Beijing, China",
    phone: "+86 138 3799 8872",
    school: "Beijing University of Chemical Technology",
    college: "International Education College",
    major: "Mechanical Design and Manufacturing with Automation",
    class: "Class 2501 (国机2501)",
    graduation: "Expected graduation: June 2029",
    gpa: "3.91/4.33",
    rank: "Major ranking: 3/85",
    bio: "I am an undergraduate at #Beijing University of Chemical Technology#, International Education College, majoring in *Mechanical Design and Manufacturing with Automation* (Class 2501). I serve as the class study commissioner and sing bass in the *BUCT Choir*. My days are split between coursework, *robotics*, and *data-driven research* — and, step by step, I am finding my way toward *embodied intelligence*.",
    bioChips: [
      "GPA 3.91/4.33",
      "Major Rank 3/85",
      "People's First-Class Scholarship",
      "114 h Volunteer"
    ],
    bioQuote: "Good engineering is built at the intersection of theory, practice, and teamwork.",
    avatar: "assets/images/avatar.jpg"
  },

  heroStats: [
    { value: "3.91", label: "GPA / 4.33", note: "Cumulative GPA on a 4.33 scale — a steady record, kept semester by semester." },
    { value: "3/85", label: "Major Rank", note: "Ranked third in the major. Consistency over flashes." },
    { value: "1st", label: "People's Scholarship", note: "People's First-Class Scholarship, awarded for steady coursework." }
  ],

  // Polaroid photos for the hero collage (edit paths / captions freely)
  heroPhotos: [
    { src: "assets/images/photo-1.jpg", cap: "On campus" },
    { src: "assets/images/life-photo.jpg", cap: "Me" },
    { src: "assets/images/hobby-extra-2.jpg", cap: "Marathon" }
  ],

  // Navigation: "Academic Project" merges the old Projects + Academic menus.
  // Research sits under Academic; Achievements moved to the About page.
  navigation: [
    { name: "Home", url: "index.html" },
    { name: "About", url: "about.html" },
    {
      name: "Academic Project",
      url: "academics/index.html",
      children: [
        { name: "Overview & Coursework", url: "academics/index.html" },
        { name: "Research", url: "academics/index.html#research" },
        { name: "Projects", url: "projects/index.html" },
        { name: "Robot Competition", url: "projects/robot-competition.html" },
        { name: "Challenge Cup", url: "projects/challenge-cup.html" },
        { name: "Statistical Modeling", url: "projects/statistical-modeling.html" },
        { name: "Philosophy", url: "academics/index.html#philosophy" }
      ]
    },
    { name: "Video", url: "video.html" },
    { name: "Volunteer", url: "volunteer.html" },
    { name: "Hobbies", url: "hobbies.html" },
    { name: "Resume", url: "resume.html" },
    { name: "Contact", url: "contact.html" }
  ],

  projects: [
    {
      id: "robot-competition",
      title: "Raicom Robot Developer Competition",
      subtitle: "Vision Innovation Track (睿抗)",
      award: "1st Prize (Provincial), 3rd Prize (National)",
      year: "2026",
      tags: ["Computer Vision", "Robotics", "DVS"],
      summary: "As vision lead, I configured and debugged the official DVS vision software to deliver target recognition, coordinate localization, and communication integration for a robotic-arm grasping system.",
      description: "In the Raicom (睿抗) Robot Developer Competition — Vision Innovation Track, I served as the vision lead. I configured and debugged the official DVS (Dynamic Vision Sensor) vision software, implementing target recognition, coordinate localization, and communication integration to support the robotic-arm grasping system. The work combined event-based vision with real-time control, and the team's vision module received a Provincial 1st Prize and a National 3rd Prize.",
      highlights: [
        "Configured and calibrated the official DVS vision software",
        "Built the object-recognition and coordinate-localization pipeline",
        "Integrated vision output with the robot-arm control system",
        "Won Provincial 1st Prize and National 3rd Prize"
      ],
      image: "assets/images/proj-robot-1.jpg",
      gallery: [
        "assets/images/proj-robot-1.jpg",
        "assets/images/proj-robot-2.jpg"
      ],
      link: "projects/robot-competition.html"
    },
    {
      id: "challenge-cup",
      title: "\"Qingfuzuo\" Smart Toilet Assistive Device",
      subtitle: "Challenge Cup Entrepreneurship Plan Competition (擎扶座)",
      award: "2nd Prize (University)",
      year: "2026",
      tags: ["3D Modeling", "Age-friendly Design", "Product Design"],
      summary: "Designed an assistive standing device for elderly users, leading the 3D modeling and age-friendly ergonomics for a safer, more dignified daily-life product.",
      description: "In the \"Challenge Cup\" Capital College Student Entrepreneurship Plan Competition, I joined the \"Qingfuzuo (擎扶座)\" smart toilet assistive standing device project for the elderly. I led the 3D modeling of the assistive standing mechanism and drove the elderly-oriented (age-friendly) design process, ensuring the product was safe, comfortable, and easy to use for seniors.",
      highlights: [
        "Built complete 3D models of the assistive standing mechanism",
        "Led age-friendly ergonomic design decisions",
        "Contributed to the entrepreneurship plan and presentation",
        "Awarded 2nd Prize at the university level"
      ],
      image: "assets/images/proj-challenge.jpg",
      gallery: [
        "assets/images/proj-challenge.jpg"
      ],
      link: "projects/challenge-cup.html"
    },
    {
      id: "statistical-modeling",
      title: "Urban Waterlogging Early Warning Model",
      subtitle: "National College Student Statistical Modeling Competition (城市内涝)",
      award: "Participant — Paper Completed",
      year: "2026",
      tags: ["Deep Learning", "GWR", "Data Fusion", "Python"],
      summary: "Built a deep-learning and multi-source data fusion model for urban waterlogging risk identification and dynamic early warning in Beijing, with GWR risk modeling and heat-map visualization.",
      description: "For the 12th National College Student Statistical Modeling Competition, our team completed a research paper: \"Urban Waterlogging Risk Identification and Dynamic Early Warning Model Based on Deep Learning and Multi-source Data Fusion — A Case Study of Beijing.\" I built the GWR-based waterlogging risk model for Beijing, processed the data, constructed the risk index, and produced spatial heat-map visualizations to communicate risk patterns.",
      highlights: [
        "Developed a GWR-based waterlogging risk model for Beijing",
        "Fused multi-source data to improve prediction accuracy",
        "Generated risk-index heat maps for visualization",
        "Co-authored the competition paper"
      ],
      image: "assets/images/proj-modeling-1.jpg",
      gallery: [
        "assets/images/proj-modeling-1.jpg",
        "assets/images/proj-modeling-2.jpg",
        "assets/images/proj-modeling-3.jpg",
        "assets/images/proj-modeling-4.jpg",
        "assets/images/proj-modeling-5.jpg"
      ],
      link: "projects/statistical-modeling.html"
    },
    {
      id: "seal-meal",
      title: "\"What Does the Seal Eat?\" Meal-Gacha Mini Program",
      subtitle: "WeChat Mini Program — meal decision & nutrition companion (海豹吃什么)",
      award: "Team Project",
      year: "2026",
      tags: ["WeChat Mini Program", "JavaScript", "UI / UX", "Probability Engine"],
      summary: "Co-developed a WeChat mini program that turns \"what should I eat?\" into a gacha-style draw: seven meal-time pools, a rarity roll with 35/70 pity guarantees, dish resource management, meal logging and nutrition tracking across 15 pages.",
      description: "\"What Does the Seal Eat?\" (海豹吃什么) is a WeChat mini program that gamifies daily meal decisions. Users pick a meal-time pool — breakfast, morning tea, lunch, afternoon tea, dinner or late-night (or let the app choose by time of day) — then pull a dish card with rarity tiers (rare / epic / legend) and a pity system guaranteeing an epic within 35 draws and a legend within 70. I co-developed the gacha engine, the dish pool resource management, and the collection (图鉴) progression, and helped build the full 15-page experience: meal logging, nutrition analysis, health dashboard, keyword search, themes and sound effects. The web page re-creates the core draw loop so visitors can try it in a browser; the real mini program is one WeChat scan away.",
      highlights: [
        "Gacha engine with seven meal-time pools and an auto pool that follows the clock",
        "Rarity economy with 35-draw epic and 70-draw legend pity, persisted across sessions",
        "Dish pool resource management: add, edit and delete dishes to keep draws balanced",
        "Collection (图鉴) progression powered by local-storage draw history",
        "15 pages in total — gacha, meal log, nutrition, health, search, themes and audio"
      ],
      image: "assets/images/proj-seal-1.png",
      gallery: [
        "assets/images/proj-seal-1.png",
        "assets/images/proj-seal-2.png",
        "assets/images/proj-seal-3.png"
      ],
      link: "projects/seal-meal.html"
    },
    {
      id: "jiang-racing-story",
      title: "English Story Conducting Project",
      subtitle: "English Course Project — designed from classmates' ideas",
      award: "Course Project",
      year: "2026",
      tags: ["Storytelling", "Video Production", "English", "AI-assisted"],
      summary: "A team-made English story film starring Jiang, a cat who rises from a discovered talent to a racing legend — told with internet cat memes as the character IP, AI-generated scenes, and bilingual subtitles.",
      description: "For our English class assignment on designing an English story, our team turned ideas collected from classmates into a four-minute film: the legend of Jiang, an ordinary cat whose hidden talent is discovered and who grows into a generation's racing champion. We used internet cat memes as the characters' IP, generated cinematic scenes with AI tools, and narrated the story in English with bilingual subtitles — so the film works both as language practice and as a piece of visual storytelling.",
      highlights: [
        "Collected and structured story ideas from classmates into one script",
        "Cast internet cat memes as the character IP — instantly recognizable and full of personality",
        "Generated cinematic scenes with AI tools, from Inner Mongolia grasslands to the race track",
        "English narration with bilingual (English–Chinese) subtitles",
        "A four-minute hero's journey: talent discovered, trials overcome, legend born"
      ],
      image: "assets/images/proj-jiang-1.jpg",
      gallery: [
        "assets/images/proj-jiang-1.jpg",
        "assets/images/proj-jiang-meme-1.jpg",
        "assets/images/proj-jiang-meme-2.jpg",
        "assets/images/proj-jiang-2.jpg",
        "assets/images/proj-jiang-3.jpg"
      ],
      link: "projects/jiang-racing-story.html"
    }
  ],

  // Achievements now live on the About page (per request).
  // cert: image path of the award photo/certificate, or null if none available.
  achievements: [
    {
      title: "People's First-Class Scholarship",
      level: "University",
      year: "2026",
      description: "Awarded for outstanding academic performance (GPA 3.91/4.33, major rank 3/85).",
      cert: null
    },
    {
      title: "Raicom Robot Developer Competition",
      level: "Provincial 1st Prize · National 3rd Prize",
      year: "2026",
      description: "Vision Innovation Track — led DVS vision software configuration and robotic-arm grasping integration.",
      cert: "assets/images/proj-robot-1.jpg"
    },
    {
      title: "\"Tell China's Stories in English\" Contest",
      level: "Provincial 3rd Prize",
      year: "2026",
      description: "Speech: \"The Slow Essence of Chinese Tea Culture and Its Contribution to the Modern World.\"",
      cert: "assets/images/award-speech.png"
    },
    {
      title: "\"Challenge Cup\" Entrepreneurship Plan",
      level: "University 2nd Prize",
      year: "2026",
      description: "Smart toilet assistive standing device (擎扶座) for the elderly — led 3D modeling and age-friendly design.",
      cert: "assets/images/proj-challenge.jpg"
    },
    {
      title: "National Statistical Modeling Competition",
      level: "Participant — Paper Completed",
      year: "2026",
      description: "Urban waterlogging risk model for Beijing (GWR + heat-map visualization).",
      cert: "assets/images/proj-modeling-1.jpg"
    }
  ],

  academics: {
    overview: "My academic journey at BUCT combines strong fundamentals in mechanical engineering with growing expertise in AI, computer vision, and data science. I keep a steady pace — 95.8% of my courses are above 85, and 58.3% are above 90.",
    coursework: [
      { name: "Advanced Mathematics A (1)", score: "95", description: "Solid foundation in calculus and mathematical analysis." },
      { name: "Application Software Practice", score: "94", description: "Practical training in engineering software tools." },
      { name: "Engineering Materials", score: "93", description: "Material selection, properties, and applications in design." },
      { name: "Xi Jinping Thought on Socialism with Chinese Characteristics for a New Era", score: "92", description: "Core ideological and political theory course." },
      { name: "Outline of Modern Chinese History", score: "92", description: "Historical context for modern China's development." },
      { name: "General Physics (1)", score: "89", description: "Mechanics, thermodynamics, and wave motion fundamentals." }
    ],
    stats: [
      { label: "Courses above 85", value: "95.8%" },
      { label: "Courses above 90", value: "58.3%" }
    ],
    research: {
      title: "World-Model Quantization Research",
      group: "World Model Quantization Research Group",
      time: "2026 – Present",
      description: "Under senior-student supervision, I joined the research group focused on world-model quantization. My work spans literature surveys, experiment reproduction, and benchmarking of post-training quantization methods.",
      images: [
        "assets/images/vol-extra-1.jpg",
        "assets/images/vol-extra-2.jpg"
      ],
      highlights: [
        "Conducted a comprehensive literature survey on world-model quantization",
        "Defined the evaluation scope and protocol for the study",
        "Reproduced the DINO-WM inference and planning pipeline",
        "Benchmarked five post-training quantization methods",
        "Analyzed their impact on planning performance"
      ]
    },
    // Philosophy is intentionally left blank for now (per request).
    philosophy: {
      quote: "Do good deeds without worrying about the future.",
      quoteZh: "但行好事，莫问前程。",
      items: []
    }
  },

  volunteer: {
    hours: "114",
    laborHours: "46",
    activities: [
      {
        title: "\"Red Foundry Craftsmanship, Smart Northeast Revival\" Summer Practice",
        time: "Summer 2026",
        description: "The International Education College practice team crossed Liaoning, Jilin, and Heilongjiang, visiting Shenyang, Siping, and Harbin to study industrial heritage and modern agriculture, and to document the region's transformation firsthand.",
        images: [
          "assets/images/vol-northeast-1.jpg",
          "assets/images/vol-northeast-2.jpg",
          "assets/images/vol-winter-1.jpg"
        ]
      },
      {
        title: "\"My BUCT, I Represent\" Winter Enrollment Campaign",
        time: "Winter 2026",
        description: "The Henan-source practice team visited the High School Affiliated to Henan University of Science and Technology and Zhengzhou Zhengkai Middle School, presenting BUCT to over 200 students.",
        images: [
          "assets/images/hobby-choir-1.jpg",
          "assets/images/hobby-choir-2.jpg"
        ]
      }
    ]
  },

  hobbies: {
    intro: "Outside the lab and classroom, I keep balanced through music, sports, and the piano.",
    items: [
      {
        title: "Choir",
        role: "Bass Vocalist · BUCT Choir",
        description: "Member of the BUCT Choir since 2025. Performed at the China International Chorus Festival, the BUCT New Year Concert, the university art troupe special performance, the UN China Office World Environment Day concert, the CAE science symposium, and the 12·9 Chorus.",
        image: "assets/images/hobby-choir-3.jpg",
        images: [
          "assets/images/hobby-choir-3.jpg",
          "assets/images/hobby-sports-1.jpg",
          "assets/images/hobby-sports-3.jpg"
        ]
      },
      {
        title: "Sports",
        role: "Team Player",
        description: "Played in the 2025 Freshman Basketball Cup and Freshman Football Cup, joined the university sports meet, the first BUCT teacher-student relay marathon, and the opening ceremony delegation.",
        image: "assets/images/hobby-extra-1.jpg",
        images: [
          "assets/images/hobby-extra-1.jpg",
          "assets/images/hobby-extra-2.jpg",
          "assets/images/hobby-sports-4.jpg"
        ]
      },
      {
        title: "Piano",
        role: "Self-taught Pianist",
        description: "I love sitting at the piano — especially Chopin's nocturnes and Debussy: Clair de Lune (Moonlight) and the Arabesque No. 1. Music is where I slow down and think clearly.",
        image: "assets/images/hobby-piano.png",
        images: [
          "assets/images/hobby-piano.png"
        ]
      }
    ],
    // A few more life moments (folder photos + extras) so every photo is used.
    gallery: [
      "assets/images/life-photo.jpg",
      "assets/images/photo-2.jpg",
      "assets/images/photo-3.jpg"
    ]
  },

  contact: {
    emails: [
      { label: "School Email", value: "2025090069@buct.edu.cn" },
      { label: "Personal Email", value: "2534575496@qq.com" }
    ],
    phone: "+86 138 3799 8872",
    location: "Beijing, China"
  },

  footer: {
    text: "",
    socials: [
      { name: "Email", url: "mailto:2025090069@buct.edu.cn" },
      { name: "GitHub", url: "#" },
      { name: "LinkedIn", url: "#" }
    ]
  }
};

// Make available globally
window.siteData = siteData;
