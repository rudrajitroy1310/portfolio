import {
  BsCheckCircleFill, BsCrosshair, BsShieldCheck, BsFileEarmarkText, BsGearFill,
  BsShieldLockFill, BsSearch, BsPlayBtnFill, BsBugFill, BsTerminalFill,
  BsCheckSquareFill, BsPalette2, BsBroadcast, BsGraphUpArrow,
  BsExclamationTriangleFill, BsDiagram3Fill, BsDownload, BsWindowDesktop,
  BsMicFill, BsChatDotsFill, BsCloudSunFill, BsEnvelopeFill,
  BsMortarboardFill, BsLink45Deg, BsPeopleFill, BsPatchQuestionFill, BsQrCode,
} from 'react-icons/bs';
import {
  FaLaptopCode, FaShieldAlt, FaFingerprint, FaCode,
} from 'react-icons/fa';
import vigilonPoster from '../../assets/images/projects/vigilon/vigilon-poster.webp';
import vigilonSs1 from '../../assets/images/projects/vigilon/vigilon-ss-1.webp';
import vigilonSs2 from '../../assets/images/projects/vigilon/vigilon-ss-2.webp';
import vigilonSs3 from '../../assets/images/projects/vigilon/vigilon-ss-3.webp';
import netpulsePoster from '../../assets/images/projects/netpulse/netpulse-poster.webp';
import netpulseSs1 from '../../assets/images/projects/netpulse/netpulse-ss-1.webp';
import netpulseSs2 from '../../assets/images/projects/netpulse/netpulse-ss-2.webp';
import netpulseSs3 from '../../assets/images/projects/netpulse/netpulse-ss-3.webp';
import netpulseSs4 from '../../assets/images/projects/netpulse/netpulse-ss-4.webp';
import securelensPoster from '../../assets/images/projects/securelens/securelens-poster.webp';
import securelensSs1 from '../../assets/images/projects/securelens/securelens-ss-1.webp';
import securelensSs2 from '../../assets/images/projects/securelens/securelens-ss-2.webp';
import securelensSs3 from '../../assets/images/projects/securelens/securelens-ss-3.webp';
import securelensSs4 from '../../assets/images/projects/securelens/securelens-ss-4.webp';
import securelensSs5 from '../../assets/images/projects/securelens/securelens-ss-5.webp';
import secureassistantPoster from '../../assets/images/projects/secureassistant/secureassistant-poster.webp';
import secureassistantSs1 from '../../assets/images/projects/secureassistant/secureassistant-ss-1.webp';
import secureassistantSs2 from '../../assets/images/projects/secureassistant/secureassistant-ss-2.webp';
import secureassistantSs3 from '../../assets/images/projects/secureassistant/secureassistant-ss-3.webp';
import secureassistantSs4 from '../../assets/images/projects/secureassistant/secureassistant-ss-4.webp';
import phishguardPoster from '../../assets/images/projects/phishguard/phishguard-poster.webp';
import phishguardSs1 from '../../assets/images/projects/phishguard/phishguard-ss-1.webp';
import phishguardSs2 from '../../assets/images/projects/phishguard/phishguard-ss-2.webp';
import phishguardSs3 from '../../assets/images/projects/phishguard/phishguard-ss-3.webp';
import phishguardSs4 from '../../assets/images/projects/phishguard/phishguard-ss-4.webp';
import phishguardSs5 from '../../assets/images/projects/phishguard/phishguard-ss-5.webp';
import phishguardSs6 from '../../assets/images/projects/phishguard/phishguard-ss-6.webp';
import phishguardSs7 from '../../assets/images/projects/phishguard/phishguard-ss-7.webp';
import phishguardSs8 from '../../assets/images/projects/phishguard/phishguard-ss-8.webp';
import phishguardSs9 from '../../assets/images/projects/phishguard/phishguard-ss-9.webp';
import rykonikPoster from '../../assets/images/projects/rykonik/rykonik-poster.webp';
import rykonikSs1 from '../../assets/images/projects/rykonik/rykonik-ss-1.webp';
import rykonikSs2 from '../../assets/images/projects/rykonik/rykonik-ss-2.webp';
import rykonikSs3 from '../../assets/images/projects/rykonik/rykonik-ss-3.webp';
import rykonikSs4 from '../../assets/images/projects/rykonik/rykonik-ss-4.webp';
import rykonikSs5 from '../../assets/images/projects/rykonik/rykonik-ss-5.webp';
import rykonikSs6 from '../../assets/images/projects/rykonik/rykonik-ss-6.webp';
import vedadrishtiPoster from '../../assets/images/projects/vedadrishti/vedadrishti-poster.webp';
import vedadrishtiBanner from '../../assets/images/projects/vedadrishti/vedadrishti-banner.webp';
import vedadrishtiSs1 from '../../assets/images/projects/vedadrishti/vedadrishti-ss-1.webp';
import vedadrishtiSs2 from '../../assets/images/projects/vedadrishti/vedadrishti-ss-2.webp';
import vedadrishtiSs3 from '../../assets/images/projects/vedadrishti/vedadrishti-ss-3.webp';
import vedadrishtiSs4 from '../../assets/images/projects/vedadrishti/vedadrishti-ss-4.webp';
import vedadrishtiSs5 from '../../assets/images/projects/vedadrishti/vedadrishti-ss-5.webp';
import vedadrishtiSs6 from '../../assets/images/projects/vedadrishti/vedadrishti-ss-6.webp';
import vedadrishtiSs7 from '../../assets/images/projects/vedadrishti/vedadrishti-ss-7.webp';
import vedadrishtiSs8 from '../../assets/images/projects/vedadrishti/vedadrishti-ss-8.webp';

