import type { TimelineEntry } from "@appTypes/index";
import Socialo from "@assets/media/Socialo.jpg";
import eBigay from "@assets/media/eBigay.jpg";
import Productive from "@assets/media/Productive.jpg";

const timeline: TimelineEntry[] = [
  {
    header: "Full Stack Developer",
    subHeader: "Productive (Aquired By Comblack)",
    highlights: [
      "Architected and built a retail-tech platform's web and backend: moved site-level services from cloud to on-prem (local MongoDB and Kafka), cutting cloud costs by 90%+.",
      "Built the Global API (Express, TypeScript, MongoDB Atlas) that connects site instances to shared product and order data: product lookup, missing-product detection, and order sync.",
      "Built the mobile customer app (React Native, Expo) and its backend services, including auth and a cart service that bridges HTTP to on-prem systems over Pub/Sub.",
      "Built a Socket.IO gateway that relays Kafka and Pub/Sub messages to clients, letting the mobile app reach on-prem services on the local network where HTTP could not.",
      "Built the Order Management Service (Node.js, Express, TypeScript): per-field allocation queues in Redis and real-time picking updates over Kafka and Socket.IO.",
      "Built the product management app (Next.js 15, TanStack Query, Yup) and admin dashboards (React, MUI, Socket.IO) for products, tags, and detections."
    ],
    date: "May 2025 – Present",
    type: "work",
    link: "https://productive.co.il",
    image: Productive,
    technologies: [
      "Node.js",
      "Express",
      "TypeScript",
      "MongoDB",
      "Kafka",
      "Redis",
      "Socket.IO",
      "Pub/Sub",
      "React",
      "React Native",
      "Expo",
      "Next.js",
      "TanStack Query",
      "Yup",
      "Material-UI"
    ]
  },
  {
    header: "Salesforce Developer",
    subHeader: "Productive (Acquired By Comblack)",
    highlights: [
      "Built customized CRM systems for clients with third-party integrations: digital forms (easydo, FormTitan), omnichannel systems, AI APIs, and public government APIs such as the Central Bureau of Statistics.",
      "Built large data-migration workflows: pulling, parsing, and filtering data, then creating, updating, and deleting records in bulk. Automated business processes with Make (Integromat) and Zapier.",
      "Built a medical-document intake workflow in Salesforce: upload, format validation, Google OCR scanning, OpenAI API extraction into structured JSON, and creation of patient and related records.",
      "Built a WhatsApp bot for a Tel Aviv University partnership that helps farmers in developing countries identify crops, get growing suggestions, see 7-day weather by location, and book expert calls, chats, or on-site visits, with a dedicated inspector role.",
      "Built the registration and authentication flow, including 2FA and a staff-approval step."
    ],
    date: "Dec 2023 – Apr 2025",
    type: "work",
    link: "https://productive.co.il",
    image: Productive,
    technologies: [
      "Salesforce",
      "Make",
      "Zapier",
      "OpenAI API",
      "Google OCR",
      "WhatsApp",
      "Postman",
      "Jira"
    ]
  },
  {
    header: "Front-End Developer (Volunteering)",
    subHeader: "Fluffy Finder",
    highlights: [
      "Contributed front-end features for an AI-based lost-and-found pet matching platform.",
      "Improved and refactored UI components to enhance performance and usability.",
      "Integrated new features with backend APIs and collaborated with developers, designers, QA, and the product manager."
    ],
    date: "Oct 2023 – Mar 2024",
    type: "work",
    link: "https://fluffyfinder.org/",
    image:
      "https://github.com/YanivWein24/Portfolio/assets/97472180/56cc72d9-dc78-48d2-b34d-052e1c985d40",
    technologies: [
      "React",
      "TypeScript",
      "Context",
      "Material-UI",
      "Auth0",
      "SWR",
      "PWA"
    ]
  },
  {
    header: "Full Stack Developer (Freelance)",
    subHeader: "Socialo",
    highlights: [
      "Built an AI-powered B2B SaaS digital marketing platform from the ground up.",
      "Built AI post generation on OpenAI GPT-3.5/GPT-4 with English and Hebrew prompts, plus AI image generation via Replicate and DALL-E.",
      "Led the design of scheduled auto-publishing and social sharing to LinkedIn and Facebook pages, with a weekly scheduling UI."
    ],
    date: "Feb 2023 – Sep 2023",
    type: "work",
    link: "https://www.socialo.app",
    image: Socialo,
    technologies: [
      "React",
      "Node.js",
      "TypeScript",
      "MongoDB",
      "OAuth",
      "TanStack Query",
      "Material-UI",
      "Styled-Components",
      "I18N",
      "OpenAI",
      "Replicate",
      "DALL-E"
    ]
  },
  {
    header: "Front-End Developer",
    subHeader: "eBigay",
    highlights: [
      "Working in the frontend team for a marketplace web app that connects donors with those in need.",
      "Developing responsive and user-friendly UI from scratch according to the given Figma design.",
      "Consuming the server API and working alongside the back-end team."
    ],
    date: "Oct 2022 – Jan 2023",
    type: "work",
    image: eBigay,
    technologies: [
      "React",
      "TypeScript",
      "Context",
      "TanStack Query",
      "Styled-Components",
      "MUI"
    ]
  },
  {
    header: "Full-Stack Web Development",
    subHeader: "Udemy",
    highlights: [
      "JavaScript Algorithms and Data Structures Masterclass",
      "The Complete 2022 Web Development Bootcamp"
    ],
    date: "2022",
    type: "school"
  },
  {
    header: "Control Systems Technician",
    subHeader: "Israeli Navy",
    highlights: [
      "Locating and solving complex problems on large-scale naval systems.",
      "Working in a team under tight schedules and high-pressure conditions."
    ],
    date: "2019 – 2022",
    type: "military"
  },
  {
    header: "Practical Engineering in Electronics",
    subHeader: "Kziney Yam Acre",
    highlights: ["Electrical and Electronics Engineering"],
    date: "2017 – 2019",
    type: "school",
    finalProjectScore: "97"
  }
];

export default timeline;
