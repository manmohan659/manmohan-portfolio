// All copy and links for the site live here, so text edits never touch layout.

export const links = {
  chat: 'https://samosachaat.art/login',
  email: 'mailto:manmohan659@gmail.com',
  github: 'https://github.com/manmohan659',
  huggingFace: 'https://huggingface.co/ManmohanSharma',
  linkedin: 'https://www.linkedin.com/in/manmohan-sharma-716661167',
  x: 'https://x.com/manny__sharma',
};

export const samosaChaat = {
  stats: [
    { value: '1.38B', label: 'parameters' },
    { value: '16K', label: 'token context' },
    { value: '24', label: 'layers' },
    { value: '8×', label: 'H100 GPUs' },
  ],
  github: 'https://github.com/manmohan659/nanochat',
  weights: 'https://huggingface.co/ManmohanSharma/samosachaat-d24',
};

export const nativeSpecZ = {
  results: [
    { dataset: 'DESI, held out', ours: '0.069', aion: '0.074', verdict: 'Edges past AION-base' },
    { dataset: 'VIPERS, unseen instrument', ours: '0.172', aion: '0.274', verdict: '37% better than AION-base' },
    { dataset: 'SDSS, unseen instrument', ours: '0.382', aion: '0.127', verdict: 'AION-base wins this one' },
  ],
  models: [
    { label: '76M model', href: 'https://huggingface.co/ManmohanSharma/NativeSpecZ-FM-76M' },
    { label: '296M model', href: 'https://huggingface.co/ManmohanSharma/NativeSpecZ-296M' },
  ],
};

export const lennySteps = [
  'Identity and policy',
  'Plan',
  'Subagents and pipelines',
  'Loan system gateway',
  'Human approval',
];

export const pastRoles = [
  {
    period: 'May 2025 – Jan 2026',
    title: 'Machine Learning Intern',
    place: 'Lender Toolkit · San Francisco',
    summary:
      'Shipped a mortgage-processing agent on LangChain and LangGraph, bringing p95 latency from 5.1s to 2.1s. Fine-tuned Qwen-16B with QLoRA for RAG evaluations, lifting nDCG@10 from 0.61 to 0.76.',
  },
  {
    period: 'Jul 2022 – Jul 2024',
    title: 'Engineer II, Software',
    place: 'Accelya · Mumbai',
    summary:
      'Built real-time pipelines on Spark, Kafka and Elasticsearch to power cargo price prediction. Model tuning with ARIMA and LSTM improved forecasting accuracy by 30%.',
  },
  {
    period: 'Aug 2020 – Aug 2022',
    title: 'Full Stack Developer',
    place: 'Tata Consultancy Services · Mumbai',
    summary:
      'Led passwordless single sign-on across 100+ products and launched 40+ Spring Boot APIs. Cut latency 25% with Redis caching, WebSockets and request coalescing.',
  },
  {
    period: 'Jun 2019 – Apr 2020',
    title: 'Software Developer Intern',
    place: 'Indian Institute of Tropical Meteorology · Pune',
    summary:
      'Developed segmentation models for rainfall nowcasting, trained on 17 years of data from the Pratyush supercomputer.',
  },
];

export const education = [
  { degree: 'MS, Computer Science (AI)', school: 'University of San Francisco · 2024 – 2026' },
  { degree: 'BE, Computer Science', school: 'University of Mumbai · 2016 – 2020' },
];

export const paper = {
  title: 'Respiratory Sound Classification for Remote Diagnosis',
  summary:
    'Classifying respiratory sounds with machine learning, using audio processing and neural networks to make remote diagnosis more reliable.',
  href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3697586',
};
