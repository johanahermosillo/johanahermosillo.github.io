// Single source of truth for every design. Edit here, all previews update.
window.P = {
  name: "Johana Hermosillo",
  fullName: "Johana Hermosillo Gutierrez",
  roles: ["ML Researcher", "Software Engineer", "CS @ UTEP", "Hackathon Winner", "CodeCore President"],
  tagline: "Computer Science student at UTEP in the Fast Track BS/MS in AI program. I build machine learning for materials science, AI tools for people, and communities where more Latinas code.",
  location: "El Paso, Texas",
  email: "jghermosillo@miners.utep.edu",
  links: {
    github: "https://github.com/johanahermosillo",
    linkedin: "https://www.linkedin.com/in/johana-hermosillo",
    resume: "assets/Johana-Hermosillo-Resume.pdf"
  },
  about: "I'm a computer scientist who loves building things that make a difference. My work lives where artificial intelligence meets the real world, I train machine learning models for materials science research, build AI-powered tools that make everyday tasks easier, and turn ideas into projects. Beyond code, I lead and mentor, I help create spaces where students learn together, feel supported and discover what they're capable of.",
  stats: [
    { n: "3.90", l: "GPA · Dean's List '23–'26" },
    { n: "0.956", l: "R² on SS316 yield strength" },
    { n: "1", l: "published paper" },
    { n: "2×", l: "1st place wins" }
  ],
  // About-page logo wall: every organization Johana has been part of. logo = file in assets/logos/.
  collage: [
    { logo: "utep.jpg", label: "UTEP" },
    { logo: "cahsi.jpg", label: "CAHSI" },
    { logo: "gmis.jpg", label: "Great Minds in STEM" },
    { logo: "anitab.jpg", label: "AnitaB.org · Grace Hopper" },
    { logo: "hacu.jpg", label: "HACU" },
    { logo: "codecore.jpg", label: "CodeCore UTEP" },
    { logo: "gwc-utep.jpg", label: "Girls Who Code at UTEP" },
    { logo: "gdg.jpg", label: "GDG on Campus: UTEP" },
    { logo: "inl.jpg", label: "Idaho National Laboratory" },
    { logo: "mdpi.svg", label: "MDPI Metals" },
    { logo: "capital-one.svg", label: "Capital One Launchpad" },
    { logo: "bloomberg.jpg", label: "Bloomberg Tech Lab" },
    { logo: "meta.svg", label: "Meta" },
    { logo: "ai4all.jpg", label: "AI4ALL" },
    { logo: "codepath.jpg", label: "CodePath" },
    { logo: "steele.jpg", label: "Steele Consulting Hackathon" },
    { logo: "epe.jpg", label: "El Paso Electric" },
    { logo: "lavner.jpg", label: "Lavner Education" }
  ],
  interests: [
    ["🤖", "Machine Learning"], ["🧠", "Artificial Intelligence"], ["📊", "Data Science"], ["👁️", "Computer Vision"],
    ["💬", "NLP & LLMs"], ["🧪", "Materials Informatics"], ["🌐", "Web Development"], ["💖", "Women in Tech"]
  ],
  education: {
    school: "The University of Texas at El Paso (UTEP)",
    degree: "B.S. in Computer Science, Fast Track BSCS/MSAI Dual Credit Program",
    dates: "Expected May 2027",
    gpa: "3.90 / 4.00",
    honors: "Dean's List, Fall 2023 – Fall 2026",
    coursework: ["Machine Learning", "Data Mining", "Software Requirements Engineering", "Operating Systems", "Programming Languages", "Data Structures and Algorithms", "Computer Organization", "Advanced Object-Oriented Programming"]
  },
  certifications: [
    ["🗄️", "Database Engineer", "Meta"],
    ["🤖", "AI4ALL", "AI education program"],
    ["💻", "CodePath", "Technical Interview Prep"],
    ["🚀", "Capital One Launchpad", "McLean, Virginia · Summer 2025"]
  ],
  experience: [
    {
      title: "Undergraduate Research Assistant", org: "AIM2Science Lab, UTEP", note: "Advisor: Dr. Fei Xu",
      dates: "Oct 2025 — Present", place: "El Paso, TX",
      projects: [
        { name: "Predicting Yield Strength of Sub-Sized and Standard-Sized Solution-Annealed SS316 at Room Temperature", dates: "Summer 2026", note: "UTEP × Idaho National Laboratory", logos: ["utep-cs.jpg", "inl.jpg"],
          bullets: [
            "Developed machine learning models to predict the yield strength of solution-annealed SS316 using 134 literature-derived tensile records and 25 compositional, geometric and testing features.",
            "Benchmarked 9 machine learning algorithms and applied SMOGN data augmentation, achieving an R² of 0.956 while identifying the effects of alloy composition, grain size, specimen geometry and strain rate on mechanical performance."
          ] },
        { name: "Machine Learning-Based Prediction of Mechanical Properties in Additively Manufactured Aluminum Alloys", dates: "Fall 2025 — Spring 2026", note: "Computer Science × UTEP Keck Center collaboration", logos: ["utep-cs.jpg", "keck.jpg"],
          bullets: [
            "Benchmarked 9 machine learning models, including XGBoost, Random Forest, Gaussian Process Regression, neural networks and transformer-based architectures, to predict mechanical properties of additively manufactured alloys.",
            "Applied synthetic data augmentation (SMOGN, CTGAN and TVAE) across multiple ratios and performed feature importance analysis to improve model generalization and predictive performance."
          ] }
      ],
      bullets: [],
      tags: ["Python", "XGBoost", "PyTorch", "SMOGN", "CTGAN", "TVAE"]
    },
    {
      title: "Student Technician · Team Leader", org: "UTEP CS Technology Support", note: "Supervisor",
      dates: "Aug 2025 — Aug 2026", place: "El Paso, TX",
      bullets: [
        "Developed an automated application that generates electronic door access for faculty, staff and students, cutting manual processing time by 60%.",
        "Coordinated a team of 7 student technicians and oversaw inventory of 200+ equipment items."
      ],
      tags: ["Automation", "Leadership", "IT"]
    },
    {
      title: "Undergraduate Research Assistant", org: "FASE Lab, UTEP", note: "Advisor: Dr. Marcelo Frias",
      dates: "Fall 2025 — Spring 2026", place: "El Paso, TX",
      bullets: [
        "Enhanced TACO, a SAT-based tool for verifying JML-annotated Java code, increasing verification effectiveness by 40% and uncovering 20 previously undetected bugs across test suites.",
        "Optimized SAT-solver performance by implementing symmetry-breaking predicates, reducing the search space by 30% and accelerating verification by 50%, contributing to more scalable formal analysis."
      ],
      tags: ["Java", "JML", "SAT Solvers", "Formal Verification"]
    },
    {
      title: "Undergraduate Research Assistant", org: "UTEP", note: "Advisor: Dr. Anantaa Kotal",
      dates: "Summer 2025", place: "El Paso, TX",
      bullets: [
        "Designed and deployed a pipeline for redacting personally identifiable information (PII) using fine-tuned open-source LLMs integrated with Retrieval Augmented Generation (RAG), improving anonymization performance and generalization.",
        "Developed and benchmarked models with Hugging Face Transformers and LangChain to balance accuracy, latency and scalability, contributing to ethical data processing frameworks for sensitive information."
      ],
      tags: ["LLMs", "RAG", "Hugging Face", "LangChain"]
    },
    {
      title: "STEM Instructor Intern", org: "Lavner Education", note: "",
      dates: "Jun 2024 — Aug 2024", place: "Austin, TX",
      bullets: [
        "Taught STEM and programming to students ages 6 to 14, in classroom settings and one-on-one tutoring, helping improve their academic performance.",
        "Assisted with advanced code debugging, 3D modeling and 3D printing.",
        "Provided technical support to staff and students, and managed weekly inventory and project backups to keep labs running smoothly."
      ],
      tags: ["Teaching", "Programming", "3D Printing"]
    },
    {
      title: "Undergraduate Assistant", org: "UTEP CS Technology Support", note: "",
      dates: "Nov 2023 — Jun 2024", place: "El Paso, TX",
      bullets: [
        "Provided technical support to 50+ CS students, faculty and researchers, coordinating weekly assistance for 20+ people and resolving hardware and software issues, reducing recurring technical problems by 30%.",
        "Managed a database of 200+ equipment items in MS Access, streamlining the loaning process and improving tracking accuracy by 25%."
      ],
      tags: ["IT Support", "MS Access"]
    }
  ],
  extraExperience: [],
  leadership: [
    { title: "President", org: "CodeCore", dates: "Sep 2025 — Present", text: "Co-founded with friends and grew it from 3 founders to 18 officers, 20+ events and 100+ students. We also visit Scottsdale Elementary weekly, introducing about 20 children to programming, logic and robotics." },
    { title: "CAHSI Undergraduate Advocate", org: "Computing Alliance of Hispanic-Serving Institutions", dates: "Jul 2025 — Present", text: "Visit 5–10 classes each semester to share scholarships, internships, research and mentorship opportunities, and organize workshops and peer mentorship." },
    { title: "Project Manager", org: "Girls Who Code at UTEP", dates: "Jan 2025 — Present", text: "Coordinate technical projects and workshops that give women a supportive space to learn and collaborate." },
    { title: "Mentor", org: "Google Developer Groups on Campus: UTEP", dates: "Spring 2025 — Fall 2025", text: "Mentored a UTEP CS student with weekly one-on-one guidance on coursework, career development and technical skills, plus resume reviews and interview preparation that helped them land 2+ internship opportunities." },
    { title: "HACU Ambassador · Voces Nuevas", org: "Hispanic Association of Colleges and Universities", dates: "2026", text: "Connect students with academic, research and career opportunities." }
  ],
  publications: [
    { status: "Published · MDPI Metals 2026", title: "Data-Efficient Prediction of Mechanical Properties in PBF-LB/M AlSi10Mg Using Machine Learning and Synthetic Data",
      authors: "J. Rivas, J. Hermosillo, R. Salazar, C. Terrazas-Nájera, F. Medina, J. P. Carney, F. Xu", url: "https://www.mdpi.com/2075-4701/16/11/1196" },
    { status: "In progress", title: "Predicting Yield Strength of Sub-Sized and Standard-Sized Solution-Annealed SS316 at Room Temperature",
      authors: "J. Hermosillo, D. V. Pillai, A. Vakanski, J. W. Merickel, Y. Tang, F. Xu, R. Song", url: "" }
  ],
  projects: [
    { icon: "✋", name: "Hand Gestures", text: "Browser extension to navigate the web and control videos with hand gestures, using the webcam and Google MediaPipe.",
      tags: ["Python", "MediaPipe", "OpenCV"], code: "https://github.com/johanahermosillo/Hand_Gestures", demo: "demos/hand-gestures/" },
    { icon: "📄", name: "AI-Powered Resume Screener", text: "Flask + NLP web app analyzing 100+ resumes with 90% keyword-detection accuracy and real-time, personalized feedback, cutting manual screening by 70%.",
      tags: ["Flask", "Pandas", "NLP"], code: "https://github.com/johanahermosillo/AI-Powered-Resume-Screener", demo: "demos/resume-screener/" },
    { icon: "🎥", name: "AI Video Insight Tool", text: "Computer vision pipeline that batches video frames to GPT-4o for scene interpretation, movement analysis and feedback, running 60% faster with concurrency.",
      tags: ["OpenCV", "GPT-4o", "Concurrency"], code: "https://github.com/johanahermosillo/AI-Video-Insight-Tool", demo: "demos/video-insight/" },
    { icon: "🧭", name: "Opportunity Matcher", text: "Bilingual (EN/ES) AI recommender that matches computing students with scholarships, internships, research programs and conferences, using semantic search with a multilingual embedding model that runs entirely in the browser.",
      tags: ["Transformers.js", "Embeddings", "NLP"], code: "https://github.com/johanahermosillo/johanahermosillo.github.io/tree/main/demos/opportunity-matcher", demo: "demos/opportunity-matcher/" }
  ],
  awards: [
    ["🏆", "CAHSI Scholar", "2026"],
    ["🎙️", "HACU Voces Nuevas Program", "2026"],
    ["💜", "Kamala Scholar", "2025"],
    ["🎓", "HACU Scholar", "2024 – 2025"],
    ["🌸", "AnitaB.org Scholarship", "Grace Hopper 2025"],
    ["🥇", "CAHSI Data Analytics Challenge", "1st Place"],
    ["🥇", "Steele Consulting Inc. Hackathon", "1st Place · 2025"],
    ["🏅", "El Paso AI Hackathon", "1st in El Paso Electric challenge · 4th overall · 2025"],
    ["⭐", "CodeCore: New Student Organization of the Year", "UTEP Student Leadership Awards 2026"],
    ["📜", "Dean's List", "Fall 2023 – Fall 2026"]
  ],
  conferences: [
    ["👩‍💻", "Grace Hopper Celebration · Chicago", "2025"],
    ["🌎", "HACU Annual Conference · Aurora, CO", "2025 · 2026"],
    ["🔬", "Great Minds in STEM · Albuquerque", "2024 – 2026 · presented research in 2026"],
    ["🧪", "COURI Symposium · UTEP", "Poster presentation · 2026"]
  ],
  // Opening paragraph of "My Story".
  storyIntro: [
    "I'm someone who falls in love with problems. Computer science and technology give me a way to turn curiosity into something real, a model that predicts how a metal will behave, a tool that saves someone hours of work, a workshop where a student finally gets it. Every line of code is a chance to make something better than it was yesterday.",
    "But what moves me most is people. I love helping others learn, grow and find their place, because I know how much one person's encouragement can change a path. I'm deeply grateful to the mentors, professors, friends and family who believed in me, opened doors and lifted me up to get where I am today. None of this was a solo journey.",
    "That's why I want to give it all back to my community. Every opportunity I've received is one I want to share, so the next student who feels unsure of where they belong knows that they do, and that their dreams are worth chasing. Keep learning, keep showing up, and never be afraid to take up space.",
    "I came to UTEP to build a future for myself; I hope to leave having helped others believe they can build one, too."
  ],
  // "My Story" chapters, NEWEST FIRST. imgs = files in assets/story/. Quotes are Johana's own words from her LinkedIn posts.
  story: [
    { when: "Fall 2026", place: "UTEP", imgs: ["utep-dinners-1.jpg","utep-dinners-2.jpg","utep-dinners-3.jpg","utep-dinners-4.jpg","utep-dinners-5.jpg"],
      title: "Presidents' Dinner & Scholars Dinner",
      text: "Two celebrations in one season: the 37th Presidents' Dinner for student organization presidents across campus, and the UTEP Scholars Dinner celebrating academic excellence.",
      quote: "Challenge myself to become a better version of who I am." },
    { when: "Fall 2026", place: "Albuquerque, NM", imgs: ["gmis-2026-1.jpg","gmis-2026-2.jpg","gmis-2026-3.jpg","gmis-2026-4.jpg","gmis-2026-5.jpg","gwc-gmis-2026-1.jpg"],
      title: "Great Minds in STEM 2026",
      text: "I came back to GMiS as a CAHSI Scholar to present our research, during CAHSI's 20th anniversary. I reunited with my fellow CAHSI Advocates, and our Girls Who Code at UTEP members were recognized at the conference.",
      quote: "I am leaving GMiS with so much gratitude, motivation, and excitement for what comes next." },
    { when: "Fall 2026", place: "CAHSI", imgs: ["cahsi-spotlight-1.jpg"],
      title: "CAHSI Student Spotlight",
      text: "CAHSI featured me in its Student Spotlight for winning 1st place in the CAHSI Data Analytics Challenge.",
      quote: "" },
    { when: "Summer 2026", place: "Idaho National Laboratory", imgs: [],
      title: "Research with Idaho National Laboratory",
      text: "Through a UTEP × Idaho National Laboratory collaboration, I spent the summer researching machine learning to predict the mechanical properties of stainless steel.",
      quote: "" },
    { when: "Spring 2026", place: "COURI Symposium · UTEP", imgs: ["couri-poster-1.jpg","couri-poster-2.jpg"],
      title: "My first research poster",
      text: "I presented Predicting the Mechanical Properties of Aluminum Alloys Using Machine Learning and Data Augmentation Techniques, with my mentor Dr. Fei Xu.",
      quote: "It reminded me why I love what I do." },
    { when: "Spring 2026", place: "UTEP Student Leadership Awards", imgs: ["codecore-award-1.jpg"],
      title: "CodeCore: New Student Organization of the Year",
      text: "The organization I co-founded with my friends, which grew from 3 founders to 18 officers, 20+ events and 100+ students, won New Student Organization of the Year 2026.",
      quote: "" },
    { when: "Spring 2026", place: "UTEP", imgs: ["faculty-panel-1.jpg","faculty-panel-2.jpg","faculty-panel-3.jpg","faculty-panel-4.jpg","faculty-panel-5.jpg","faculty-panel-6.jpg"],
      title: "Explore Your Path: Faculty Panel",
      text: "CAHSI × CodeCore brought four faculty members together to share honest advice: what they wish students did more often, and the questions students are afraid to ask.",
      quote: "A space where faculty opened up in a real and relatable way." },
    { when: "Spring 2026", place: "El Paso Science Festival", imgs: ["science-festival-panel-1.jpg"],
      title: "Leading a student panel on AI",
      text: "I moderated a student panel about artificial intelligence, guiding the conversation and the audience's questions.",
      quote: "" },
    { when: "Spring 2026", place: "UTEP", imgs: ["explore-your-path-1.jpg","explore-your-path-2.jpg","explore-your-path-3.jpg","explore-your-path-4.jpg","explore-your-path-5.jpg","explore-your-path-6.jpg"],
      title: "Explore Your Path",
      text: "As a CAHSI Advocate, I hosted a workshop to help CS students understand the program's concentrations and choose their path, with Dr. Oscar Mondragon, Dr. Fei Xu and Dr. Salamah Salamah.",
      quote: "" },
    { when: "Fall 2025", place: "Chicago, IL", imgs: ["grace-hopper-2025-1.jpg","grace-hopper-2025-2.jpg","grace-hopper-2025-3.jpg","grace-hopper-2025-4.jpg","grace-hopper-2025-5.jpg"],
      title: "Grace Hopper Celebration",
      text: "I attended GHC as an AnitaB.org scholarship recipient and Kamala Scholar, connecting with Cloudflare, Disney, InterSystems, Two Sigma and Roblox.",
      quote: "Being part of a community that empowers women in tech." },
    { when: "Fall 2025", place: "Aurora, CO", imgs: ["hacu-2025-1.jpg","hacu-2025-2.jpg","hacu-2025-3.jpg","hacu-2025-4.jpg","hacu-2025-5.jpg","hacu-2025-6.jpg"],
      title: "HACU 39th Annual Conference",
      text: "I attended as a HACU Scholar, sponsored by Capital One, and met HACU's Interim CEO, Dr. John Moder.",
      quote: "" },
    { when: "Fall 2025", place: "El Paso, TX", imgs: ["ai-hackathon-1.jpg","ai-hackathon-2.jpg","ai-hackathon-3.jpg"],
      title: "El Paso's largest AI hackathon",
      text: "Our team took on the El Paso Electric challenge and won 1st place in our category and 4th place overall.",
      quote: "I couldn't have asked for a better team." },
    { when: "Fall 2025", place: "San Diego, CA", imgs: ["gmis-2025-1.jpg","gmis-2025-2.jpg","gmis-2025-3.jpg","gmis-2025-4.jpg","gmis-2025-5.jpg","gmis-2025-6.jpg"],
      title: "GMiS 2025: 1st place, Data Analytics Challenge",
      text: "As a CAHSI Advocate, I met advocates from across the country and won first place in the CAHSI Data Analytics Challenge.",
      quote: "More motivated than ever to continue growing in the world of technology and data science." },
    { when: "Summer 2025", place: "McLean, Virginia", imgs: ["capital-one-launchpad-1.jpg","capital-one-launchpad-2.jpg","capital-one-launchpad-3.jpg","capital-one-launchpad-4.jpg","capital-one-launchpad-5.jpg","capital-one-launchpad-6.jpg"],
      title: "Capital One Launchpad",
      text: "Through HACU and Capital One, I joined peers from across the country and led my team, Innov8, in the program's case study competition.",
      quote: "Sometimes all it takes is one moment, one team, or one opportunity to remind you of your purpose." },
    { when: "Spring 2025", place: "UTEP", imgs: ["gdg-mentor-1.jpg"],
      title: "Google Developer Groups mentor",
      text: "I was accepted as a mentor for the GDG on Campus: UTEP mentorship program, guiding fellow students in their tech journeys.",
      quote: "" },
    { when: "Spring 2025", place: "El Paso, TX", imgs: ["steele-hackathon-1.jpg","steele-hackathon-2.jpg","steele-hackathon-3.jpg","steele-hackathon-4.jpg","steele-hackathon-5.jpg"],
      title: "1st place: Steele Consulting Hackathon",
      text: "My teammates Adan Zamorano, Omar Sosa and I won first place. It was challenging, intense and full of learning.",
      quote: "This hackathon was not just about coding, it was about teamwork, problem-solving, and growth." },
    { when: "Spring 2025", place: "UTEP", imgs: ["bloomberg-tech-lab-1.jpg"],
      title: "Bloomberg Tech Lab on Campus",
      text: "I was accepted into the 2025 Bloomberg Tech Lab, collaborating with Bloomberg engineers on real-world technical challenges.",
      quote: "" },
    { when: "Spring 2025", place: "UTEP", imgs: ["gwc-officer-1.jpg"],
      title: "Joining Girls Who Code at UTEP",
      text: "I became an officer of Girls Who Code at UTEP, where I now coordinate projects and workshops as Project Manager.",
      quote: "" },
    { when: "Fall 2024", place: "Fort Worth, TX", imgs: ["gmis-2024-1.jpg","gmis-2024-2.jpg","gmis-2024-3.jpg","gmis-2024-4.jpg","gmis-2024-5.jpg","gmis-2024-6.jpg"],
      title: "GMiS 2024: my first big STEM conference",
      text: "I met recruiters from Northrop Grumman, Esri, Google and BNSF Railway, and competed in the CAHSI Cybersecurity Hackathon. For the first time, I felt surrounded by people who shared my experience as a Hispanic woman in computing.",
      quote: "It reaffirmed my commitment to pursuing a career in STEM." },
    { when: "Summer 2024", place: "AI4ALL · Austin, TX", imgs: ["ai4all-ignite-1.jpg"],
      title: "AI4ALL Ignite & teaching STEM",
      text: "I was accepted into the AI4ALL Ignite AI Fellowship (Computer Vision track), and interned as a STEM instructor at Lavner Education in Austin, teaching programming and STEM to students ages 6 to 14.",
      quote: "" },
    { when: "Fall 2023", place: "Chihuahua → El Paso", imgs: [],
      title: "Where it all started",
      text: "I moved from Chihuahua, Mexico to study Computer Science at UTEP, and in December 2023 joined the CS Technical Support team, where I'd later become Team Lead.",
      quote: "" }
  ],
  facts: [
    "I moderated a student AI panel at the El Paso Science Festival.",
    "CodeCore, the org I lead, is UTEP's New Student Organization of the Year 2026.",
    "My yield-strength model for stainless steel reaches R² = 0.956.",
    "I've hosted two Explore Your Path events for CS students.",
    "I went to Grace Hopper 2025 as an AnitaB.org scholarship recipient.",
    "My hackathon team won 1st in the El Paso Electric challenge.",
    "I code in 12 languages, from Python to Haskell.",
    "This summer I did research with Idaho National Laboratory.",
    "I've made the Dean's List every semester since Fall 2023.",
    "CodeCore grew from 3 founders to 18 officers and 100+ students.",
    "Every week we visit Scottsdale Elementary to teach kids programming and robotics.",
    "I grew up in Chihuahua, Mexico, and I hope to bring what I learn back there."
  ],
  orgsStrip: ["UTEP", "AIM2Science", "CAHSI", "HACU", "Grace Hopper", "Great Minds in STEM", "Girls Who Code", "AI4ALL", "Meta", "Capital One", "CodePath"],
  skills: {
    "Languages": ["Python", "Java", "C++", "C", "JavaScript", "TypeScript", "SQL", "HTML", "CSS", "Dart", "Haskell", "PHP", "VBA"],
    "ML & AI": ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "Hugging Face", "LangChain", "LLM fine-tuning", "RAG", "Claude API", "OpenAI API", "SHAP", "TabPFN", "OpenCV", "MediaPipe"],
    "Data & Backend": ["Pandas", "NumPy", "SciPy", "Matplotlib", "Seaborn", "Jupyter", "Flask", "FastAPI", "PostgreSQL", "Supabase", "MS Access"],
    "Web": ["React", "Three.js", "Tailwind CSS", "Vite", "Node.js", "Vercel"],
    "Research Methods": ["Data augmentation (SMOGN, CTGAN, TVAE)", "Gaussian Process Regression", "Feature importance", "SAT solvers", "Formal verification (JML)", "PDF data extraction"],
    "Tools": ["Git", "GitHub", "Docker", "Linux/Unix", "pytest", "Figma", "Arduino", "3D printing"]
  }
};

