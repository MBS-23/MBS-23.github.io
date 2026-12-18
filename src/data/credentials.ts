/**
 * Certifications, recognition and the training knowledge core.
 * Nothing here is invented — no certificate numbers, no fabricated issuers.
 */

/**
 * A certification, a training programme, an internship certificate and a
 * recognition are four different claims. They are labelled separately here so
 * the site can never imply an exam was passed when a course was attended.
 */
export type CredentialKind = 'certification' | 'training' | 'programme' | 'recognition'

export const CREDENTIAL_GROUPS: { kind: CredentialKind; label: string; note: string }[] = [
  { kind: 'certification', label: 'Certifications', note: 'Passed exams with an issuer and a validity date' },
  { kind: 'programme', label: 'Internships', note: 'Internships and government programmes completed' },
  { kind: 'training', label: 'Training programmes', note: 'Structured courses completed — training, not employment' },
  { kind: 'recognition', label: 'Recognition', note: 'Awarded for performance, not attendance' },
]

export const documents = {
  skills: 'https://drive.google.com/drive/folders/1rk6esD11VnLoDVBtCqw1jFn3y6UpjO4N?usp=sharing',
  huebits: 'https://drive.google.com/drive/folders/1fCG2uEhRNSUzFdrhf8D8ecCI6jP8IxIp?usp=sharing',
  supraja: 'https://drive.google.com/drive/folders/1q4jsidWDaris4G69BIvNAljN5kh7oS0r?usp=drive_link',
  cothon: 'https://drive.google.com/drive/folders/1aPAo4HAeN1GuZYdzf_2tTuvxdvGGOyo8?usp=sharing',
  aimer: 'https://drive.google.com/drive/folders/1rLC3uSfb-3QkwctziFKf9hXHK6-Qvv9I?usp=sharing',
  foundations: 'https://drive.google.com/file/d/1AFaBCRQdYaMLtHEXnfTL-apDqROr5iAz/view?usp=drive_link',
  vector: 'https://drive.google.com/file/d/1G5l-6v9a0Px1vDeGb3nRCIvTsfXn2DSj/view?usp=drive_link',
} as const

export const internshipFolders: Partial<Record<string, keyof typeof documents>> = {
  skillsuprise: 'skills',
  huebits: 'huebits',
  'supraja-advanced': 'supraja',
  'supraja-vapt': 'supraja',
  cothon: 'cothon',
  'aimer-dl': 'aimer',
  'aimer-apsche': 'aimer',
}

export interface Certification {
  document?: keyof typeof documents
  title: string
  issuer: string
  meta: string | null
  kind: CredentialKind
  energy: 'cyber' | 'ai' | 'safe' | 'warn' | 'prompt'
}

export const certifications: Certification[] = [
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    document: 'foundations',
    issuer: 'Oracle',
    meta: 'Valid until 30 October 2027',
    kind: 'certification',
    energy: 'ai',
  },
  {
    title: 'Oracle AI Vector Search Certified Professional',
    document: 'vector',
    issuer: 'Oracle',
    meta: 'Valid until 30 October 2027',
    kind: 'certification',
    energy: 'ai',
  },
  {
    title: 'CEH V12 Track — Ethical Hacking & Cyber Security Specialisation',
    issuer: 'Skills Uprise',
    meta: 'Six-month programme · from January 2026',
    kind: 'training',
    energy: 'cyber',
  },
  {
    title: 'SOC with AI — L2 / L3',
    issuer: 'CyberGuide Telugu',
    meta: '22 Apr 2026 — 30 Jun 2026',
    kind: 'training',
    energy: 'safe',
  },
  {
    title: 'Cyber Security Analyst Intern',
    issuer: 'Skills Uprise Spectranox',
    meta: 'Feb – Aug 2026',
    document: 'skills',
    kind: 'programme',
    energy: 'cyber',
  },
  {
    title: 'Generative AI Intern · OmniAI Cloud',
    issuer: 'Huebits Tech Pvt. Ltd.',
    meta: 'Jan – Mar 2026',
    document: 'huebits',
    kind: 'programme',
    energy: 'ai',
  },
  {
    title: 'Web application security internships and recommendation letters',
    issuer: 'Supraja Technologies',
    meta: 'May – Jul 2025 and Sep 2025 – Jan 2026',
    document: 'supraja',
    kind: 'programme',
    energy: 'cyber',
  },
  {
    title: 'AI and Machine Learning Intern · ClauseLensAI',
    issuer: 'Cothon Solutions',
    meta: 'May – Jul 2025',
    document: 'cothon',
    kind: 'programme',
    energy: 'ai',
  },
  {
    title: 'Artificial intelligence and deep learning internships',
    issuer: 'AIMER Society',
    meta: '2024 and 2025',
    document: 'aimer',
    kind: 'programme',
    energy: 'ai',
  },
  {
    title: 'Certificate of Excellence — Ethical Hacking & Cyber Security Workshop',
    issuer: 'Supraja Technologies',
    meta: 'Level 1 · top performer among ~120 participants',
    kind: 'recognition',
    energy: 'cyber',
  },
  {
    title: 'Certificate of Appreciation — “THE FAST-TRACK: The Sitean Show”',
    issuer: 'SASI Institute of Technology and Engineering',
    meta: null,
    kind: 'recognition',
    energy: 'warn',
  },
  {
    title: 'Cyber Security Police Internship',
    issuer: 'Amroha Police (Government)',
    meta: '11 — 21 June 2026',
    kind: 'programme',
    energy: 'cyber',
  },
]

