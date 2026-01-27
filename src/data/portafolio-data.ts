export const personalInfo = {
  name: "Ignacio Fuentes",
  description: `Ingeniero Civil en Computación de la Universidad de Chile.
  Especializado en arquitectura Backend y Cloud Computing, con sólida capacidad para el desarrollo Full Stack.
  Transformo ideas complejas en sistemas eficientes, escalables y de alto impacto.`,
  github: "https://github.com/Conanshh",
  linkedin: "https://linkedin.com/in/ignacio-fuentes-ovalle-980850396/",
  email:"fuentesovalleignacio@gmail.com"
};

export const experiences = [
  {
    company: "BICECORP",
    role: "Desarrollador Backend (Práctica II)",
    date: "Ene 2025 – Mar 2025",
    description: "Desarrollo de servicios críticos bajo arquitectura Serverless usando AWS Lambda y DynamoDB. Implementé sistemas de backup automatizados en la nube y lideré la resolución de bugs complejos en el ecosistema de identidad BICEID.",
    skills: ["Python", "AWS Lambda", "DynamoDB", "CloudWatch", "Git"]
  },
  {
    company: "U. de Chile & CODEP (Muni. Pudahuel)",
    role: "Desarrollador de Software",
    date: "Ago 2024 – Dic 2024",
    description: "Desarrollé un sistema de reportabilidad automatizado integrando Power BI con Vue.js para la generación de reportes PDF dinámicos. Lideré el despliegue on-premise en servidores municipales, resolviendo desafíos críticos de CORS, rutas absolutas y configuración de entornos.",
    skills: ["Django", "Vue.js", "Power BI", "PostgreSQL", "DevOps"]
  },
  {
    company: "Constructora FGS",
    role: "Desarrollador Full Stack (Práctica I)",
    date: "Ene 2024 – Feb 2024",
    description: "Digitalización de procesos críticos de obra mediante una plataforma PHP/PostgreSQL, permitiendo la visualización de datos de gestión en tiempo real y optimizando la toma de decisiones en terreno.",
    skills: ["PHP", "PostgreSQL", "JavaScript", "HTML/CSS"]
  },
];

export const projects = [
  {
    title: "EnergyCalc Chile",
    description: "Simulador de consumo eléctrico que proyecta el gasto mensual por dispositivo. Utiliza web scraping para obtener tarifas actualizadas por comuna, permitiendo visualizar el impacto real en la boleta según el pliego tarifario vigente.",
    tags: ["Angular", "Node.js", "PostgreSQL", "Puppeteer", "TypeScript"],
    link: "https://energy-calc-chile.vercel.app/",
    github: "https://github.com/Conanshh/energy-calc-chile",
    image: "/projects/proyecto-calculadora.webp", 
    variant: "large"
  },
  {
    title: "RedWatch",
    description: "Sistema de monitoreo en tiempo real para el transporte público (Red). Incluye un bot de Telegram (@redwatch1bot) para alertas automáticas y un dashboard web con actualización en vivo mediante Web Workers.",
    tags: ["React", "FastAPI", "Astro", "PostgreSQL", "Telegram Bot API"],
    link: "https://redwatch-tau.vercel.app/",
    github: "https://github.com/Conanshh/RedWatch",
    image: "/projects/redwatch.webp", 
    variant: "small"
  },
  {
    title: "Rehabilitación COANIQUEM",
    description: "Software de rehabilitación motriz desarrollado en Unity. Utiliza hardware (Joycons) para gamificar procesos terapéuticos pediátricos.",
    tags: ["C#", "Unity", "Game Dev"],
    github: "https://github.com/Conanshh/UnityJoyconRehab",
    image: "", 
    variant: "small"
  }
];