// Logos (files in assets/logos/). The first keyword found in a text picks the logo.
window.LOGOS = [
  ["CodeCore","codecore.jpg"],["Girls Who Code","gwc-utep.jpg"],["GWC","gwc-utep.jpg"],["CAHSI","cahsi.jpg"],["Computing Alliance","cahsi.jpg"],
  ["HACU","hacu.jpg"],["Hispanic Association","hacu.jpg"],["Kamala","anitab.jpg"],["AnitaB","anitab.jpg"],["Grace Hopper","anitab.jpg"],
  ["Great Minds","gmis.jpg"],["GMiS","gmis.jpg"],["AI4ALL","ai4all.jpg"],["CodePath","codepath.jpg"],["Meta","meta.svg"],
  ["Capital One","capital-one.svg"],["Idaho National","inl.jpg"],["Keck","keck.jpg"],["Bloomberg","bloomberg.jpg"],["Google Developer","gdg.jpg"],["GDG","gdg.jpg"],["Steele","steele.jpg"],["El Paso Electric","epe.jpg"],["Lavner","lavner.jpg"],["MDPI","mdpi.svg"],["AIM2Science","utep.jpg"],["COURI","utep.jpg"],["Dean's List","utep.jpg"],["UTEP","utep.jpg"]
];

// tiny helpers shared by the designs
window.H = {
  link(url, label, cls = "") { return url ? `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${label}</a>` : ""; },
  chips(arr, cls = "chip") { return arr.map(t => `<span class="${cls}">${t}</span>`).join(""); },
  logoFor(text) { for (const [k, f] of window.LOGOS) if (new RegExp("\\b" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(text)) return f; return ""; },
  logo(text, cls = "logo") { const f = this.logoFor(text); return f ? `<img class="${cls}" src="assets/logos/${f}" alt="" loading="lazy">` : ""; },
  merge(base, over) {
    if (over === null || over === undefined) return base;
    if (Array.isArray(base)) return base.map((b, i) => this.merge(b, over[i]));
    if (base && typeof base === "object") { const r = { ...base }; for (const k in over) r[k] = this.merge(base[k], over[k]); return r; }
    return over;
  },
  fill(map) { for (const [id, html] of Object.entries(map)) { const el = document.getElementById(id); if (el) el.innerHTML = html; } }
};
