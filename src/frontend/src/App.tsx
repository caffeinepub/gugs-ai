import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ChevronDown,
  Cpu,
  Earth,
  FlaskConical,
  Globe,
  HeartPulse,
  Newspaper,
  Send,
  Shield,
  Wifi,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ============================================================
// Types & Data
// ============================================================

type TopicKey =
  | "Technology"
  | "Health & Wellness"
  | "Science"
  | "Global News"
  | "Connectivity"
  | "World Events"
  | "Information Technology";

interface QA {
  question: string;
  answer: string;
}

// Rich message type: plain text or a topic-summary card
interface ChatMessage {
  id: string;
  role: "user" | "gugs";
  text: string;
  time: string;
  topicSummary?: TopicKey; // if set, render as a topic-question list card
}

const TOPIC_ICONS_SM: Record<TopicKey, React.ReactNode> = {
  Technology: <Zap className="h-4 w-4" />,
  "Health & Wellness": <HeartPulse className="h-4 w-4" />,
  Science: <FlaskConical className="h-4 w-4" />,
  "Global News": <Newspaper className="h-4 w-4" />,
  Connectivity: <Wifi className="h-4 w-4" />,
  "World Events": <Earth className="h-4 w-4" />,
  "Information Technology": <Cpu className="h-4 w-4" />,
};