// =====================================================================
//  PROJECTS — SINGLE SOURCE OF TRUTH
//  Yahi ek file desktop cards, mobile cards, "View All" popups aur dono
//  detail popups ka data deti hai. Real projects yahin `projects` list
//  mein bharo — baaki kisi file mein data badalne ki zaroorat nahi.
//
//  ORDER: sabse NAYA project sabse upar. Mobile ke 3 preview cards aur
//  desktop ke 6 preview cards list ke top se lete hain, aur "View All"
//  popups mein bhi yahi order dikhta hai.
//
//  Har project ke fields:
//    title            — project ka naam
//    subtitle         — chhoti CAPS line, jaise 'DETECT · ANALYZE · SECURE' (mobile detail)
//    category         — 'cyber' | 'fullstack' | 'forensics' | 'other'
//    description      — 1-2 line summary (cards pe dikhti hai)
//    tagline          — ek line ka slogan (desktop detail)
//    longDescription  — 2-3 line detail (desktop detail)
//    tags             — tech stack ki list
//    version, status  — jaise 'v1.0.0', 'Completed' ya 'In Progress'
//    date, type       — jaise 'Dec 2024', 'Personal Project' (mobile detail)
//    features         — [{ title, desc }] — desktop sirf title dikhata hai,
//                       mobile title + desc dono
//    links            — { live, code, docs } — jo link nahi hai use hata do,
//                       uska button apne aap chhup jayega
//    whatILearned     — "What I Learned" ka note
//
//  Optional: Icon, accent (card ka gradient), screenshotCount,
//            stats (sirf mobile ke mock screenshot frame ke liye), features[].Icon
//  — na do toh category ke hisaab se default lag jaata hai.
//
//  ABHI KA DATA DUMMY HAI — sirf layout dikhane ke liye placeholder.
// =====================================================================

const placeholderFeatures = [
  { title: 'Placeholder Feature One', desc: 'Short line about this feature' },
  { title: 'Placeholder Feature Two', desc: 'Short line about this feature' },
  { title: 'Placeholder Feature Three', desc: 'Short line about this feature' },
  { title: 'Placeholder Feature Four', desc: 'Short line about this feature' },
];

