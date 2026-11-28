// Spanish version of the content. Only text fields are listed; everything else (links, images, logos) comes from content.js.
// Arrays of objects are merged item by item, in the same order as content.js.
window.P_ES = {
  roles: ["Investigadora en ML", "Ingeniera de Software", "CS @ UTEP", "Ganadora de hackathons", "Presidenta de CodeCore"],
  tagline: "Estudiante de Ciencias de la Computación en UTEP, en el programa Fast Track BS/MS en Inteligencia Artificial. Desarrollo machine learning para ciencia de materiales, herramientas de IA para las personas y comunidades donde más latinas programan.",
  location: "El Paso, Texas",
  about: "Soy una científica de la computación a la que le encanta crear cosas que hagan la diferencia. Mi trabajo está donde la inteligencia artificial se encuentra con el mundo real, entreno modelos de machine learning para investigación en ciencia de materiales, desarrollo herramientas con IA que hacen más fáciles las tareas del día a día y convierto ideas en proyectos. Más allá del código, lidero y soy mentora, ayudo a crear espacios donde los estudiantes aprenden juntos, se sienten apoyados y descubren de lo que son capaces.",
  stats: [
    { l: "GPA · Dean's List '23–'26" },
    { l: "R² en resistencia a la fluencia de SS316" },
    { l: "artículo publicado" },
    { l: "primeros lugares" }
  ],
  interests: [
    [null, "Machine Learning"], [null, "Inteligencia Artificial"], [null, "Ciencia de Datos"], [null, "Visión por Computadora"],
    [null, "NLP y LLMs"], [null, "Informática de Materiales"], [null, "Desarrollo Web"], [null, "Mujeres en Tecnología"]
  ],
  education: {
    school: "The University of Texas at El Paso (UTEP)",
    degree: "B.S. en Ciencias de la Computación, Programa Fast Track BSCS/MSAI",
    dates: "Graduación esperada: mayo 2027",
    honors: "Dean's List, otoño 2023 – otoño 2026",
    coursework: ["Machine Learning", "Minería de Datos", "Ingeniería de Requerimientos de Software", "Sistemas Operativos", "Lenguajes de Programación", "Estructuras de Datos y Algoritmos", "Organización de Computadoras", "Programación Orientada a Objetos Avanzada"]
  },
  certifications: [
    [null, "Database Engineer", "Meta"],
    [null, "AI4ALL", "Programa de educación en IA"],
    [null, "CodePath", "Preparación para entrevistas técnicas"],
    [null, "Capital One Launchpad", "McLean, Virginia · Verano 2025"]
  ],
  experience: [
    {
      title: "Asistente de Investigación de Licenciatura", note: "Asesora: Dra. Fei Xu",
      dates: "Oct 2025 — Presente",
      projects: [
        { dates: "Verano 2026", bullets: [
            "Desarrollé modelos de machine learning para predecir la resistencia a la fluencia del acero SS316 recocido usando 134 registros de tensión de la literatura y 25 variables de composición, geometría y prueba.",
            "Comparé 9 algoritmos de machine learning y apliqué aumento de datos SMOGN, alcanzando un R² de 0.956 e identificando los efectos de la composición de la aleación, el tamaño de grano, la geometría de la probeta y la velocidad de deformación en el desempeño mecánico."
          ] },
        { dates: "Otoño 2025 — Primavera 2026", note: "Colaboración entre Computer Science y el Keck Center de UTEP",
          bullets: [
            "Comparé 9 modelos de machine learning, incluyendo XGBoost, Random Forest, Regresión de Procesos Gaussianos, redes neuronales y arquitecturas basadas en transformers, para predecir propiedades mecánicas de aleaciones fabricadas por manufactura aditiva.",
            "Apliqué aumento de datos sintéticos (SMOGN, CTGAN y TVAE) en distintas proporciones e hice análisis de importancia de variables para mejorar la generalización y el desempeño predictivo de los modelos."
          ] }
      ]
    },
    {
      title: "Técnica Estudiantil · Líder de Equipo", note: "Supervisora",
      dates: "Ago 2025 — Ago 2026",
      bullets: [
        "Desarrollé una aplicación automatizada que genera accesos electrónicos a puertas para profesores, personal y estudiantes, reduciendo 60% el tiempo de proceso manual.",
        "Coordiné un equipo de 7 técnicos estudiantiles y supervisé el inventario de más de 200 equipos."
      ],
      tags: ["Automatización", "Liderazgo", "IT"]
    },
    {
      title: "Asistente de Investigación de Licenciatura", note: "Asesoría: Dr. Marcelo Frias",
      dates: "Otoño 2025 — Primavera 2026",
      bullets: [
        "Mejoré TACO, una herramienta basada en SAT para verificar código Java anotado con JML, aumentando 40% la efectividad de la verificación y encontrando 20 bugs que no se habían detectado en los test suites.",
        "Optimicé el desempeño del SAT solver implementando predicados de ruptura de simetría, reduciendo 30% el espacio de búsqueda y acelerando 50% la verificación, para un análisis formal más escalable."
      ],
      tags: ["Java", "JML", "SAT Solvers", "Verificación Formal"]
    },
    {
      title: "Asistente de Investigación de Licenciatura", note: "Asesoría: Dr. Anantaa Kotal",
      dates: "Verano 2025",
      bullets: [
        "Diseñé y desplegué un pipeline para ocultar información personal identificable (PII) usando LLMs open source con fine-tuning integrados con Retrieval Augmented Generation (RAG), mejorando el desempeño y la generalización de la anonimización.",
        "Desarrollé y comparé modelos con Hugging Face Transformers y LangChain para equilibrar precisión, latencia y escalabilidad, contribuyendo a marcos éticos para procesar información sensible."
      ],
      tags: ["LLMs", "RAG", "Hugging Face", "LangChain"]
    },
    {
      title: "Instructora de STEM (Internship)",
      dates: "Jun 2024 — Ago 2024",
      bullets: [
        "Enseñé STEM y programación a estudiantes de 6 a 14 años, en grupo y en tutorías uno a uno, ayudándolos a mejorar su desempeño académico.",
        "Apoyé con depuración de código avanzada, modelado 3D e impresión 3D.",
        "Di soporte técnico a personal y estudiantes, y administré el inventario semanal y los respaldos de proyectos para que los laboratorios funcionaran sin problemas."
      ],
      tags: ["Enseñanza", "Programación", "Impresión 3D"]
    },
    {
      title: "Asistente Estudiantil",
      dates: "Nov 2023 — Jun 2024",
      bullets: [
        "Di soporte técnico a más de 50 estudiantes, profesores e investigadores de CS, coordinando asistencia semanal para más de 20 personas y resolviendo problemas de hardware y software, reduciendo 30% los problemas técnicos recurrentes.",
        "Administré una base de datos de más de 200 equipos en MS Access, agilizando el proceso de préstamo y mejorando 25% la precisión del seguimiento."
      ],
      tags: ["Soporte IT", "MS Access"]
    }
  ],
  leadership: [
    { title: "Presidenta", dates: "Sep 2025 — Presente", text: "La cofundé con mis amigos y creció de 3 fundadores a 18 officers, más de 20 eventos y más de 100 estudiantes. También visitamos cada semana la primaria Scottsdale Elementary para enseñar programación, lógica y robótica a unos 20 niños." },
    { title: "CAHSI Undergraduate Advocate", dates: "Jul 2025 — Presente", text: "Visito de 5 a 10 clases cada semestre para compartir becas, internships, investigación y mentorías, y organizo talleres y mentoría entre pares." },
    { title: "Project Manager", dates: "Ene 2025 — Presente", text: "Coordino proyectos técnicos y talleres que dan a las mujeres un espacio de apoyo para aprender y colaborar." },
    { title: "Mentora", dates: "Primavera 2025 — Otoño 2025", text: "Fui mentora de un estudiante de CS de UTEP con sesiones semanales uno a uno sobre materias, desarrollo profesional y habilidades técnicas, además de revisión de currículum y preparación para entrevistas que le ayudaron a conseguir más de 2 oportunidades de internship." },
    { title: "HACU Ambassador · Voces Nuevas", dates: "2026", text: "Conecto a estudiantes con oportunidades académicas, de investigación y profesionales." }
  ],
  publications: [
    { status: "Publicado · MDPI Metals 2026", title: "Data-Efficient Prediction of Mechanical Properties in PBF-LB/M AlSi10Mg Using Machine Learning and Synthetic Data" },
    { status: "En progreso", title: "Predicting Yield Strength of Sub-Sized and Standard-Sized Solution-Annealed SS316 at Room Temperature" }
  ],
  projects: [
    { text: "Extensión de navegador para navegar en la web y controlar videos con gestos de las manos, usando la cámara y Google MediaPipe." },
    { text: "App web con Flask + NLP que analiza más de 100 currículums con 90% de precisión en detección de palabras clave y retroalimentación personalizada en tiempo real, reduciendo 70% la revisión manual." },
    { text: "Pipeline de visión por computadora que envía cuadros de video en lotes a GPT-4o para interpretar escenas, analizar movimiento y dar retroalimentación, 60% más rápido gracias a la concurrencia.", tags: ["OpenCV", "GPT-4o", "Concurrencia"] },
    { name: "Buscador de Oportunidades", text: "Recomendador bilingüe (EN/ES) con IA que conecta a estudiantes de computación con becas, internships, programas de investigación y conferencias, usando búsqueda semántica con un modelo multilingüe que corre completo en el navegador." }
  ],
  awards: [
    [null, "CAHSI Scholar", "2026"],
    [null, "HACU Voces Nuevas Program", "2026"],
    [null, "Kamala Scholar", "2025"],
    [null, "HACU Scholar", "2024 – 2025"],
    [null, "Beca AnitaB.org", "Grace Hopper 2025"],
    [null, "CAHSI Data Analytics Challenge", "1er lugar"],
    [null, "Steele Consulting Inc. Hackathon", "1er lugar · 2025"],
    [null, "El Paso AI Hackathon", "1er lugar en el reto de El Paso Electric · 4to general · 2025"],
    [null, "CodeCore: Nueva Organización Estudiantil del Año", "UTEP Student Leadership Awards 2026"],
    [null, "Dean's List", "Otoño 2023 – otoño 2026"]
  ],
  conferences: [
    [null, "Grace Hopper Celebration · Chicago", "2025"],
    [null, "HACU Annual Conference · Aurora, CO", "2025 · 2026"],
    [null, "Great Minds in STEM · Albuquerque", "2024 – 2026 · presenté investigación en 2026"],
    [null, "COURI Symposium · UTEP", "Presentación de póster · 2026"]
  ],
  storyIntro: [
    "Soy alguien que se enamora de los problemas. La computación y la tecnología me dan una forma de convertir la curiosidad en algo real, un modelo que predice cómo se comportará un metal, una herramienta que le ahorra horas de trabajo a alguien, un taller donde por fin a un estudiante le hace clic. Cada línea de código es una oportunidad de hacer algo mejor que ayer.",
    "Pero lo que más me mueve son las personas. Me encanta ayudar a otros a aprender, crecer y encontrar su lugar, porque sé cuánto puede cambiar un camino con el apoyo de una sola persona. Estoy profundamente agradecida con los mentores, profesores, amigos y familia que creyeron en mí, me abrieron puertas y me impulsaron a llegar a donde estoy hoy. Nada de esto lo logré sola.",
    "Por eso quiero regresarle todo a mi comunidad. Cada oportunidad que he recibido es una que quiero compartir, para que el próximo estudiante que dude de si pertenece sepa que sí, y que sus sueños valen la pena. Sigue aprendiendo, sigue presentándote y nunca tengas miedo de ocupar tu espacio.",
    "Llegué a UTEP a construir un futuro para mí; espero irme habiendo ayudado a otros a creer que también pueden construir el suyo."
  ],
  story: [
    { when: "Otoño 2026", title: "Presidents' Dinner y Scholars Dinner", text: "Dos celebraciones en una temporada: la 37ª Presidents' Dinner para presidentes de organizaciones estudiantiles de todo el campus, y la UTEP Scholars Dinner, que celebra la excelencia académica.", quote: "Retarme a ser una mejor versión de quien soy." },
    { when: "Otoño 2026", title: "Great Minds in STEM 2026", text: "Regresé a GMiS como CAHSI Scholar para presentar nuestra investigación, en el 20 aniversario de CAHSI. Me reencontré con otros CAHSI Advocates, y nuestras integrantes de Girls Who Code at UTEP fueron reconocidas en la conferencia.", quote: "Me voy de GMiS con mucha gratitud, motivación y emoción por lo que viene." },
    { when: "Otoño 2026", title: "CAHSI Student Spotlight", text: "CAHSI me destacó en su Student Spotlight por ganar el 1er lugar en el CAHSI Data Analytics Challenge." },
    { when: "Verano 2026", title: "Investigación con Idaho National Laboratory", text: "Gracias a una colaboración entre UTEP e Idaho National Laboratory, pasé el verano investigando machine learning para predecir las propiedades mecánicas del acero inoxidable." },
    { when: "Primavera 2026", title: "Mi primer póster de investigación", text: "Presenté Predicting the Mechanical Properties of Aluminum Alloys Using Machine Learning and Data Augmentation Techniques, con mi mentora, la Dra. Fei Xu.", quote: "Me recordó por qué amo lo que hago." },
    { when: "Primavera 2026", title: "CodeCore: Nueva Organización Estudiantil del Año", text: "La organización que cofundé con mis amigos, que creció de 3 fundadores a 18 officers, más de 20 eventos y más de 100 estudiantes, ganó New Student Organization of the Year 2026." },
    { when: "Primavera 2026", title: "Explore Your Path: Panel de Profesores", text: "CAHSI × CodeCore reunió a cuatro profesores para compartir consejos honestos: lo que les gustaría que los estudiantes hicieran más seguido y las preguntas que los estudiantes tienen miedo de hacer.", quote: "Un espacio donde los profesores se abrieron de una forma real y cercana." },
    { when: "Primavera 2026", title: "Moderando un panel estudiantil sobre IA", text: "Moderé un panel de estudiantes sobre inteligencia artificial, guiando la conversación y las preguntas del público." },
    { when: "Primavera 2026", title: "Explore Your Path", text: "Como CAHSI Advocate, organicé un taller para ayudar a los estudiantes de CS a entender las concentraciones del programa y elegir su camino, con el Dr. Oscar Mondragon, la Dra. Fei Xu y el Dr. Salamah Salamah." },
    { when: "Otoño 2025", title: "Grace Hopper Celebration", text: "Asistí a GHC con la beca de AnitaB.org y como Kamala Scholar, y conecté con Cloudflare, Disney, InterSystems, Two Sigma y Roblox.", quote: "Ser parte de una comunidad que empodera a las mujeres en tecnología." },
    { when: "Otoño 2025", title: "39ª Conferencia Anual de HACU", text: "Asistí como HACU Scholar, patrocinada por Capital One, y conocí al CEO interino de HACU, el Dr. John Moder." },
    { when: "Otoño 2025", title: "El hackathon de IA más grande de El Paso", text: "Nuestro equipo tomó el reto de El Paso Electric y ganamos el 1er lugar de nuestra categoría y el 4to lugar general.", quote: "No pude haber pedido un mejor equipo." },
    { when: "Otoño 2025", title: "GMiS 2025: 1er lugar en el Data Analytics Challenge", text: "Como CAHSI Advocate, conocí a advocates de todo el país y gané el primer lugar en el CAHSI Data Analytics Challenge.", quote: "Más motivada que nunca para seguir creciendo en el mundo de la tecnología y la ciencia de datos." },
    { when: "Verano 2025", title: "Capital One Launchpad", text: "Gracias a HACU y Capital One, conviví con estudiantes de todo el país y lideré a mi equipo, Innov8, en la competencia de caso de estudio del programa.", quote: "A veces basta un momento, un equipo o una oportunidad para recordarte tu propósito." },
    { when: "Primavera 2025", title: "Mentora de Google Developer Groups", text: "Me aceptaron como mentora en el programa de mentoría de GDG on Campus: UTEP, para guiar a otros estudiantes en su camino en la tecnología." },
    { when: "Primavera 2025", title: "1er lugar: Steele Consulting Hackathon", text: "Mis compañeros Adan Zamorano, Omar Sosa y yo ganamos el primer lugar. Fue retador, intenso y lleno de aprendizaje.", quote: "Este hackathon no fue solo de programar, fue de trabajo en equipo, resolver problemas y crecer." },
    { when: "Primavera 2025", title: "Bloomberg Tech Lab on Campus", text: "Me aceptaron en el Bloomberg Tech Lab 2025, colaborando con ingenieros de Bloomberg en retos técnicos reales." },
    { when: "Primavera 2025", title: "Mi llegada a Girls Who Code at UTEP", text: "Me convertí en officer de Girls Who Code at UTEP, donde ahora coordino proyectos y talleres como Project Manager." },
    { when: "Otoño 2024", title: "GMiS 2024: mi primera gran conferencia STEM", text: "Conocí a reclutadores de Northrop Grumman, Esri, Google y BNSF Railway, y competí en el CAHSI Cybersecurity Hackathon. Por primera vez me sentí rodeada de personas que compartían mi experiencia como mujer hispana en la computación.", quote: "Reafirmó mi compromiso de seguir una carrera en STEM." },
    { when: "Verano 2024", title: "AI4ALL Ignite y enseñando STEM", text: "Me aceptaron en el AI4ALL Ignite AI Fellowship (track de Visión por Computadora), e hice un internship como instructora de STEM en Lavner Education en Austin, enseñando programación y STEM a estudiantes de 6 a 14 años." },
    { when: "Otoño 2023", title: "Donde todo empezó", text: "Me mudé de Chihuahua, México, para estudiar Ciencias de la Computación en UTEP, y en diciembre de 2023 entré al equipo de CS Technical Support, donde después sería Team Lead." }
  ],
  facts: [
    "Moderé un panel estudiantil de IA en el El Paso Science Festival.",
    "CodeCore, la organización que lidero, es la Nueva Organización Estudiantil del Año 2026 de UTEP.",
    "Mi modelo de resistencia a la fluencia del acero inoxidable alcanza R² = 0.956.",
    "He organizado dos eventos Explore Your Path para estudiantes de CS.",
    "Fui a Grace Hopper 2025 con la beca de AnitaB.org.",
    "Mi equipo ganó el 1er lugar en el reto de El Paso Electric.",
    "Programo en 12 lenguajes, de Python a Haskell.",
    "Este verano hice investigación con Idaho National Laboratory.",
    "He estado en el Dean's List todos los semestres desde otoño 2023.",
    "CodeCore creció de 3 fundadores a 18 officers y más de 100 estudiantes.",
    "Cada semana visitamos Scottsdale Elementary para enseñar programación y robótica a niños.",
    "Crecí en Chihuahua, México, y espero llevar lo que aprendo de regreso allá."
  ],
  skills: {
    "Lenguajes": null, "ML e IA": null, "Datos y Backend": null, "Web": null, "Métodos de investigación": null, "Herramientas": null
  }
};

