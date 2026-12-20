export const profile = {
  name: "Tanishq Jain",
  location: "Jaipur, India",
  timezone: "Asia/Kolkata",
  github: "iamtanishqjain",
  email: "tanishqjain7014@gmail.com",
  linkedin: "https://www.linkedin.com/in/tanishq-jain-660b5336a",
  resume: "/Tanishq_Jain_Resume.pdf",
};

const avatar = (id: number) => `https://avatars.githubusercontent.com/u/${id}?v=4&s=96`;

export type Experience = {
  company: string;
  role: string;
  team: string;
  period: string;
  location: string;
  badge?: string;
  logo?: string;
  initials?: string;
  href?: string;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "CNCF Volcano",
    role: "Member",
    team: "volcano-sh · Kubernetes batch scheduling and LLM inference",
    period: "Nov 2026 – Present",
    location: "Remote",
    badge: "Remote",
    logo: avatar(47214749),
    href: "https://github.com/volcano-sh",
    points: [
      "Accepted into the **volcano-sh** CNCF organisation after **{volcano} merged pull requests** in **Go and Kubernetes** across Volcano and Kthena, its LLM inference gateway.",
      "Fixed the inference router **rejecting every valid JWT** when no issuer was configured (#1831), which broke authenticated routing cluster-wide.",
      "Fixed the router controller keeping **workqueue rate-limiter state** after a successful sync, leaving a recovered backend throttled until restart (#1788), and the admission webhook rejecting roles **scaled to zero replicas** during rolling updates (#1750).",
      "Reported **23 issues** with commit-pinned reproductions and shipped the fix for each, across the router, autoscaler, webhook, tokenizer service and CI.",
    ],
    stack: ["Go", "Kubernetes", "Controllers", "Webhooks", "LLM Inference"],
  },
  {
    company: "TangibleX Studios",
    role: "Engineering Intern",
    team: "Computer Vision and AI Systems",
    period: "Aug 2026 – Sep 2026",
    location: "Jaipur, India",
    logo: "/tangible.svg",
    points: [
      "Built the **cross-camera person re-identification** pipeline for the People Counting System, holding one global ID per person across non-overlapping cameras; **96.8% accuracy** (30/31) on hand-labelled ground truth and the Market-1501 benchmark.",
      "Replaced colour-histogram matching with a **PersonViT** vision-transformer embedder averaged over mirrored crops, raising separability **AUC from 0.975 to 0.996**.",
      "Profiled the GPU pipeline with CUDA-synchronised stage timing: the transformer held **71% of per-frame time**, not the detector. Cut processing **3.5x** with frame striding and no change to the measured count.",
    ],
    stack: ["PyTorch", "Vision Transformers", "YOLO", "DeepSORT", "CUDA", "OpenCV"],
  },
  {
    company: "Open Source",
    role: "Contributor",
    team: "Sugar Labs, RUXAILAB, CircuitVerse, C2SI DataLoom, Rocket.Chat, Apicurio",
    period: "Jul 2026 – Present",
    location: "Remote",
    badge: "Remote",
    logo: avatar(3996398),
    href: `https://github.com/pulls?q=is%3Apr+author%3Aiamtanishqjain+is%3Amerged`,
    points: [
      "Authored **{os} merged pull requests across {osOrgs} open-source organisations**, covering reliability, correctness, security, testing and tooling.",
      "Fixed correctness bugs in **Sugar Labs Music Blocks** across the MusicXML, ABC and LilyPond export pipelines, each verified with external converters and covered by a test that fails before the fix.",
      "Shipped internationalisation, time-zone-correct charting and audio-recording recovery for **RUXAILAB**, a UX research platform.",
      "Resolved an esbuild security advisory in **DataLoom** with the smallest viable fix (2 packages instead of 9), and traced broken media seeking in **Rocket.Chat** to a missing `Accept-Ranges` header.",
    ],
    stack: ["TypeScript", "JavaScript", "Vue", "Node.js", "Testing"],
  },
];

export type Project = {
  name: string;
  repo: string;
  blurb: string;
  points: string[];
  stack: string[];
  live?: string;
  label: string;
};