const placeholderLinks = { live: '#', code: '#', docs: '#' };

const placeholderLong =
  'Placeholder long description — replace with 2-3 sentences explaining what this project does, who it is for, and what problem it solves.';

const placeholderLearned =
  'Placeholder note on what you learned building this project — new tools, concepts or challenges you overcame.';

export const projects = [
  {
    title: 'RYKONIK',
    subtitle: 'FEEL · LISTEN · BELONG',
    category: 'fullstack',
    accent: ['#0d0524', '#a855f7'],
    description: 'Full stack music platform with streaming, playlists, lyrics and creator uploads.',
    tagline: 'A Music Platform for Real People',
    longDescription:
      'RYKONIK is a music platform with a React web app and a Django REST API. It covers listening, discovery, playlists and lyrics, plus a Creator Studio where creators upload their own songs.',
    tags: ['React', 'Vite', 'Zustand', 'Python', 'Django', 'DRF', 'PostgreSQL', 'Redis', 'Celery'],
    status: 'In Progress',
    type: 'Personal Project',
    images: { poster: rykonikPoster, screenshots: [rykonikSs6, rykonikSs1, rykonikSs2, rykonikSs3, rykonikSs4, rykonikSs5] },
    screenshotCount: 6,
    features: [
      { title: 'Music Player', desc: 'Queue, shuffle, repeat and full-screen player', Icon: BsPlayBtnFill },
      { title: 'Search & Discovery', desc: 'Find tracks, artists, albums and playlists', Icon: BsSearch },
      { title: 'Playlists & Library', desc: 'Liked songs, saved albums and listening history', Icon: BsFileEarmarkText },
      { title: 'Creator Studio', desc: 'Upload songs and manage albums', Icon: BsDiagram3Fill },
      { title: 'Account Security', desc: 'Sessions and two-factor authentication', Icon: BsShieldCheck },
      { title: 'Live Radio', desc: 'Live stations by country, mood and search', Icon: BsBroadcast },
    ],
    links: {},
    whatILearned:
      'Designing a large domain-based Django REST backend and connecting it to a React app with background processing.',
  },
  {
    title: 'VEDADRISHTI AI',
    subtitle: 'RESEARCH · ANALYZE · RECOMMEND',
    category: 'fullstack',
    accent: ['#1c0503', '#d9822b'],
    description: 'YouTube intelligence platform for research, SEO audits and evidence-based recommendations.',
    tagline: 'See the Signal Behind Your Performance',
    longDescription:
      'VEDADRISHTI AI brings YouTube research, channel monitoring, SEO analysis and evidence-based recommendations into one workspace. It stays read-only toward YouTube, so every change is made by a human.',
    tags: ['Python', 'Django', 'React', 'Vite', 'Celery', 'Redis', 'PostgreSQL', 'Docker', 'Gemini', 'Groq'],
    status: 'Completed',
    type: 'Personal Project',
    images: {
      poster: vedadrishtiPoster,
      screenshots: [vedadrishtiBanner, vedadrishtiSs1, vedadrishtiSs2, vedadrishtiSs3, vedadrishtiSs4, vedadrishtiSs5, vedadrishtiSs6, vedadrishtiSs7, vedadrishtiSs8],
    },
    screenshotCount: 9,
    features: [
      { title: 'YouTube Channel Connect', desc: 'Read-only connection and data collection', Icon: BsPlayBtnFill },
      { title: 'SEO & Metadata Audit', desc: 'Deterministic checks on titles, descriptions and tags', Icon: BsSearch },
      { title: 'Evidence-Based Diagnosis', desc: 'AI agent runs grounded in the supplied metadata', Icon: BsDiagram3Fill },
      { title: 'Research & Competitors', desc: 'Keyword, public and competitor research jobs', Icon: BsPeopleFill },
      { title: 'Monitoring & Alerts', desc: 'Public-count snapshots and change monitoring', Icon: BsBroadcast },
      { title: 'Recommendations & Reports', desc: 'Human-reviewed suggestions and saved reports', Icon: BsFileEarmarkText },
    ],
    links: {},
    whatILearned:
      'Django APIs, background jobs with Celery and Redis, YouTube API integration and evidence-grounded AI agents.',
  },
  {
    title: 'PhishGuard',
    subtitle: 'LEARN · SPOT · TEST · CERTIFY',
    category: 'cyber',
    accent: ['#1a0505', '#ff2740'],
    description: 'Gamified web app for phishing awareness and threat detection.',
    tagline: 'Interactive Phishing Awareness & Detection',
    longDescription:
      'PhishGuard combines interactive phishing training with real URL and email-header analysis, scenario-based challenges, quizzes, and a verifiable completion certificate to make security awareness practical and engaging.',
    tags: ['Python', 'Flask', 'SQLite', 'Pillow', 'HTML5', 'CSS3', 'JavaScript', 'Jinja2', 'JSON'],
    status: 'Completed',
    type: 'CodeAlpha Internship Project',
    images: {
      poster: phishguardPoster,
      screenshots: [phishguardSs1, phishguardSs2, phishguardSs3, phishguardSs4, phishguardSs5, phishguardSs6, phishguardSs7, phishguardSs8, phishguardSs9],
    },
    screenshotCount: 9,
    features: [
      { title: 'Phishing Awareness Training', desc: 'Structured modules covering every phishing tactic', Icon: BsMortarboardFill },
      { title: 'Live URL Analyzer', desc: 'Paste any link and see the suspicious signals flagged', Icon: BsLink45Deg },
      { title: 'Email Header Analyzer', desc: 'Inspect real headers for spoofing and red flags', Icon: BsEnvelopeFill },
      { title: 'Social Engineering Scenarios', desc: 'Urgency, fear, authority and reward tactics explained', Icon: BsPeopleFill },
      { title: 'Interactive Security Quiz', desc: '10-question knowledge check with live scoring', Icon: BsPatchQuestionFill },
      { title: 'QR Certificate Verification', desc: 'Verifiable completion certificate with a scannable ID', Icon: BsQrCode },
    ],
    links: {
      code: 'https://github.com/rudrajitroy1310/CodeAlpha_PhishGuard',
      docs: 'https://github.com/rudrajitroy1310/CodeAlpha_PhishGuard#readme',
    },
    whatILearned:
      'Phishing detection, email analysis, Flask APIs, web security awareness and certificate generation.',
  },
  {
    title: 'SecureAssistant',
    subtitle: 'AUTHENTICATE · LISTEN · ASSIST · SECURE',
    category: 'other',
    accent: ['#150404', '#ff3b3b'],
    description: 'Desktop AI voice assistant with face authentication and system controls.',
    tagline: 'Intelligent Voice Assistant with Secure Access',
    longDescription:
      'SecureAssistant is a Python-based desktop voice assistant with face-authentication login, voice and text commands, system controls, reminders, email, and AI-powered conversations through Gemini and Groq.',
    tags: ['Python', 'Eel', 'HTML5', 'CSS3', 'JavaScript', 'OpenCV', 'Gemini', 'Groq'],
    status: 'Completed',
    type: 'Personal Project',
    images: {
      poster: secureassistantPoster,
      screenshots: [secureassistantSs1, secureassistantSs2, secureassistantSs3, secureassistantSs4],
    },
    screenshotCount: 4,
    features: [
      { title: 'Face Authentication', desc: 'OpenCV-based face login before access is granted', Icon: BsShieldLockFill },
      { title: 'Voice Commands', desc: 'Hands-free control through natural speech', Icon: BsMicFill },
      { title: 'AI Chat', desc: 'Conversational answers powered by Gemini and Groq', Icon: BsChatDotsFill },
      { title: 'System Control', desc: 'Open apps, manage files and control the desktop by voice', Icon: BsGearFill },
      { title: 'Weather & News', desc: 'Quick spoken updates on demand', Icon: BsCloudSunFill },
      { title: 'Email & Reminders', desc: 'Send mail and set reminders without touching the keyboard', Icon: BsEnvelopeFill },
    ],
    links: {
      code: 'https://github.com/rudrajitroy1310/SecureAssistant',
      docs: 'https://github.com/rudrajitroy1310/SecureAssistant#readme',
    },
    whatILearned:
      'Voice assistant development, face authentication, desktop-web integration and AI API integration.',
  },
  {
    title: 'SecureLens',
    subtitle: 'SCAN · ANALYZE · FIX · SECURE',
    category: 'cyber',
    accent: ['#031707', '#22e07a'],
    description: 'Web-based tool for automated vulnerability analysis of source code.',
    tagline: 'Automated Secure Code Review',
    longDescription:
      'SecureLens scans uploaded codebases for security vulnerabilities using pattern and AST-based rules, maps findings to CWE and OWASP, and generates detailed PDF security reports.',
    tags: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3', 'JavaScript', 'Jinja2', 'ReportLab', 'GitHub Actions'],
    version: 'v1 — Static Code Review',
    status: 'Completed',
    type: 'CodeAlpha Internship Project',
    images: {
      poster: securelensPoster,
      screenshots: [securelensSs1, securelensSs2, securelensSs3, securelensSs4, securelensSs5],
    },
    screenshotCount: 5,
    features: [
      { title: 'Automated Code Scanning', desc: 'Scans an uploaded codebase in one pass', Icon: BsCrosshair },
      { title: '27 Security Rules', desc: 'Pattern and AST-based checks across languages', Icon: BsShieldCheck },
      { title: 'CWE & OWASP Mapping', desc: 'Every finding mapped to a recognized standard', Icon: BsDiagram3Fill },
      { title: 'Severity Scoring', desc: 'Critical, High, Medium and Low at a glance', Icon: BsGraphUpArrow },
      { title: 'Line-Level Findings', desc: 'Points to the exact file and flagged line', Icon: BsSearch },
      { title: 'PDF Security Reports', desc: 'Clean, shareable report generated for every scan', Icon: BsFileEarmarkText },
    ],
    links: {
      code: 'https://github.com/rudrajitroy1310/CodeAlpha_SecureLens',
      docs: 'https://github.com/rudrajitroy1310/CodeAlpha_SecureLens#readme',
    },
    whatILearned:
      'Secure code analysis, vulnerability detection, OWASP/CWE mapping and security report generation.',
  },
  {
    title: 'NetPulse',
    subtitle: 'CAPTURE · ANALYZE · DETECT · RESPOND',
    category: 'cyber',
    accent: ['#04101c', '#00c2ff'],
    description: 'Python-based network monitoring and threat detection tool.',
    tagline: 'Real-Time Network Traffic Monitoring',
    longDescription:
      'NetPulse captures and analyzes live network traffic using Python and Scapy, detects suspicious scan patterns, and provides real-time monitoring through terminal, desktop, and web interfaces.',
    tags: ['Python', 'Scapy', 'Flask', 'Tkinter', 'Rich', 'HTML5', 'CSS3', 'JavaScript'],
    status: 'Completed',
    type: 'CodeAlpha Internship Project',
    images: {
      poster: netpulsePoster,
      screenshots: [netpulseSs1, netpulseSs2, netpulseSs3, netpulseSs4],
    },
    screenshotCount: 4,
    features: [
      { title: 'Live Packet Capture', desc: 'Real-time traffic sniffing with Scapy', Icon: BsBroadcast },
      { title: 'Traffic Analysis', desc: 'Protocol mix, busiest hosts and heaviest senders at a glance', Icon: BsGraphUpArrow },
      { title: 'Threat Detection', desc: 'Flags suspicious scan patterns and raises alerts', Icon: BsExclamationTriangleFill },
      { title: 'Protocol Monitoring', desc: 'Live breakdown of TCP, UDP, DNS, HTTPS and more', Icon: BsDiagram3Fill },
      { title: 'PCAP & CSV Export', desc: 'Save captured sessions for later analysis', Icon: BsDownload },
      { title: 'Live Web Dashboard', desc: 'Terminal, desktop GUI and browser dashboards, all in real time', Icon: BsWindowDesktop },
    ],
    links: {
      code: 'https://github.com/rudrajitroy1310/CodeAlpha_Netpulse',
      docs: 'https://github.com/rudrajitroy1310/CodeAlpha_Netpulse#readme',
    },
    whatILearned:
      'Network sniffing, packet analysis, traffic monitoring and threat detection.',
  },
  {
    title: 'VIGILON',
    subtitle: 'DETECT · ANALYZE · RESPOND',
    category: 'cyber',
    accent: ['#1c0a2e', '#b026ff'],
    description: 'Real-time Network Intrusion Detection and SOC Dashboard.',
    tagline: 'Detect · Analyze · Respond · Protect',
    longDescription:
      'VIGILON combines Suricata-based detection with ML anomaly analysis to monitor network threats in real time, store alerts, visualize attacks through a SOC dashboard, and send automated Telegram/Discord notifications.',
    tags: ['Python', 'Suricata', 'Flask', 'SQLite', 'Chart.js', 'REST API', 'IsolationForest', 'Docker'],
    status: 'Completed',
    type: 'CodeAlpha Internship Project',
    images: {
      poster: vigilonPoster,
      screenshots: [vigilonSs1, vigilonSs2, vigilonSs3],
    },
    screenshotCount: 3,
    features: [
      { title: 'Real-Time IDS', desc: 'Live network traffic monitoring with instant threat detection', Icon: BsCrosshair },
      { title: 'Custom Suricata Rules', desc: 'Tailored detection rules for known and emerging attack patterns', Icon: BsShieldCheck },
      { title: 'ML Anomaly Detection', desc: 'IsolationForest model flags statistically unusual traffic flows', Icon: BsSearch },
      { title: 'Live SOC Dashboard', desc: 'Real-time alert feed, severity charts and attack timeline', Icon: BsFileEarmarkText },
      { title: 'Telegram & Discord Alerts', desc: 'Automated notifications the moment a threat is detected', Icon: BsGearFill },
      { title: 'REST API', desc: 'Programmatic access to alerts and system health', Icon: BsCheckCircleFill },
    ],
    links: {
      code: 'https://github.com/rudrajitroy1310/CodeAlpha_Vigilon',
      docs: 'https://github.com/rudrajitroy1310/CodeAlpha_Vigilon#readme',
    },
    whatILearned:
      'IDS development, Suricata rules, ML anomaly detection, REST APIs and SOC dashboard development.',
  },
  {
    title: 'NetRazor',
    subtitle: 'DETECT · ANALYZE · SECURE',
    category: 'cyber',
    Icon: BsShieldLockFill,
    accent: ['#2a0508', '#ff2740'],
    description: 'A network vulnerability scanner to detect open ports, services and common vulnerabilities.',
    tagline: 'Discover vulnerabilities before attackers do.',
    longDescription: placeholderLong,
    tags: ['Python', 'Nmap', 'Linux', 'Cybersecurity'],
    version: 'v1.0.0',
    status: 'Completed',
    date: 'Dec 2024',
    type: 'Personal Project',
    stats: [
      { label: 'Open Ports', value: '12' },
      { label: 'Vulnerabilities', value: '5', accent: true },
      { label: 'Services', value: '8' },
      { label: 'Risk Level', value: 'High', accent: true },
    ],
    features: [
      { title: 'Port Scanning', desc: 'Identify open ports and services', Icon: BsCrosshair },
      { title: 'Vulnerability Detection', desc: 'Detect known security issues', Icon: BsShieldCheck },
      { title: 'Detailed Reports', desc: 'Get comprehensive scan results', Icon: BsFileEarmarkText },
      { title: 'Customizable', desc: 'Flexible scan options and configurations', Icon: BsGearFill },
    ],
    links: placeholderLinks,
    whatILearned:
      'Improved my understanding of network protocols, port scanning, vulnerability assessment and security best practices.',
  },
  {
    title: 'Portfolio Website',
    subtitle: 'BUILD · ANIMATE · SHIP',
    category: 'fullstack',
    Icon: FaLaptopCode,
    accent: ['#0a1830', '#2f5dff'],
    description: 'My personal portfolio website built with modern web technologies and smooth animations.',
    tagline: 'A placeholder tagline for this project goes here.',
    longDescription: placeholderLong,
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    version: 'v1.0.0',
    status: 'Completed',
    date: 'Month 2024',
    type: 'Personal Project',
    features: placeholderFeatures,
    links: placeholderLinks,
    whatILearned: placeholderLearned,
  },
  {
    title: 'CipherTrace',
    subtitle: 'RECOVER · TRACE · REPORT',
    category: 'forensics',
    Icon: BsSearch,
    accent: ['#1c0a2e', '#9b3dff'],
    description: 'A digital forensics tool to trace file metadata and recover deleted evidence from disk images.',
    tagline: 'A placeholder tagline for this project goes here.',
    longDescription: placeholderLong,
    tags: ['Python', 'Autopsy', 'Forensics'],
    version: 'v1.0.0',
    status: 'In Progress',
    date: 'Month 2024',
    type: 'Personal Project',
    features: placeholderFeatures,
    links: placeholderLinks,
    whatILearned: placeholderLearned,
  },
  {
    title: 'Netflix Clone',
    subtitle: 'STREAM · BROWSE · WATCH',
    category: 'fullstack',
    Icon: BsPlayBtnFill,
    accent: ['#1a0505', '#8a0000'],
    description: 'A front-end clone of Netflix with responsive design and modern UI/UX.',
    tagline: 'A placeholder tagline for this project goes here.',
    longDescription: placeholderLong,
    tags: ['React', 'Firebase', 'Tailwind CSS'],
    version: 'v1.0.0',
    status: 'Completed',
    date: 'Month 2024',
    type: 'Personal Project',
    features: placeholderFeatures,
    links: placeholderLinks,
    whatILearned: placeholderLearned,
  },
  {
    title: 'PhishNet',
    subtitle: 'SCAN · FLAG · PROTECT',
    category: 'cyber',
    Icon: BsBugFill,
    accent: ['#2a0508', '#ff2740'],
    description: 'A phishing detection tool that analyzes URLs and emails for malicious patterns.',
    tagline: 'A placeholder tagline for this project goes here.',
    longDescription: placeholderLong,
    tags: ['Python', 'ML', 'Cybersecurity'],
    version: 'v1.0.0',
    status: 'Completed',
    date: 'Month 2023',
    type: 'Personal Project',
    features: placeholderFeatures,
    links: placeholderLinks,
    whatILearned: placeholderLearned,
  },
  {
    title: 'LogSentinel',
    subtitle: 'PARSE · MONITOR · ALERT',
    category: 'forensics',
    Icon: BsTerminalFill,
    accent: ['#1c0a2e', '#9b3dff'],
    description: 'A log analysis tool for identifying suspicious activity across system logs.',
    tagline: 'A placeholder tagline for this project goes here.',
    longDescription: placeholderLong,
    tags: ['Python', 'SIEM', 'Forensics'],
    version: 'v1.0.0',
    status: 'Completed',
    date: 'Month 2023',
    type: 'Personal Project',
    features: placeholderFeatures,
    links: placeholderLinks,
    whatILearned: placeholderLearned,
  },
  {
    title: 'Todo App',
    subtitle: 'ADD · FILTER · DONE',
    category: 'other',
    Icon: BsCheckSquareFill,
    accent: ['#04140e', '#0f8a52'],
    description: 'A simple and clean todo app with add, delete, and filter features.',
    tagline: 'A placeholder tagline for this project goes here.',
    longDescription: placeholderLong,
    tags: ['React', 'LocalStorage', 'CSS'],
    version: 'v1.0.0',
    status: 'Completed',
    date: 'Month 2023',
    type: 'Personal Project',
    features: placeholderFeatures,
    links: placeholderLinks,
    whatILearned: placeholderLearned,
  },
  {
    title: 'ZAROO FF',
    subtitle: 'DESIGN · BRAND · STYLE',
    category: 'other',
    Icon: BsPalette2,
    accent: ['#3a0a0d', '#ff2740'],
    description: 'A modern YouTube channel banner design with a dark theme and red accents.',
    tagline: 'A placeholder tagline for this project goes here.',
    longDescription: placeholderLong,
    tags: ['HTML', 'CSS', 'JavaScript'],
    version: 'v1.0.0',
    status: 'Completed',
    date: 'Month 2022',
    type: 'Personal Project',
    features: placeholderFeatures,
    links: placeholderLinks,
    whatILearned: placeholderLearned,
  },
];

