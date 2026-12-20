import {
  siCplusplus,
  siDocker,
  siFastapi,
  siFlask,
  siGit,
  siGithub,
  siGo,
  siHuggingface,
  siJavascript,
  siJsonwebtokens,
  siKeras,
  siKubernetes,
  siLinux,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siNvidia,
  siOllama,
  siOpencv,
  siPandas,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siScipy,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

const brand: Record<string, SimpleIcon> = {
  Go: siGo,
  Python: siPython,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "C++": siCplusplus,
  PostgreSQL: siPostgresql,
  Kubernetes: siKubernetes,
  Docker: siDocker,
  Linux: siLinux,
  Git: siGit,
  PyTorch: siPytorch,
  OpenCV: siOpencv,
  CUDA: siNvidia,
  Ollama: siOllama,
  FastAPI: siFastapi,
  Flask: siFlask,
  "Node.js": siNodedotjs,
  "Next.js": siNextdotjs,
  React: siReact,
  "JWT Auth": siJsonwebtokens,
  JWT: siJsonwebtokens,
  "Sentence Transformers": siHuggingface,
  "Vision Transformers": siHuggingface,
  TensorFlow: siTensorflow,
  Keras: siKeras,
  Tailwind: siTailwindcss,
  Pandas: siPandas,
  NumPy: siNumpy,
  SciPy: siScipy,
  Vue: siVuedotjs,
};

export function TechIcon({ name, className = "size-3.5" }: { name: string; className?: string }) {
  const icon = brand[name];
  if (!icon) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="5" y="5" width="14" height="14" rx="3" />
        <path d="M9 12h6" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}

type P = { className?: string };
const base = (className = "size-4") => ({
  className,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const GithubIcon = ({ className = "size-4" }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d={siGithub.path} />
  </svg>
);

export const LinkedinIcon = ({ className = "size-4" }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

export const MailIcon = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const FileIcon = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>
);

export const ArrowIcon = ({ className = "size-3" }: P) => (
  <svg {...base(className)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ChevronIcon = ({ className = "size-3.5" }: P) => (
  <svg {...base(className)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const PinIcon = ({ className = "size-3.5" }: P) => (
  <svg {...base(className)}>
    <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const StarIcon = ({ className = "size-3" }: P) => (
  <svg {...base(className)}>
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z" />
  </svg>
);

export const DownloadIcon = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
  </svg>
);