/** Letters issued by an organisation — the hardest evidence there is. */
export const letters = [
  {
    title: 'Letter of Recommendation — placement',
    issuer: 'Supraja Technologies',
    detail: 'Issued after the Web Application VAPT internship.',
  },
  {
    title: 'Letter of Recommendation — higher studies',
    issuer: 'Supraja Technologies',
    detail: 'Issued alongside the placement recommendation.',
  },
  {
    title: 'Reference and completion letter',
    issuer: 'Cothon Solutions (AICTE-approved)',
    detail: 'Confirms completion of the AI/ML internship and full settlement.',
  },
] as const

export interface Achievement {
  title: string
  detail: string
  energy: 'cyber' | 'ai' | 'safe' | 'warn' | 'prompt'
}

/** MISSION LOG — documented outcomes only. */
export const achievements: Achievement[] = [
  {
    title: 'Published conference paper',
    detail:
      'OmniAI Cloud selected and published at the International Conference on Cyber and AI Security — MITS Madanapalle × IIIC × IEEE.',
    energy: 'ai',
  },
  {
    title: 'Letters of Recommendation — placement and higher studies',
    detail: 'Two letters issued by Supraja Technologies following the VAPT internship.',
    energy: 'cyber',
  },
  {
    title: 'Selected into the advanced internship',
    detail:
      'Top performer from a ~120-participant ethical hacking workshop, selected into the Supraja company internship programme.',
    energy: 'cyber',
  },
  {
    title: 'TryHackMe — AI Security L1',
    detail: 'Selected in the AI Security L1 race; free exam voucher and three months of premium access awarded.',
    energy: 'ai',
  },
  {
    title: 'Reference and completion letter',
    detail: 'Issued by Cothon Solutions (AICTE-approved) on completion of the AI/ML internship.',
    energy: 'ai',
  },
  {
    title: 'Trained 50+ students',
    detail: 'Secure and insecure web development, delivered during the paid Skills Uprise Spectranox role.',
    energy: 'safe',
  },
  {
    title: 'Built 12+ security labs',
    detail: 'Purpose-built bug-hunting labs for real-time practical learning.',
    energy: 'safe',
  },
  {
    title: 'Two Oracle certifications',
    detail: 'AI Foundations Associate and AI Vector Search Professional, both valid to October 2027.',
    energy: 'ai',
  },
  {
    title: 'Class-wide DAA notes',
    detail:
      'Prepared my own Design & Analysis of Algorithms notes and documents; the whole class ended up using them.',
    energy: 'warn',
  },
]

/**
 * KNOWLEDGE CORE — the CyberGuide Telugu 'SOC with AI L2/L3' training curriculum.
 * This is the training programme only. The Amroha Police work is a separate
 * government internship and lives in experience.ts; never merge the two.
 */
export const knowledgeCore = [
  {
    branch: 'Foundations',
    items: ['Networking', 'VMware & Kali', 'Ubuntu Linux', 'Linux Fundamentals', 'Linux Commands', 'Intro to SOC'],
  },
  {
    branch: 'Network Analysis',
    items: ['Network Security', 'tcpdump', 'Wireshark', 'Network Traffic Analysis', 'Snort'],
  },
  {
    branch: 'Phishing',
    items: ['Phishing Analysis', 'AI for Phishing Analysis'],
  },
  {
    branch: 'Endpoint Security',
    items: [
      'Windows Processes',
      'Windows Registry',
      'Autoruns',
      'Scheduled Tasks',
      'Event Viewer',
      'Sysmon Setup',
      'Sysmon Events',
      'Process Analysis',
      'LimaCharlie',
    ],
  },
  {
    branch: 'SIEM & Logs',
    items: [
      'Intro to SIEM',
      'Log Management',
      'Log Analysis',
      'Common Attacks',
      'Splunk Installation',
      'Splunk Walkthrough',
      'Splunk BOTS v1',
    ],
  },
  {
    branch: 'Threat Intelligence',
    items: ['TI Basics', 'Cyber Kill Chain', 'Threat Hunting', 'YARA', 'YARA Rules', 'LOKI', 'MISP'],
  },
  {
    branch: 'Digital Forensics',
    items: [
      'Investigation Process',
      'Order of Volatility',
      'Chain of Custody',
      'FTK Imager',
      'Forensic Image Acquisition',
      'Memory Acquisition',
      'Windows Artifacts',
      'File Artifacts',
      'Program Execution Artifacts',
      'LNK Files',
      'Prefetch Files',
    ],
  },
  {
    branch: 'Microsoft Sentinel',
    items: [
      'Deploying Sentinel',
      'Data Connectors',
      'TI Data Ingestion',
      'Windows Log Ingestion',
      'Analytics Rules',
      'Scheduled Rules',
      'NRT Rules',
      'ML Analytics',
      'Incident Dashboard',
      'KQL 101',
      'Threat Hunting in Sentinel',
      'CTI Dashboard',
      'UEBA',
      'Automation Rules',
      'Automated Email',
      'Playbooks',
      'Workbooks',
      'Watchlists',
    ],
  },
  {
    branch: 'Scripting & Scanning',
    items: ['PowerShell 101', 'Get-Alias', 'Objects & Pipelines', 'Selecting, Sorting, Formatting', 'Qualys'],
  },
] as const