const QA_DATA: Record<TopicKey, QA[]> = {
  Technology: [
    {
      question: "What is Artificial Intelligence?",
      answer:
        "Artificial Intelligence (AI) is the simulation of human intelligence processes by computer systems. It includes learning, reasoning, and self-correction. AI powers voice assistants, recommendation systems, self-driving cars, and more.",
    },
    {
      question: "How does the Internet work?",
      answer:
        "The Internet is a global network of computers connected through cables, satellites, and wireless signals. Data is broken into packets and sent through routers across the world using protocols like TCP/IP.",
    },
    {
      question: "What is 5G technology?",
      answer:
        "5G is the fifth generation of mobile network technology. It offers faster speeds (up to 10 Gbps), lower latency, and can connect billions of devices. It will power smart cities, autonomous vehicles, and advanced IoT systems.",
    },
    {
      question: "What is blockchain technology?",
      answer:
        "Blockchain is a distributed digital ledger that records transactions across many computers so that no single record can be altered without changing all subsequent records. It powers cryptocurrencies like Bitcoin and enables secure, transparent data sharing across industries.",
    },
    {
      question: "How can I protect myself from cybersecurity threats?",
      answer:
        "Use strong, unique passwords for every account and enable two-factor authentication. Keep software updated, avoid clicking suspicious links, use a reputable antivirus program, and be cautious on public Wi-Fi. Regular backups protect against ransomware.",
    },
    {
      question: "What is cloud computing?",
      answer:
        "Cloud computing delivers computing services — servers, storage, databases, networking, software — over the Internet. Instead of owning physical hardware, users access resources on-demand from providers like AWS, Google Cloud, and Microsoft Azure, paying only for what they use.",
    },
    {
      question: "What is quantum computing?",
      answer:
        "Quantum computing uses quantum mechanical phenomena like superposition and entanglement to process information in fundamentally different ways than classical computers. It can solve certain complex problems — like drug discovery, cryptography, and optimization — exponentially faster.",
    },
  ],
  "Health & Wellness": [
    {
      question: "How much water should I drink daily?",
      answer:
        "Most health experts recommend drinking about 8 glasses (2 liters) of water per day. However, needs vary based on your weight, activity level, and climate. Listen to your body — thirst is a good guide.",
    },
    {
      question: "What are the benefits of exercise?",
      answer:
        "Regular exercise strengthens the heart, boosts mental health, improves sleep, manages weight, reduces risk of chronic diseases, and increases energy levels. Even 30 minutes of walking daily has significant benefits.",
    },
    {
      question: "How can I improve my sleep quality?",
      answer:
        "Keep a consistent sleep schedule, avoid screens 1 hour before bed, keep your room cool and dark, limit caffeine after noon, and practice relaxation techniques like deep breathing.",
    },
    {
      question: "How can I improve my mental health?",
      answer:
        "Prioritize regular physical activity, maintain social connections, and practice mindfulness or meditation. Limit social media use, get adequate sleep, eat a balanced diet, and seek professional help when needed. Mental health is just as important as physical health.",
    },
    {
      question: "What is a healthy diet?",
      answer:
        "A healthy diet includes plenty of fruits, vegetables, whole grains, lean proteins, and healthy fats. Limit processed foods, sugar, and excess salt. The Mediterranean and DASH diets are consistently ranked among the healthiest eating patterns worldwide.",
    },
    {
      question: "How does meditation help reduce stress?",
      answer:
        "Meditation activates the body's relaxation response, lowering cortisol levels and blood pressure. Even 10 minutes daily of focused breathing or mindfulness reduces anxiety, improves emotional regulation, enhances focus, and builds long-term resilience to stress.",
    },
    {
      question: "How can I quit smoking?",
      answer:
        "Quitting smoking is one of the best things you can do for your health. Effective strategies include nicotine replacement therapy (patches, gum), prescription medications, counseling, support groups, and apps. Setting a quit date and telling others increases success rates significantly.",
    },
  ],
  Science: [
    {
      question: "What causes climate change?",
      answer:
        "Climate change is primarily caused by greenhouse gas emissions — especially CO₂ from burning fossil fuels, deforestation, and industrial processes. These gases trap heat in the atmosphere, raising global temperatures.",
    },
    {
      question: "How big is the universe?",
      answer:
        "The observable universe is about 93 billion light-years in diameter. Beyond that, the full universe may be infinite. There are an estimated 2 trillion galaxies, each containing billions of stars.",
    },
    {
      question: "What is DNA?",
      answer:
        "DNA (Deoxyribonucleic Acid) is the molecule that carries genetic instructions for the development, functioning, growth, and reproduction of all living organisms. It is shaped like a double helix and found in the nucleus of cells.",
    },
    {
      question: "What is a black hole?",
      answer:
        "A black hole is a region of spacetime where gravity is so strong that nothing — not even light — can escape once it crosses the event horizon. They form when massive stars collapse at the end of their lives. Supermassive black holes exist at the centers of most galaxies.",
    },
    {
      question: "How do vaccines work?",
      answer:
        "Vaccines train the immune system to recognize and fight specific pathogens without causing disease. They introduce a harmless piece of the pathogen (protein, weakened virus, or mRNA instructions), prompting the body to produce antibodies and create immunological memory for future protection.",
    },
    {
      question: "What is the theory of evolution?",
      answer:
        "Evolution is the process by which species change over time through natural selection, mutation, genetic drift, and gene flow. Charles Darwin's theory explains that organisms with traits better suited to their environment survive and reproduce more successfully, passing those traits to offspring.",
    },
    {
      question: "What are stem cells and why are they important?",
      answer:
        "Stem cells are undifferentiated cells that can develop into many different cell types. They serve as a repair system for the body. Scientists study them to understand diseases and develop treatments for conditions like Parkinson's, diabetes, heart disease, and spinal cord injuries.",
    },
  ],
  "Global News": [
    {
      question: "What is happening with global trade?",
      answer:
        "Global trade is evolving rapidly with shifts in supply chains, new trade agreements, and digital commerce growth. Nations are increasingly focusing on economic resilience and reducing dependency on single suppliers.",
    },
    {
      question: "How is the world addressing poverty?",
      answer:
        "Organizations like the UN, World Bank, and NGOs are working through education, healthcare access, microfinancing, and sustainable development goals (SDGs) to lift billions out of poverty by 2030.",
    },
    {
      question: "What are the latest advances in renewable energy?",
      answer:
        "Solar and wind energy are now cheaper than fossil fuels in many regions. Battery storage technology is improving rapidly. Countries worldwide are setting carbon-neutral goals for 2050, driving massive investment in clean energy.",
    },
    {
      question: "What are the main causes of geopolitical conflicts today?",
      answer:
        "Modern geopolitical conflicts are driven by competition for resources (oil, water, land), ethnic and religious tensions, political power struggles, economic inequality, and historical grievances. Climate change is an emerging driver of conflict as it threatens food and water security globally.",
    },
    {
      question: "How is global inflation affecting people's lives?",
      answer:
        "High inflation erodes purchasing power, making food, housing, and energy less affordable. It disproportionately impacts low-income households. Central banks raise interest rates to control inflation, which can slow economic growth. Supply chain disruptions and energy crises are key drivers in recent years.",
    },
    {
      question: "What are the global trends in immigration?",
      answer:
        "Migration is driven by conflict, climate change, economic opportunity, and family reunification. There are over 280 million international migrants worldwide. Nations face challenges balancing humanitarian obligations with economic and security concerns, leading to major policy debates globally.",
    },
    {
      question: "How is the world preparing for future pandemics?",
      answer:
        "After COVID-19, nations and the WHO are strengthening global health surveillance, vaccine manufacturing capacity, and international cooperation frameworks. Investments in rapid diagnostic tools, mRNA vaccine platforms, and early warning systems are being accelerated to prevent future outbreaks.",
    },
  ],
  Connectivity: [
    {
      question: "What is the Worldwide Web?",
      answer:
        "The World Wide Web (WWW) is a system of interlinked documents and resources accessed via the Internet. It was invented by Tim Berners-Lee in 1989 and has become humanity's most powerful tool for sharing information.",
    },
    {
      question: "How many people are connected to the Internet?",
      answer:
        "As of 2024, approximately 5.4 billion people — about 67% of the world's population — are connected to the Internet. Mobile devices are the primary means of access globally.",
    },
    {
      question: "What is a VPN and why should I use one?",
      answer:
        "A VPN (Virtual Private Network) encrypts your Internet connection and hides your IP address, protecting your privacy and security online. It is useful on public Wi-Fi and for accessing content from different regions.",
    },
    {
      question: "How does social media impact society?",
      answer:
        "Social media connects billions globally, enabling information sharing, activism, and community building. However, it also contributes to misinformation, mental health challenges, political polarization, and privacy concerns. Its impact depends heavily on how it is used and regulated.",
    },
    {
      question: "What is the digital divide?",
      answer:
        "The digital divide refers to the gap between those who have access to digital technologies and the Internet and those who do not. It affects rural communities, developing nations, the elderly, and low-income populations. Bridging this divide is critical for equal access to education and economic opportunity.",
    },
    {
      question: "How can we combat cyberbullying?",
      answer:
        "Combat cyberbullying by educating children and adults about respectful online behavior, reporting and blocking harassers on platforms, keeping evidence of incidents, and involving school counselors or law enforcement when needed. Open communication between parents and children is essential.",
    },
    {
      question: "What is net neutrality?",
      answer:
        "Net neutrality is the principle that Internet service providers must treat all Internet traffic equally, without discriminating or charging differently based on user, website, or content. It ensures a free and open Internet where small websites and large corporations have equal access to users.",
    },
  ],
  "Information Technology": [
    {
      question: "What is an operating system?",
      answer:
        "An operating system (OS) is the core software that manages all hardware and software resources of a computer. It acts as an intermediary between users and the computer hardware. Examples include Windows, macOS, Linux, Android, and iOS. The OS handles memory management, file systems, process scheduling, and device control.",
    },
    {
      question: "What is a computer network?",
      answer:
        "A computer network is a group of two or more computers and devices connected together to share data, resources, and services. Networks can be local (LAN — within a building), wide area (WAN — across cities or countries), or wireless (Wi-Fi). The Internet is the world's largest computer network.",
    },
    {
      question: "What is RAM and how does it work?",
      answer:
        "RAM (Random Access Memory) is the short-term memory of a computer. It temporarily stores data and instructions that the CPU is actively using so they can be accessed very quickly. When you open an app or a file, it loads into RAM. More RAM allows a computer to run more programs simultaneously without slowing down. RAM is volatile — its contents are lost when the power is turned off.",
    },
    {
      question: "What is the difference between hardware and software?",
      answer:
        "Hardware refers to the physical components of a computer — the parts you can touch, such as the CPU, monitor, keyboard, hard drive, and RAM. Software refers to the programs and operating systems that run on the hardware — the instructions that tell the hardware what to do. Examples of software include Microsoft Word, Google Chrome, and Android. Hardware is useless without software, and software cannot run without hardware.",
    },
    {
      question: "What is a CPU (Central Processing Unit)?",
      answer:
        "The CPU (Central Processing Unit) is the brain of a computer. It carries out instructions from programs by performing arithmetic, logic, control, and input/output operations. CPU speed is measured in gigahertz (GHz). Modern CPUs have multiple cores (dual-core, quad-core, octa-core) allowing them to process several tasks simultaneously. Popular CPU manufacturers include Intel and AMD.",
    },
    {
      question: "What is an IP address?",
      answer:
        "An IP (Internet Protocol) address is a unique numerical label assigned to every device connected to a network. It identifies the device and its location on the network, allowing data to be sent and received correctly. IPv4 addresses look like 192.168.1.1 (four numbers separated by dots). IPv6 is the newer format that supports far more devices. Your IP address can be public (visible on the Internet) or private (within a local network).",
    },
    {
      question: "What is a database?",
      answer:
        "A database is an organized collection of structured data stored electronically so it can be easily accessed, managed, and updated. Databases power virtually every digital application — from banking systems and social media to online shopping and healthcare records. Common database systems include MySQL, PostgreSQL, Oracle, and MongoDB. Data is organized in tables (rows and columns) in relational databases.",
    },
    {
      question: "What is the difference between HTTP and HTTPS?",
      answer:
        "HTTP (HyperText Transfer Protocol) is the protocol used to transfer data between a web browser and a website. HTTPS (HTTP Secure) is the encrypted version — it uses SSL/TLS encryption to protect data in transit, preventing hackers from intercepting sensitive information like passwords and credit card numbers. Always look for HTTPS (and the padlock icon) in your browser's address bar when entering personal information online.",
    },
    {
      question: "What is binary code?",
      answer:
        "Binary code is the fundamental language of computers, consisting of only two digits: 0 and 1. Every piece of data — text, images, video, programs — is ultimately stored and processed as binary. A single binary digit is called a bit. Eight bits make a byte, which can represent 256 different values. Binary works because computers use electronic switches (transistors) that are either OFF (0) or ON (1).",
    },
    {
      question: "What is an algorithm?",
      answer:
        "An algorithm is a step-by-step set of instructions or rules designed to solve a problem or complete a task. In computing, algorithms are the logical foundation of all software. When you search on Google, stream on Netflix, or get a route from a map app, algorithms are working behind the scenes. Algorithms are evaluated by their speed (time complexity) and memory usage (space complexity). Sorting, searching, and encryption are classic algorithmic problems in computer science.",
    },
  ],
  "World Events": [
    {
      question: "What are the Sustainable Development Goals?",
      answer:
        "The UN's 17 SDGs are a global call to action to end poverty, protect the planet, and ensure peace and prosperity for all people by 2030. They cover areas like clean water, education, climate action, and gender equality.",
    },
    {
      question: "How is global population growing?",
      answer:
        "The world population reached 8 billion in 2022. It is projected to reach 9.7 billion by 2050. Most growth is occurring in Africa and South Asia, creating both opportunities and challenges for resources and infrastructure.",
    },
    {
      question: "What is the role of the United Nations?",
      answer:
        "The United Nations (UN) is an international organization founded in 1945 with 193 member states. It works to maintain international peace, promote human rights, deliver humanitarian aid, and support sustainable development.",
    },
    {
      question: "What are universal human rights?",
      answer:
        "Human rights are fundamental rights and freedoms that every person is entitled to, regardless of nationality, sex, religion, or ethnicity. The Universal Declaration of Human Rights (1948) outlines 30 rights including the right to life, freedom from torture, education, and free speech.",
    },
    {
      question: "What happens at global climate summits like COP?",
      answer:
        "The Conference of the Parties (COP) is the annual UN climate summit where world leaders, scientists, and negotiators review progress on climate agreements and set new targets. Key outcomes include emissions reduction pledges, climate finance commitments for developing nations, and technology transfer agreements.",
    },
    {
      question: "What is causing the global refugee crisis?",
      answer:
        "The refugee crisis is driven by armed conflicts, political persecution, climate disasters, and extreme poverty. There are over 110 million forcibly displaced people worldwide. UNHCR and NGOs provide emergency aid, while host nations and the international community debate long-term resettlement and integration policies.",
    },
    {
      question: "What is the status of nuclear disarmament globally?",
      answer:
        "Nuclear disarmament remains a major global challenge. Nine countries possess nuclear weapons. The Treaty on the Non-Proliferation of Nuclear Weapons (NPT) aims to prevent their spread, while the Treaty on the Prohibition of Nuclear Weapons (TPNW) seeks total elimination. Tensions between major powers have slowed progress significantly.",
    },
  ],
};