export const projects: Project[] = [
  {
    name: "Mini Onyx",
    repo: "mini-onyx",
    label: "self-hosted rag",
    blurb: "Chat with your own documents, fully offline.",
    points: [
      "FastAPI backend and Next.js frontend for document search and question answering on local hardware.",
      "Custom cosine-similarity vector store instead of a hosted vector DB, Llama 3 embeddings via Ollama, one-command Docker Compose deploy.",
    ],
    stack: ["Python", "FastAPI", "Next.js", "Ollama", "Docker"],
  },
  {
    name: "AutoEIT",
    repo: "AutoEIT",
    label: "speech · cern human-ai",
    blurb: "Transcribes and scores Spanish Elicited Imitation Test recordings.",
    points: [
      "Whisper Large transcription pipeline built with the CERN Human-AI Team for second-language acquisition research.",
      "Dynamic-programming alignment of transcripts to prompts at 30/30 accuracy, plus a rule-based scoring rubric with 7/7 passing tests.",
    ],
    stack: ["Python", "Whisper", "NLP"],
  },
  {
    name: "Legal Compliance AI",
    repo: "legal-compliance-ai",
    label: "contract risk",
    blurb: "Flags LOW / MEDIUM / HIGH labour-law risk in employment contracts.",
    points: [
      "JWT-authenticated REST API using MiniLM semantic matching and a weighted scoring engine.",
      "65% exact match (13/20) with zero false negatives on a labelled set.",
    ],
    stack: ["Python", "FastAPI", "JWT", "Sentence Transformers"],
  },
  {
    name: "UIDAI Anomaly Detection",
    repo: "UIDAI-HACKATHON",
    label: "uidai hackathon",
    blurb: "Explainable anomaly detection over Aadhaar enrolment data.",
    points: [
      "Z-score detection over ~1,000 districts flagged 29 with significant demographic anomalies, ranked by severity for targeted audits.",
      "Drills down from state to district to pincode to localise exactly what drives each anomaly.",
    ],
    stack: ["Python", "Pandas", "NumPy", "SciPy"],
  },
  {
    name: "Cynbit Blueprint",
    repo: "cynbit-project-blueprint",
    label: "scoping wizard",
    blurb: "Project scoping wizard prototype for cynbit.in.",
    points: [
      "Four-step wizard: pick a service, scope, starting point and deadline, and get an indicative timeline and team.",
      "Pure-function estimate logic with unit tests, and a server route that re-validates and forwards each brief.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind"],
    live: "https://cynbit-blueprint.vercel.app",
  },
  {
    name: "CNN · CIFAR-10",
    repo: "CNN_CIFAR10",
    label: "from scratch",
    blurb: "A convolutional network for 10-class image classification.",
    points: ["Built from scratch in TensorFlow/Keras with no pretrained weights."],
    stack: ["TensorFlow", "Keras", "Python"],
  },
];

export const achievements = [
  {
    title: "Amazon ML Summer School",
    tag: "Shortlisted",
    year: "2026",
    sub: "Qualified for the selection test",
    stats: [
      { value: "130K+", label: "Applicants" },
      { value: "Top 30K", label: "Shortlist" },
      { value: "2026", label: "Cohort" },
    ],
  },
  {
    title: "TangibleX Studios",
    tag: "Excellence",
    year: "2026",
    sub: "Certificate of Excellence · People Counting System",
    stats: [
      { value: "96.8%", label: "Re-ID acc." },
      { value: "0.996", label: "AUC" },
      { value: "3.5x", label: "Faster" },
    ],
  },
];

export const highlights = [
  { tag: "CERN · 2026", text: "Collaborated with the CERN Human-AI Team on speech transcription research" },
  { tag: "ORACLE · 2026", text: "Oracle Agentic AI Certified Foundations Associate" },
  { tag: "UIDAI", text: "Built explainable anomaly detection for Aadhaar demographic analysis" },
  { tag: "HACKERRANK", text: "5-Star Problem Solving badge" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Go", "Python", "TypeScript", "JavaScript", "C++", "SQL"] },
  { group: "Infrastructure", items: ["Kubernetes", "Docker", "Linux", "AWS", "Git", "PostgreSQL"] },
  {
    group: "AI / ML",
    items: ["PyTorch", "OpenCV", "CUDA", "Vision Transformers", "YOLO", "DeepSORT", "Whisper ASR", "LLMs", "RAG", "Vector Search", "Ollama"],
  },
  { group: "Backend & Web", items: ["FastAPI", "Flask", "Node.js", "Next.js", "React", "REST APIs", "JWT Auth"] },
];

export const education = {
  school: "Jaipur Engineering College and Research Centre",
  short: "JECRC",
  degree: "B.Tech, Computer Science (AI & ML)",
  period: "Sep 2024 – Jun 2028",
  location: "Jaipur, India",
  cgpa: "8.3",
};

export const sections = [
  { id: "experience", label: "Experience" },
  { id: "open-source", label: "Open Source" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];