// ---- Projects section ke stats (sirf desktop pe dikhte hain) — apne asli numbers daalna ----
export const projectStats = [
  { label: 'Projects Completed', value: '00+' },
  { label: 'Domains Explored', value: '00+' },
  { label: 'Total Hours', value: '0+' },
];

// =====================================================================
//  NEECHE KA HISSA EDIT MAT KARO — yeh upar ke `projects` ko desktop aur
//  mobile components ke format mein badalta hai.
// =====================================================================

const CATEGORY_LABELS = {
  cyber: 'Cybersecurity',
  fullstack: 'Full Stack',
  forensics: 'Digital Forensics',
  other: 'Other',
};

// Icon/accent na diya ho toh category ke hisaab se default
const CATEGORY_DEFAULTS = {
  cyber: { Icon: FaShieldAlt, accent: ['#2a0508', '#ff2740'] },
  fullstack: { Icon: FaLaptopCode, accent: ['#0a1830', '#2f5dff'] },
  forensics: { Icon: FaFingerprint, accent: ['#1c0a2e', '#9b3dff'] },
  other: { Icon: FaCode, accent: ['#04140e', '#0f8a52'] },
};

const normalized = projects.map((p) => {
  const d = CATEGORY_DEFAULTS[p.category] || CATEGORY_DEFAULTS.other;
  return {
    ...p,
    Icon: p.Icon || d.Icon,
    accent: p.accent || d.accent,
    tags: p.tags || [],
    links: p.links || {},
    features: (p.features || []).map((f) => ({ ...f, Icon: f.Icon || BsCheckCircleFill })),
  };
});

