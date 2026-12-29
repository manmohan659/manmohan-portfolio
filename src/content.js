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
    { value: '4,096', label: 'context tokens' },
    { value: '24', label: 'layers' },
    { value: '8×', label: 'H100 GPUs' },
  ],
  github: 'https://github.com/manmohan659/nanochat',
  weights: 'https://huggingface.co/ManmohanSharma/samosachaat-d24',
};

export const nativeSpecZ = {
  results: [
    { dataset: 'DESI, held out', ours: '0.069', aion: '0.074', verdict: 'Slightly lower error' },
    { dataset: 'VIPERS, unseen instrument', ours: '0.172', aion: '0.274', verdict: '37% lower error' },
    { dataset: 'SDSS, unseen instrument', ours: '0.382', aion: '0.127', verdict: 'AION-base did better' },
  ],
  models: [
    { label: '76M model', href: 'https://huggingface.co/ManmohanSharma/NativeSpecZ-FM-76M' },
    { label: '296M model', href: 'https://huggingface.co/ManmohanSharma/NativeSpecZ-296M' },
  ],
};

// Proposed public copy for review. Keep employer details high-level in every view.
export const currentRole = {
  title: 'Full Stack Engineer',
  place: 'Lender Toolkit',
  period: 'Feb 2026 – present',
  summary: 'I took Lender Toolkit’s AI agent platform from concept to production.',
}

export const introduction = 'I’m Manmohan Sharma, a full stack engineer at Lender Toolkit. I’ve trained one model to chat and two more to read the light from distant galaxies.'

export const pastRoles = [
  {
    period: 'May 2025 – Jan 2026',
    title: 'Machine Learning Intern',
    place: 'Lender Toolkit',
    summary: 'I built search tools for mortgage guidelines.',
  },
  {
    period: 'Jul 2022 – Aug 2024',
    title: 'Engineer II, Software Development',
    place: 'Accelya',
    summary: 'I built integrations between airline accounting and operations software, then brought their data into one dashboard.',
  },
  {
    period: 'Oct 2020 – Jul 2022',
    title: 'Software Developer',
    place: 'Tata Consultancy Services',
    summary: 'I built financial reporting services and helped introduce passwordless sign-in across more than 100 products.',
  },
]

export const education = [
  { degree: 'MS, Computer Science (AI)', school: 'University of San Francisco, 2026' },
  { degree: 'BE, Computer Engineering', school: 'University of Mumbai, 2020' },
]

export const paper = {
  title: 'Respiratory Sound Classification for Remote Diagnosis',
  summary: 'We studied how neural networks can classify breathing sounds from audio recordings.',
  href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3697586',
}

export const year = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  timeZone: 'America/Los_Angeles',
}).format(new Date())