const TOPIC_COLORS: Record<TopicKey, string> = {
  Technology: "oklch(0.55 0.20 255)",
  "Health & Wellness": "oklch(0.60 0.18 145)",
  Science: "oklch(0.65 0.18 310)",
  "Global News": "oklch(0.78 0.155 82)",
  Connectivity: "oklch(0.60 0.18 200)",
  "World Events": "oklch(0.65 0.18 30)",
  "Information Technology": "oklch(0.62 0.20 230)",
};

// Map from topic to its chip label
const TOPIC_CHIPS: { label: string; topic: TopicKey }[] = [
  { label: "Ask about Technology", topic: "Technology" },
  { label: "Ask about Health", topic: "Health & Wellness" },
  { label: "Ask about Science", topic: "Science" },
  { label: "Ask about Global News", topic: "Global News" },
  { label: "Ask about Connectivity", topic: "Connectivity" },
  { label: "Ask about World Events", topic: "World Events" },
  { label: "Ask about IT", topic: "Information Technology" },
];

// ============================================================
// Chat keyword matching — all 18 questions covered
// ============================================================

function getGUGSResponse(message: string): string {
  const msg = message.toLowerCase();

  // ── Technology ──────────────────────────────────────────
  if (
    msg.includes("artificial intelligence") ||
    msg.includes("what is ai") ||
    (msg.includes(" ai") && !msg.includes("rain")) ||
    msg.startsWith("ai")
  ) {
    return "Artificial Intelligence (AI) is the simulation of human intelligence processes by computer systems. It includes learning, reasoning, and self-correction. AI powers voice assistants, recommendation systems, self-driving cars, and more.";
  }
  if (
    msg.includes("how does internet") ||
    msg.includes("how does the internet") ||
    msg.includes("internet work") ||
    (msg.includes("internet") &&
      !msg.includes("users") &&
      !msg.includes("people") &&
      !msg.includes("connected") &&
      !msg.includes("how many") &&
      !msg.includes("net neutrality"))
  ) {
    return "The Internet is a global network of computers connected through cables, satellites, and wireless signals. Data is broken into packets and sent through routers across the world using protocols like TCP/IP.";
  }
  if (
    msg.includes("5g") ||
    msg.includes("fifth generation") ||
    msg.includes("mobile network")
  ) {
    return "5G is the fifth generation of mobile network technology. It offers faster speeds (up to 10 Gbps), lower latency, and can connect billions of devices. It will power smart cities, autonomous vehicles, and advanced IoT systems.";
  }
  if (
    msg.includes("blockchain") ||
    msg.includes("bitcoin") ||
    msg.includes("cryptocurrency") ||
    msg.includes("crypto") ||
    msg.includes("distributed ledger")
  ) {
    return "Blockchain is a distributed digital ledger that records transactions across many computers so that no single record can be altered without changing all subsequent records. It powers cryptocurrencies like Bitcoin and enables secure, transparent data sharing across industries.";
  }
  if (
    msg.includes("cybersecurity") ||
    msg.includes("cyber security") ||
    msg.includes("hacker") ||
    msg.includes("protect myself") ||
    msg.includes("password") ||
    msg.includes("two-factor") ||
    msg.includes("ransomware") ||
    msg.includes("phishing")
  ) {
    return "Use strong, unique passwords for every account and enable two-factor authentication. Keep software updated, avoid clicking suspicious links, use a reputable antivirus program, and be cautious on public Wi-Fi. Regular backups protect against ransomware.";
  }
  if (
    msg.includes("cloud computing") ||
    msg.includes("cloud storage") ||
    msg.includes("aws") ||
    msg.includes("google cloud") ||
    msg.includes("microsoft azure") ||
    (msg.includes("cloud") && !msg.includes("climate"))
  ) {
    return "Cloud computing delivers computing services — servers, storage, databases, networking, software — over the Internet. Instead of owning physical hardware, users access resources on-demand from providers like AWS, Google Cloud, and Microsoft Azure, paying only for what they use.";
  }
  if (
    msg.includes("quantum") ||
    msg.includes("quantum computing") ||
    msg.includes("qubit") ||
    msg.includes("superposition")
  ) {
    return "Quantum computing uses quantum mechanical phenomena like superposition and entanglement to process information in fundamentally different ways than classical computers. It can solve certain complex problems — like drug discovery, cryptography, and optimization — exponentially faster.";
  }

  // ── Health & Wellness ────────────────────────────────────
  if (
    msg.includes("water") ||
    msg.includes("drink daily") ||
    msg.includes("hydration") ||
    msg.includes("how much water") ||
    (msg.includes("drink") && !msg.includes("drinking age"))
  ) {
    return "Most health experts recommend drinking about 8 glasses (2 liters) of water per day. However, needs vary based on your weight, activity level, and climate. Listen to your body — thirst is a good guide.";
  }
  if (
    msg.includes("exercise") ||
    msg.includes("fitness") ||
    msg.includes("workout") ||
    msg.includes("physical activity") ||
    (msg.includes("benefits of") && msg.includes("exercis"))
  ) {
    return "Regular exercise strengthens the heart, boosts mental health, improves sleep, manages weight, reduces risk of chronic diseases, and increases energy levels. Even 30 minutes of walking daily has significant benefits.";
  }
  if (
    msg.includes("sleep") ||
    msg.includes("insomnia") ||
    msg.includes("improve my sleep") ||
    msg.includes("sleep quality") ||
    (msg.includes("rest") && msg.includes("better"))
  ) {
    return "Keep a consistent sleep schedule, avoid screens 1 hour before bed, keep your room cool and dark, limit caffeine after noon, and practice relaxation techniques like deep breathing.";
  }
  if (
    msg.includes("mental health") ||
    msg.includes("anxiety") ||
    msg.includes("depression") ||
    msg.includes("stress") ||
    msg.includes("emotional health") ||
    msg.includes("wellbeing") ||
    msg.includes("well-being")
  ) {
    return "Prioritize regular physical activity, maintain social connections, and practice mindfulness or meditation. Limit social media use, get adequate sleep, eat a balanced diet, and seek professional help when needed. Mental health is just as important as physical health.";
  }
  if (
    msg.includes("healthy diet") ||
    msg.includes("nutrition") ||
    msg.includes("what to eat") ||
    msg.includes("balanced diet") ||
    msg.includes("mediterranean") ||
    msg.includes("healthy food") ||
    (msg.includes("diet") && !msg.includes("dietary supplement"))
  ) {
    return "A healthy diet includes plenty of fruits, vegetables, whole grains, lean proteins, and healthy fats. Limit processed foods, sugar, and excess salt. The Mediterranean and DASH diets are consistently ranked among the healthiest eating patterns worldwide.";
  }
  if (
    msg.includes("meditation") ||
    msg.includes("mindfulness") ||
    msg.includes("how to reduce stress") ||
    msg.includes("calm down") ||
    msg.includes("relaxation") ||
    (msg.includes("breathing") && msg.includes("technique"))
  ) {
    return "Meditation activates the body's relaxation response, lowering cortisol levels and blood pressure. Even 10 minutes daily of focused breathing or mindfulness reduces anxiety, improves emotional regulation, enhances focus, and builds long-term resilience to stress.";
  }
  if (
    msg.includes("quit smoking") ||
    msg.includes("stop smoking") ||
    msg.includes("smoking") ||
    msg.includes("nicotine") ||
    msg.includes("cigarette") ||
    msg.includes("tobacco")
  ) {
    return "Quitting smoking is one of the best things you can do for your health. Effective strategies include nicotine replacement therapy (patches, gum), prescription medications, counseling, support groups, and apps. Setting a quit date and telling others increases success rates significantly.";
  }

  // ── Science ──────────────────────────────────────────────
  if (
    msg.includes("climate change") ||
    msg.includes("global warming") ||
    msg.includes("what causes climate") ||
    (msg.includes("climate") &&
      !msg.includes("political") &&
      !msg.includes("cop") &&
      !msg.includes("summit")) ||
    msg.includes("greenhouse") ||
    (msg.includes("environment") && !msg.includes("work"))
  ) {
    return "Climate change is primarily caused by greenhouse gas emissions — especially CO₂ from burning fossil fuels, deforestation, and industrial processes. These gases trap heat in the atmosphere, raising global temperatures.";
  }
  if (
    msg.includes("universe") ||
    msg.includes("space") ||
    msg.includes("galaxy") ||
    msg.includes("how big is") ||
    msg.includes("cosmos") ||
    msg.includes("light-year")
  ) {
    return "The observable universe is about 93 billion light-years in diameter. Beyond that, the full universe may be infinite. There are an estimated 2 trillion galaxies, each containing billions of stars.";
  }
  if (
    msg.includes("dna") ||
    msg.includes("genetics") ||
    msg.includes("gene") ||
    msg.includes("deoxyribonucleic") ||
    msg.includes("double helix")
  ) {
    return "DNA (Deoxyribonucleic Acid) is the molecule that carries genetic instructions for the development, functioning, growth, and reproduction of all living organisms. It is shaped like a double helix and found in the nucleus of cells.";
  }
  if (
    msg.includes("black hole") ||
    msg.includes("event horizon") ||
    msg.includes("singularity") ||
    (msg.includes("black") && msg.includes("hole"))
  ) {
    return "A black hole is a region of spacetime where gravity is so strong that nothing — not even light — can escape once it crosses the event horizon. They form when massive stars collapse at the end of their lives. Supermassive black holes exist at the centers of most galaxies.";
  }
  if (
    msg.includes("vaccine") ||
    msg.includes("vaccination") ||
    msg.includes("immunization") ||
    msg.includes("how do vaccines") ||
    msg.includes("antibod") ||
    msg.includes("mrna")
  ) {
    return "Vaccines train the immune system to recognize and fight specific pathogens without causing disease. They introduce a harmless piece of the pathogen (protein, weakened virus, or mRNA instructions), prompting the body to produce antibodies and create immunological memory for future protection.";
  }
  if (
    msg.includes("evolution") ||
    msg.includes("natural selection") ||
    msg.includes("charles darwin") ||
    msg.includes("darwin") ||
    msg.includes("species change") ||
    msg.includes("theory of evolution")
  ) {
    return "Evolution is the process by which species change over time through natural selection, mutation, genetic drift, and gene flow. Charles Darwin's theory explains that organisms with traits better suited to their environment survive and reproduce more successfully, passing those traits to offspring.";
  }
  if (
    msg.includes("stem cell") ||
    msg.includes("stem cells") ||
    msg.includes("cell therapy") ||
    msg.includes("regenerative medicine")
  ) {
    return "Stem cells are undifferentiated cells that can develop into many different cell types. They serve as a repair system for the body. Scientists study them to understand diseases and develop treatments for conditions like Parkinson's, diabetes, heart disease, and spinal cord injuries.";
  }

  // ── Global News ──────────────────────────────────────────
  if (
    msg.includes("global trade") ||
    msg.includes("world trade") ||
    msg.includes("supply chain") ||
    msg.includes("trade agreement") ||
    (msg.includes("economy") && !msg.includes("un")) ||
    (msg.includes("trade") && !msg.includes("retrade"))
  ) {
    return "Global trade is evolving rapidly with shifts in supply chains, new trade agreements, and digital commerce growth. Nations are increasingly focusing on economic resilience and reducing dependency on single suppliers.";
  }
  if (
    msg.includes("poverty") ||
    msg.includes("poor") ||
    msg.includes("addressing poverty") ||
    msg.includes("lift out of poverty") ||
    (msg.includes("development") &&
      !msg.includes("sustainable development goal"))
  ) {
    return "Organizations like the UN, World Bank, and NGOs are working through education, healthcare access, microfinancing, and sustainable development goals (SDGs) to lift billions out of poverty by 2030.";
  }
  if (
    msg.includes("renewable") ||
    msg.includes("solar energy") ||
    msg.includes("wind energy") ||
    msg.includes("clean energy") ||
    msg.includes("carbon neutral") ||
    (msg.includes("energy") && !msg.includes("exercise"))
  ) {
    return "Solar and wind energy are now cheaper than fossil fuels in many regions. Battery storage technology is improving rapidly. Countries worldwide are setting carbon-neutral goals for 2050, driving massive investment in clean energy.";
  }
  if (
    msg.includes("geopolitical") ||
    msg.includes("war") ||
    msg.includes("conflict") ||
    msg.includes("armed conflict") ||
    msg.includes("military") ||
    (msg.includes("political") && msg.includes("tension"))
  ) {
    return "Modern geopolitical conflicts are driven by competition for resources (oil, water, land), ethnic and religious tensions, political power struggles, economic inequality, and historical grievances. Climate change is an emerging driver of conflict as it threatens food and water security globally.";
  }
  if (
    msg.includes("inflation") ||
    msg.includes("cost of living") ||
    msg.includes("prices rising") ||
    msg.includes("interest rate") ||
    msg.includes("purchasing power") ||
    (msg.includes("expensive") && msg.includes("food"))
  ) {
    return "High inflation erodes purchasing power, making food, housing, and energy less affordable. It disproportionately impacts low-income households. Central banks raise interest rates to control inflation, which can slow economic growth. Supply chain disruptions and energy crises are key drivers in recent years.";
  }
  if (
    msg.includes("immigration") ||
    msg.includes("immigrant") ||
    msg.includes("migrant") ||
    msg.includes("migration") ||
    msg.includes("border") ||
    msg.includes("asylum")
  ) {
    return "Migration is driven by conflict, climate change, economic opportunity, and family reunification. There are over 280 million international migrants worldwide. Nations face challenges balancing humanitarian obligations with economic and security concerns, leading to major policy debates globally.";
  }
  if (
    msg.includes("pandemic") ||
    msg.includes("covid") ||
    msg.includes("global health") ||
    msg.includes("outbreak") ||
    msg.includes("epidemic") ||
    msg.includes("who ") ||
    msg.includes("world health organization")
  ) {
    return "After COVID-19, nations and the WHO are strengthening global health surveillance, vaccine manufacturing capacity, and international cooperation frameworks. Investments in rapid diagnostic tools, mRNA vaccine platforms, and early warning systems are being accelerated to prevent future outbreaks.";
  }

  // ── Connectivity ─────────────────────────────────────────
  if (
    msg.includes("world wide web") ||
    msg.includes("worldwide web") ||
    msg.includes("what is www") ||
    msg.includes("what is the web") ||
    msg.includes("www") ||
    (msg.includes("web") &&
      !msg.includes("website security") &&
      !msg.includes("dark web") &&
      !msg.includes("net neutrality"))
  ) {
    return "The World Wide Web (WWW) is a system of interlinked documents and resources accessed via the Internet. It was invented by Tim Berners-Lee in 1989 and has become humanity's most powerful tool for sharing information.";
  }
  if (
    msg.includes("how many people") ||
    msg.includes("internet users") ||
    msg.includes("connected to the internet") ||
    msg.includes("billion people") ||
    msg.includes("5.4 billion") ||
    (msg.includes("connected") && msg.includes("internet"))
  ) {
    return "As of 2024, approximately 5.4 billion people — about 67% of the world's population — are connected to the Internet. Mobile devices are the primary means of access globally.";
  }
  if (
    msg.includes("vpn") ||
    msg.includes("virtual private network") ||
    msg.includes("privacy") ||
    msg.includes("encrypt") ||
    msg.includes("ip address") ||
    msg.includes("online security")
  ) {
    return "A VPN (Virtual Private Network) encrypts your Internet connection and hides your IP address, protecting your privacy and security online. It is useful on public Wi-Fi and for accessing content from different regions.";
  }
  if (
    msg.includes("social media") ||
    msg.includes("facebook") ||
    msg.includes("instagram") ||
    msg.includes("tiktok") ||
    msg.includes("twitter") ||
    msg.includes("x.com") ||
    (msg.includes("social") && msg.includes("network"))
  ) {
    return "Social media connects billions globally, enabling information sharing, activism, and community building. However, it also contributes to misinformation, mental health challenges, political polarization, and privacy concerns. Its impact depends heavily on how it is used and regulated.";
  }
  if (
    msg.includes("digital divide") ||
    msg.includes("digital access") ||
    msg.includes("no internet access") ||
    msg.includes("unconnected") ||
    (msg.includes("gap") && msg.includes("digital"))
  ) {
    return "The digital divide refers to the gap between those who have access to digital technologies and the Internet and those who do not. It affects rural communities, developing nations, the elderly, and low-income populations. Bridging this divide is critical for equal access to education and economic opportunity.";
  }
  if (
    msg.includes("cyberbullying") ||
    msg.includes("cyber bullying") ||
    msg.includes("online harassment") ||
    msg.includes("online abuse") ||
    msg.includes("trolling") ||
    (msg.includes("bully") && msg.includes("online"))
  ) {
    return "Combat cyberbullying by educating children and adults about respectful online behavior, reporting and blocking harassers on platforms, keeping evidence of incidents, and involving school counselors or law enforcement when needed. Open communication between parents and children is essential.";
  }
  if (
    msg.includes("net neutrality") ||
    msg.includes("open internet") ||
    msg.includes("isp") ||
    msg.includes("internet service provider") ||
    (msg.includes("neutral") && msg.includes("internet"))
  ) {
    return "Net neutrality is the principle that Internet service providers must treat all Internet traffic equally, without discriminating or charging differently based on user, website, or content. It ensures a free and open Internet where small websites and large corporations have equal access to users.";
  }

  // ── World Events ─────────────────────────────────────────
  if (
    msg.includes("sustainable development") ||
    msg.includes("sdg") ||
    msg.includes("un goals") ||
    msg.includes("17 goals") ||
    msg.includes("2030 goals")
  ) {
    return "The UN's 17 SDGs are a global call to action to end poverty, protect the planet, and ensure peace and prosperity for all people by 2030. They cover areas like clean water, education, climate action, and gender equality.";
  }
  if (
    msg.includes("population") ||
    msg.includes("world population") ||
    msg.includes("population growing") ||
    msg.includes("8 billion") ||
    msg.includes("9.7 billion") ||
    (msg.includes("grow") && msg.includes("world"))
  ) {
    return "The world population reached 8 billion in 2022. It is projected to reach 9.7 billion by 2050. Most growth is occurring in Africa and South Asia, creating both opportunities and challenges for resources and infrastructure.";
  }
  if (
    msg.includes("united nations") ||
    msg.includes("what is the un") ||
    msg.includes("role of the un") ||
    msg.includes("international organization") ||
    msg.includes("international peace") ||
    (msg.includes(" un ") && msg.includes("peace")) ||
    msg.includes("peacekeep")
  ) {
    return "The United Nations (UN) is an international organization founded in 1945 with 193 member states. It works to maintain international peace, promote human rights, deliver humanitarian aid, and support sustainable development.";
  }
  if (
    msg.includes("human rights") ||
    msg.includes("universal declaration") ||
    msg.includes("udhr") ||
    msg.includes("civil rights") ||
    msg.includes("fundamental rights") ||
    (msg.includes("rights") && msg.includes("freedom"))
  ) {
    return "Human rights are fundamental rights and freedoms that every person is entitled to, regardless of nationality, sex, religion, or ethnicity. The Universal Declaration of Human Rights (1948) outlines 30 rights including the right to life, freedom from torture, education, and free speech.";
  }
  if (
    msg.includes("cop") ||
    msg.includes("climate summit") ||
    msg.includes("climate conference") ||
    msg.includes("paris agreement") ||
    msg.includes("emissions reduction") ||
    (msg.includes("climate") && msg.includes("summit"))
  ) {
    return "The Conference of the Parties (COP) is the annual UN climate summit where world leaders, scientists, and negotiators review progress on climate agreements and set new targets. Key outcomes include emissions reduction pledges, climate finance commitments for developing nations, and technology transfer agreements.";
  }
  if (
    msg.includes("refugee") ||
    msg.includes("displaced") ||
    msg.includes("asylum seeker") ||
    msg.includes("unhcr") ||
    msg.includes("refugee crisis") ||
    (msg.includes("fleeing") && msg.includes("war"))
  ) {
    return "The refugee crisis is driven by armed conflicts, political persecution, climate disasters, and extreme poverty. There are over 110 million forcibly displaced people worldwide. UNHCR and NGOs provide emergency aid, while host nations and the international community debate long-term resettlement and integration policies.";
  }
  if (
    msg.includes("nuclear") ||
    msg.includes("disarmament") ||
    msg.includes("nuclear weapon") ||
    msg.includes("npt") ||
    msg.includes("nuclear bomb") ||
    msg.includes("atomic") ||
    (msg.includes("weapon") && msg.includes("mass destruction"))
  ) {
    return "Nuclear disarmament remains a major global challenge. Nine countries possess nuclear weapons. The Treaty on the Non-Proliferation of Nuclear Weapons (NPT) aims to prevent their spread, while the Treaty on the Prohibition of Nuclear Weapons (TPNW) seeks total elimination. Tensions between major powers have slowed progress significantly.";
  }

  // ── Information Technology ────────────────────────────────
  if (
    msg.includes("operating system") ||
    msg.includes("what is an os") ||
    msg.includes("what is os") ||
    msg.includes("windows") ||
    msg.includes("macos") ||
    msg.includes("linux") ||
    (msg.includes("os") && msg.includes("computer"))
  ) {
    return "An operating system (OS) is the core software that manages all hardware and software resources of a computer. It acts as an intermediary between users and the computer hardware. Examples include Windows, macOS, Linux, Android, and iOS. The OS handles memory management, file systems, process scheduling, and device control.";
  }
  if (
    msg.includes("computer network") ||
    msg.includes("what is a network") ||
    msg.includes("lan") ||
    msg.includes("wide area network") ||
    msg.includes("local area network") ||
    (msg.includes("network") && msg.includes("computer"))
  ) {
    return "A computer network is a group of two or more computers and devices connected together to share data, resources, and services. Networks can be local (LAN — within a building), wide area (WAN — across cities or countries), or wireless (Wi-Fi). The Internet is the world's largest computer network.";
  }
  if (
    msg.includes("ram") ||
    msg.includes("random access memory") ||
    msg.includes("what is ram") ||
    msg.includes("computer memory") ||
    (msg.includes("memory") && msg.includes("computer"))
  ) {
    return "RAM (Random Access Memory) is the short-term memory of a computer. It temporarily stores data and instructions that the CPU is actively using so they can be accessed very quickly. When you open an app or a file, it loads into RAM. More RAM allows a computer to run more programs simultaneously without slowing down. RAM is volatile — its contents are lost when the power is turned off.";
  }
  if (
    msg.includes("hardware") ||
    msg.includes("software") ||
    msg.includes("difference between hardware") ||
    msg.includes("hardware and software") ||
    (msg.includes("physical") && msg.includes("computer"))
  ) {
    return "Hardware refers to the physical components of a computer — the parts you can touch, such as the CPU, monitor, keyboard, hard drive, and RAM. Software refers to the programs and operating systems that run on the hardware. Examples of software include Microsoft Word, Google Chrome, and Android. Hardware is useless without software, and software cannot run without hardware.";
  }
  if (
    msg.includes("cpu") ||
    msg.includes("central processing unit") ||
    msg.includes("processor") ||
    msg.includes("what is a cpu") ||
    msg.includes("computer processor") ||
    msg.includes("gigahertz") ||
    msg.includes("ghz")
  ) {
    return "The CPU (Central Processing Unit) is the brain of a computer. It carries out instructions from programs by performing arithmetic, logic, control, and input/output operations. CPU speed is measured in gigahertz (GHz). Modern CPUs have multiple cores (dual-core, quad-core, octa-core) allowing them to process several tasks simultaneously. Popular CPU manufacturers include Intel and AMD.";
  }
  if (
    msg.includes("ip address") ||
    msg.includes("what is an ip") ||
    msg.includes("ipv4") ||
    msg.includes("ipv6") ||
    msg.includes("internet protocol address") ||
    (msg.includes("ip") && msg.includes("address"))
  ) {
    return "An IP (Internet Protocol) address is a unique numerical label assigned to every device connected to a network. It identifies the device and its location on the network, allowing data to be sent and received correctly. IPv4 addresses look like 192.168.1.1. IPv6 is the newer format that supports far more devices. Your IP address can be public (visible on the Internet) or private (within a local network).";
  }
  if (
    msg.includes("database") ||
    msg.includes("what is a database") ||
    msg.includes("mysql") ||
    msg.includes("postgresql") ||
    msg.includes("sql") ||
    msg.includes("mongodb") ||
    (msg.includes("data") && msg.includes("stored"))
  ) {
    return "A database is an organized collection of structured data stored electronically so it can be easily accessed, managed, and updated. Databases power virtually every digital application — from banking systems and social media to online shopping and healthcare records. Common database systems include MySQL, PostgreSQL, Oracle, and MongoDB. Data is organized in tables (rows and columns) in relational databases.";
  }
  if (
    msg.includes("http") ||
    msg.includes("https") ||
    msg.includes("what is https") ||
    msg.includes("ssl") ||
    msg.includes("tls") ||
    msg.includes("secure website") ||
    (msg.includes("padlock") && msg.includes("browser"))
  ) {
    return "HTTP (HyperText Transfer Protocol) is the protocol used to transfer data between a web browser and a website. HTTPS (HTTP Secure) is the encrypted version — it uses SSL/TLS encryption to protect data in transit, preventing hackers from intercepting sensitive information like passwords and credit card numbers. Always look for HTTPS and the padlock icon in your browser when entering personal information online.";
  }
  if (
    msg.includes("binary") ||
    msg.includes("binary code") ||
    msg.includes("what is binary") ||
    msg.includes("zeros and ones") ||
    msg.includes("0 and 1") ||
    msg.includes("bit") ||
    msg.includes("byte")
  ) {
    return "Binary code is the fundamental language of computers, consisting of only two digits: 0 and 1. Every piece of data — text, images, video, programs — is ultimately stored and processed as binary. A single binary digit is called a bit. Eight bits make a byte. Binary works because computers use electronic switches (transistors) that are either OFF (0) or ON (1).";
  }
  if (
    msg.includes("algorithm") ||
    msg.includes("what is an algorithm") ||
    msg.includes("sorting algorithm") ||
    msg.includes("time complexity") ||
    msg.includes("computer science") ||
    (msg.includes("step") &&
      msg.includes("instructions") &&
      msg.includes("problem"))
  ) {
    return "An algorithm is a step-by-step set of instructions or rules designed to solve a problem or complete a task. In computing, algorithms are the logical foundation of all software. When you search on Google, stream on Netflix, or get a route from a map app, algorithms are working behind the scenes. Algorithms are evaluated by their speed (time complexity) and memory usage (space complexity). Sorting, searching, and encryption are classic algorithmic problems in computer science.";
  }

  return "Great question! GUGS AI is here to connect you with knowledge from the Man's Worldwide Network. Try exploring one of our topic categories above for more answers.";
}