// Interface text (menus, headings, buttons). Keys are the English text exactly as written in index.html.
window.UI_ES = {
  "About": "Sobre mí", "My Story": "Mi historia", "Work": "Proyectos", "Research": "Investigación", "Experience": "Experiencia",
  "Recognition": "Reconocimientos", "Education": "Educación", "Resume": "Currículum", "Contact": "Contacto", "Home": "Inicio",
  "See my work": "Ver mis proyectos", "My resume": "Mi currículum", "I'm": "Soy",
  "About me": "Sobre mí", "Computer scientist, researcher": "Científica de la computación, investigadora", "& community builder.": "y creadora de comunidad.",
  "Conferences, community & milestones": "Conferencias, comunidad y logros", "My": "Mi", "story": "historia", ", so far.": ", hasta ahora.",
  "More on LinkedIn →": "Más en LinkedIn →", "Selected work": "Trabajo destacado", "Projects": "Proyectos", "All on GitHub →": "Todo en GitHub →",
  "AIM2Science Lab · UTEP": "Laboratorio AIM2Science · UTEP", "Research & publications": "Investigación y publicaciones",
  "Where I've worked": "Dónde he trabajado", "Honors, leadership & conferences": "Premios, liderazgo y conferencias",
  "Scholarships & awards": "Becas y premios", "Leadership & orgs": "Liderazgo y organizaciones", "Conferences": "Conferencias", "Certifications": "Certificaciones",
  "Foundations": "Bases", "Education & skills": "Educación y habilidades", "Relevant coursework": "Materias relevantes",
  "My resume ": "Mi currículum", "Download PDF ↓": "Descargar PDF ↓",
  "Let's build something": "Construyamos algo", "brilliant.": "brillante.",
  "Open to research collaborations, mentoring, or just saying hi.": "Abierta a colaboraciones de investigación, mentorías o simplemente para saludar.",
  "© 2026 Johana Hermosillo · El Paso, TX · Built with ♡ and code": "© 2026 Johana Hermosillo · El Paso, TX · Hecho con ♡ y código",
  "· Fast Track BS/MS in AI · Class of 2027": "· Fast Track BS/MS en IA · Generación 2027",
  "↑↓ to move · Enter to open · Esc to close": "↑↓ para moverte · Enter para abrir · Esc para cerrar",
  "Chapter": "Capítulo", "Project": "Proyecto", "Code ↗": "Código ↗", "▶ Live demo": "▶ Demo en vivo", "Read paper ↗": "Leer artículo ↗", "Email me": "Escríbeme",
  "← Previous": "← Anterior", "Next →": "Siguiente →", "✦ Fun fact:": "✦ Dato curioso:",
  "Download resume (PDF)": "Descargar currículum (PDF)", "Email Johana": "Escribirle a Johana", "Copy email address": "Copiar correo",
  "Open LinkedIn": "Abrir LinkedIn", "Open GitHub": "Abrir GitHub", "Read the published paper": "Leer el artículo publicado",
  "No results": "Sin resultados", "Where to? Type a page or action…": "¿A dónde vas? Escribe una página o acción…",
  "page": "página", "action": "acción", "link": "link"
};