// Card ka external link: live > code > '#'
const cardLink = (p) => p.links.live || p.links.code || '#';

// Desktop (Projects.jsx) ka format
export const desktopProjects = normalized.map((p) => ({
  title: p.title,
  category: p.category,
  Icon: p.Icon,
  images: p.images,
  screenshotCount: p.screenshotCount,
  description: p.description,
  tags: p.tags,
  link: cardLink(p),
  version: p.version,
  status: p.status,
  tagline: p.tagline,
  longDescription: p.longDescription,
  features: p.features.map((f) => f.title),
  liveLink: p.links.live,
  codeLink: p.links.code,
  docsLink: p.links.docs,
  whatILearned: p.whatILearned,
}));

// Mobile (ProjectsMobile, ProjectsAllModal, ProjectDetailModal) ka format
export const mobileProjects = normalized.map((p) => ({
  title: p.title,
  subtitle: p.subtitle || '',
  category: CATEGORY_LABELS[p.category] || 'Other',
  Icon: p.Icon,
  accent: p.accent,
  images: p.images,
  description: p.description,
  tags: p.tags,
  link: cardLink(p),
  detail: {
    version: p.version,
    status: p.status,
    date: p.date,
    type: p.type,
    tagline: p.tagline,
    screenshotCount: p.screenshotCount,
    stats: p.stats,
    features: p.features,
    quote: p.whatILearned,
    links: p.links,
  },
}));