function getTopicSummaryIntro(topic: TopicKey): string {
  return `Here are the top questions in **${topic}**. Tap any question below to get the full answer instantly:`;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ============================================================
// NavBar
// ============================================================

function NavBar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3"
      style={{
        background: "oklch(0.09 0.025 265 / 0.95)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid oklch(0.78 0.155 82 / 0.15)",
      }}
    >
      <div className="flex items-center gap-3">
        <img
          src="/assets/generated/gugs-logo-transparent.dim_400x400.png"
          alt="GUGS Eagle Logo"
          className="h-9 w-9 object-contain"
        />
        <span className="font-display text-xl font-bold gold-text tracking-wide">
          GUGS AI
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Badge className="safe-badge text-xs font-body font-medium flex items-center gap-1 px-2 py-1">
          <Shield className="h-3 w-3" />
          Safe & Trusted
        </Badge>
      </div>
    </nav>
  );
}

// ============================================================
// TopicSummaryCard — rendered inside chat for topic chip responses
// ============================================================

function TopicSummaryCard({
  topic,
  onAskQuestion,
}: {
  topic: TopicKey;
  onAskQuestion: (q: string) => void;
}) {
  const color = TOPIC_COLORS[topic];
  const questions = QA_DATA[topic];

  return (
    <div
      className="mt-2 rounded-xl overflow-hidden"
      style={{
        border: `1px solid ${color.slice(0, -1)} / 0.3)`,
        background: `${color.slice(0, -1)} / 0.06)`,
      }}
    >
      <div
        className="flex items-center gap-2 px-4 py-3"
        style={{
          background: `${color.slice(0, -1)} / 0.12)`,
          borderBottom: `1px solid ${color.slice(0, -1)} / 0.2)`,
        }}
      >
        <span style={{ color }}>{TOPIC_ICONS_SM[topic]}</span>
        <span className="font-body font-bold text-sm" style={{ color }}>
          {topic}
        </span>
        <span
          className="font-body text-xs ml-auto"
          style={{ color: "oklch(0.50 0.03 260)" }}
        >
          {questions.length} questions
        </span>
      </div>
      <div
        className="flex flex-col divide-y"
        style={{ borderColor: `${color.slice(0, -1)} / 0.12)` }}
      >
        {questions.map((qa, i) => (
          <button
            type="button"
            key={qa.question}
            onClick={() => onAskQuestion(qa.question)}
            className="flex items-center gap-3 px-4 py-3 text-left transition-all duration-150 group w-full"
            style={{ background: "transparent" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                `${color.slice(0, -1)} / 0.1)`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            <span
              className="flex-shrink-0 w-5 h-5 rounded-full text-xs font-bold font-body flex items-center justify-center"
              style={{
                background: `${color.slice(0, -1)} / 0.2)`,
                color,
              }}
            >
              {i + 1}
            </span>
            <span
              className="font-body text-sm flex-1 leading-snug"
              style={{ color: "oklch(0.82 0.02 90)" }}
            >
              {qa.question}
            </span>
            <ChevronDown
              className="h-3.5 w-3.5 flex-shrink-0 -rotate-90 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ color }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// ChatSection
// ============================================================

function ChatSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "gugs",
      text: "Welcome to GUGS AI — Man's Worldwide Network! I'm here to answer your questions on technology, health, science, global news, connectivity, and world events. Tap a topic chip below or type your question!",
      time: formatTime(new Date()),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message count change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isTyping]);

  // Handle questions sent from topic summary cards
  const dispatchQuestion = useCallback(
    (question: string) => {
      if (isTyping) return;
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        text: question,
        time: formatTime(new Date()),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);

      setTimeout(() => {
        const response = getGUGSResponse(question);
        const gugsMsg: ChatMessage = {
          id: `gugs-${Date.now()}`,
          role: "gugs",
          text: response,
          time: formatTime(new Date()),
        };
        setMessages((prev) => [...prev, gugsMsg]);
        setIsTyping(false);
      }, 850);
    },
    [isTyping],
  );

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    dispatchQuestion(trimmed);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  // Topic chip handler — sends a summary card
  function handleTopicChip(topic: TopicKey) {
    if (isTyping) return;
    const userMsg: ChatMessage = {
      id: `user-topic-${Date.now()}`,
      role: "user",
      text: `Tell me about ${topic}`,
      time: formatTime(new Date()),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const gugsMsg: ChatMessage = {
        id: `gugs-topic-${Date.now()}`,
        role: "gugs",
        text: getTopicSummaryIntro(topic),
        time: formatTime(new Date()),
        topicSummary: topic,
      };
      setMessages((prev) => [...prev, gugsMsg]);
      setIsTyping(false);
    }, 750);
  }

  return (
    <section
      className="relative min-h-screen pt-20 pb-8 px-6"
      style={{ background: "oklch(0.10 0.028 262)" }}
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span
            className="inline-block font-body text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full"
            style={{
              color: "oklch(0.78 0.155 82)",
              background: "oklch(0.78 0.155 82 / 0.1)",
              border: "1px solid oklch(0.78 0.155 82 / 0.25)",
            }}
          >
            Live Chat
          </span>
          <h2
            className="font-display text-4xl md:text-5xl font-black mb-3"
            style={{ color: "oklch(0.94 0.02 90)" }}
          >
            Ask GUGS
          </h2>
          <p
            className="font-body text-lg"
            style={{ color: "oklch(0.58 0.03 260)" }}
          >
            Type any question or tap a topic chip for instant answers from Man's
            Worldwide Network.
          </p>
        </motion.div>

        {/* Topic chips */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 justify-center mb-6"
        >
          {TOPIC_CHIPS.map(({ label, topic }) => {
            const color = TOPIC_COLORS[topic];
            return (
              <button
                type="button"
                key={topic}
                data-ocid="nav.tab"
                onClick={() => handleTopicChip(topic)}
                disabled={isTyping}
                className="flex items-center gap-1.5 font-body text-xs font-semibold px-3 py-2 rounded-full transition-all duration-200 disabled:opacity-40"
                style={{
                  background: `${color.slice(0, -1)} / 0.1)`,
                  border: `1px solid ${color.slice(0, -1)} / 0.3)`,
                  color,
                }}
                onMouseEnter={(e) => {
                  if (!isTyping)
                    (e.currentTarget as HTMLElement).style.background =
                      `${color.slice(0, -1)} / 0.2)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    `${color.slice(0, -1)} / 0.1)`;
                }}
              >
                {TOPIC_ICONS_SM[topic]}
                {label}
              </button>
            );
          })}
        </motion.div>

        {/* Chat window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl overflow-hidden"
          style={{
            background: "oklch(0.13 0.035 260)",
            border: "1px solid oklch(0.78 0.155 82 / 0.25)",
            boxShadow: "0 8px 40px oklch(0 0 0 / 0.5)",
          }}
        >
          {/* Chat Header */}
          <div
            className="flex items-center justify-between px-6 py-4"
            style={{
              background: "oklch(0.09 0.025 265)",
              borderBottom: "1px solid oklch(0.78 0.155 82 / 0.2)",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src="/assets/generated/gugs-logo-transparent.dim_400x400.png"
                  alt="GUGS Avatar"
                  className="w-10 h-10 object-contain rounded-full"
                  style={{
                    background: "oklch(0.78 0.155 82 / 0.1)",
                    padding: "2px",
                  }}
                />
                <div
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                  style={{
                    background: "oklch(0.65 0.18 145)",
                    borderColor: "oklch(0.09 0.025 265)",
                  }}
                />
              </div>
              <div>
                <p className="font-body font-bold text-sm gold-text">GUGS AI</p>
                <p
                  className="font-body text-xs"
                  style={{ color: "oklch(0.55 0.03 260)" }}
                >
                  Man's Worldwide Network
                </p>
              </div>
            </div>
            <Badge className="safe-badge text-xs font-body font-medium flex items-center gap-1 px-2 py-1">
              <Shield className="h-3 w-3" />
              Safe &amp; Trusted
            </Badge>
          </div>

          {/* Messages */}
          <ScrollArea className="h-[480px] px-4 py-4">
            <div className="flex flex-col gap-4">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-end gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {msg.role === "gugs" && (
                      <img
                        src="/assets/generated/gugs-logo-transparent.dim_400x400.png"
                        alt="GUGS"
                        className="w-8 h-8 object-contain rounded-full flex-shrink-0 mb-1 self-start mt-1"
                        style={{
                          background: "oklch(0.78 0.155 82 / 0.1)",
                          padding: "2px",
                        }}
                      />
                    )}
                    <div
                      className={`max-w-[82%] flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`px-4 py-3 rounded-2xl text-sm font-body leading-relaxed ${
                          msg.role === "user"
                            ? "chat-user-bubble rounded-br-sm"
                            : "chat-gugs-bubble rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                        {/* Topic summary card inside GUGS message */}
                        {msg.topicSummary && (
                          <TopicSummaryCard
                            topic={msg.topicSummary}
                            onAskQuestion={dispatchQuestion}
                          />
                        )}
                      </div>
                      <span
                        className="text-xs mt-1 px-1 font-body"
                        style={{ color: "oklch(0.42 0.03 260)" }}
                      >
                        {msg.time}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-end gap-2"
                  >
                    <img
                      src="/assets/generated/gugs-logo-transparent.dim_400x400.png"
                      alt="GUGS"
                      className="w-8 h-8 object-contain rounded-full flex-shrink-0 mb-1"
                      style={{
                        background: "oklch(0.78 0.155 82 / 0.1)",
                        padding: "2px",
                      }}
                    />
                    <div
                      className="px-4 py-3 rounded-2xl rounded-bl-sm chat-gugs-bubble flex items-center gap-1"
                      data-ocid="chat.loading_state"
                    >
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -5, 0] }}
                          transition={{
                            duration: 0.6,
                            delay: i * 0.15,
                            repeat: Number.POSITIVE_INFINITY,
                          }}
                          className="w-2 h-2 rounded-full"
                          style={{ background: "oklch(0.78 0.155 82)" }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input area */}
          <div
            className="flex items-center gap-3 px-4 py-4"
            style={{
              background: "oklch(0.11 0.03 261)",
              borderTop: "1px solid oklch(0.28 0.05 255)",
            }}
          >
            <Input
              data-ocid="chat.input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask GUGS anything about the world…"
              className="flex-1 font-body text-sm rounded-xl border-0 focus-visible:ring-1"
              style={{
                background: "oklch(0.16 0.04 255)",
                color: "oklch(0.90 0.02 90)",
              }}
              disabled={isTyping}
            />
            <Button
              data-ocid="chat.submit_button"
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              size="icon"
              className="w-11 h-11 rounded-xl flex-shrink-0 transition-all duration-200"
              style={{
                background:
                  input.trim() && !isTyping
                    ? "linear-gradient(135deg, oklch(0.86 0.165 88), oklch(0.78 0.155 82))"
                    : "oklch(0.22 0.04 255)",
                color:
                  input.trim() && !isTyping
                    ? "oklch(0.09 0.025 265)"
                    : "oklch(0.45 0.03 260)",
              }}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </motion.div>

        {/* Quick text suggestions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-5"
        >
          <p
            className="font-body text-xs text-center mb-3 tracking-widest uppercase"
            style={{ color: "oklch(0.38 0.03 260)" }}
          >
            Or try one of these:
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              "What is AI?",
              "How does the Internet work?",
              "What is 5G?",
              "What is a CPU?",
              "What is RAM?",
              "What is an algorithm?",
              "What is binary code?",
              "What is an IP address?",
              "What is an operating system?",
              "What is HTTPS?",
              "Benefits of exercise",
              "What causes climate change?",
              "How big is the universe?",
              "What is DNA?",
              "What is a VPN?",
              "World population growth",
            ].map((suggestion) => (
              <button
                type="button"
                key={suggestion}
                onClick={() => setInput(suggestion)}
                className="font-body text-xs px-3 py-1.5 rounded-full transition-all duration-200"
                style={{
                  background: "oklch(0.16 0.04 255 / 0.8)",
                  border: "1px solid oklch(0.28 0.05 255)",
                  color: "oklch(0.62 0.03 260)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.78 0.155 82 / 0.5)";
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.78 0.155 82)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.28 0.05 255)";
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.62 0.03 260)";
                }}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// Footer
// ============================================================

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`;

  return (
    <footer
      className="relative py-12 px-6 text-center"
      style={{
        background: "oklch(0.09 0.025 265)",
        borderTop: "1px solid oklch(0.78 0.155 82 / 0.15)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-4">
          <img
            src="/assets/generated/gugs-logo-transparent.dim_400x400.png"
            alt="GUGS AI"
            className="h-12 w-12 object-contain opacity-70"
          />
          <p className="font-display text-xl font-bold gold-text">GUGS AI</p>
          <p
            className="font-body text-sm"
            style={{ color: "oklch(0.42 0.03 260)" }}
          >
            Man's Worldwide Network — Safe, intelligent, global knowledge.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <Badge className="safe-badge text-xs font-body flex items-center gap-1 px-3 py-1">
              <Shield className="h-3 w-3" />
              Safe &amp; Trusted
            </Badge>
            <Badge
              className="text-xs font-body flex items-center gap-1 px-3 py-1"
              style={{
                background: "oklch(0.78 0.155 82 / 0.1)",
                border: "1px solid oklch(0.78 0.155 82 / 0.3)",
                color: "oklch(0.78 0.155 82)",
              }}
            >
              <Globe className="h-3 w-3" />
              Worldwide Network
            </Badge>
          </div>
          <div
            className="w-24 h-px mt-4"
            style={{ background: "oklch(0.78 0.155 82 / 0.3)" }}
          />
          <p
            className="font-body text-xs"
            style={{ color: "oklch(0.38 0.03 260)" }}
          >
            © {year}. Built with ♥ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:underline"
              style={{ color: "oklch(0.65 0.10 82)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// Main App
// ============================================================

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{ background: "oklch(0.09 0.025 265)" }}
    >
      <NavBar />
      <ChatSection />
      <Footer />
    </div>
  );
}
