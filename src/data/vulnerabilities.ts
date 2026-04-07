export interface VulnExample {
  title: string;
  vulnerableCode: string;
  secureCode: string;
  explanation: string;
  exploitExample: string;
}

export interface KaliTool {
  name: string;
  category: string;
  description: string;
  usage: string;
  flags: { flag: string; desc: string }[];
  example: string;
}

export interface LabChallenge {
  id: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  category: string;
  description: string;
  objective: string;
  hints: string[];
  solution: string;
  tools: string[];
  steps: string[];
}

export interface VulnModule {
  id: string;
  title: string;
  icon: string;
  category: string;
  severity: "Critical" | "High" | "Medium" | "Low" | "Info";
  owaspRef: string;
  description: string;
  howItWorks: string;
  impact: string[];
  prevention: string[];
  examples: VulnExample[];
  relatedTools: string[];
  labs: LabChallenge[];
  references: { title: string; url: string }[];
}

import {
  nmapTool,
  gobusterTool,
  niktoTool,
  whatWebTool,
  theHarvesterTool,
  reconNgTool,
  amassTool,
  dirsearchTool,
  ffufTool,
  nucleiTool,
  sQLMapTool,
  wPScanTool,
  openVASTool,
  nessusTool,
  burpSuiteTool,
  owaspZapTool,
  metasploitFrameworkTool,
  beEFTool,
  armitageTool,
  hydraTool,
  johnTheRipperTool,
  hashcatTool,
  crunchTool,
  wiresharkTool,
  responderTool,
  linPEASTool,
  chiselTool,
  mimikatzTool,
  crackMapExecTool,
  aircrackNgTool,
  wifiteTool,
  ghidraTool,
  autopsyTool,
  binwalkTool,
} from "./kali-tools";

export const kaliTools: KaliTool[] = [
  // === INFORMATION GATHERING ===
  nmapTool,
  gobusterTool,
  niktoTool,
  whatWebTool,
  theHarvesterTool,
  reconNgTool,
  amassTool,
  dirsearchTool,
  ffufTool,
  // === VULNERABILITY ANALYSIS ===
  nucleiTool,
  sQLMapTool,
  wPScanTool,
  openVASTool,
  nessusTool,
  // === WEB APPLICATION ANALYSIS ===
  burpSuiteTool,
  owaspZapTool,
  // === EXPLOITATION ===
  metasploitFrameworkTool,
  beEFTool,
  armitageTool,
  // === PASSWORD ATTACKS ===
  hydraTool,
  johnTheRipperTool,
  hashcatTool,
  crunchTool,
  // === SNIFFING & SPOOFING ===
  wiresharkTool,
  responderTool,
  // === POST EXPLOITATION ===
  linPEASTool,
  chiselTool,
  mimikatzTool,
  crackMapExecTool,
  // === WIRELESS ATTACKS ===
  aircrackNgTool,
  wifiteTool,
  // === REVERSE ENGINEERING & FORENSICS ===
  ghidraTool,
  autopsyTool,
  binwalkTool,
];

export { vulnModules } from "./modules";

export const owaspTop10_2021 = [
  {
    rank: 1,
    id: "A01",
    title: "Broken Access Control",
    relatedModules: ["idor", "lfi"],
  },
  { rank: 2, id: "A02", title: "Cryptographic Failures", relatedModules: [] },
  {
    rank: 3,
    id: "A03",
    title: "Injection",
    relatedModules: ["sqli", "xss", "cmdi"],
  },
  {
    rank: 4,
    id: "A04",
    title: "Insecure Design",
    relatedModules: ["file-upload"],
  },
  {
    rank: 5,
    id: "A05",
    title: "Security Misconfiguration",
    relatedModules: ["xxe"],
  },
  {
    rank: 6,
    id: "A06",
    title: "Vulnerable & Outdated Components",
    relatedModules: [],
  },
  {
    rank: 7,
    id: "A07",
    title: "Identification & Authentication Failures",
    relatedModules: ["auth-bypass"],
  },
  {
    rank: 8,
    id: "A08",
    title: "Software & Data Integrity Failures",
    relatedModules: [],
  },
  {
    rank: 9,
    id: "A09",
    title: "Security Logging & Monitoring Failures",
    relatedModules: [],
  },
  { rank: 10, id: "A10", title: "SSRF", relatedModules: ["ssrf"] },
];

export const methodologies = [
  {
    name: "Pentesting Web Application Methodology",
    phases: [
      {
        phase: "1. Reconnaissance",
        description: "Thu thập thông tin về target",
        tools: ["Nmap", "Gobuster", "Nikto", "WhatWeb", "theHarvester"],
        tasks: [
          "Port scanning & service detection",
          "Directory/file enumeration",
          "Technology fingerprinting",
          "Subdomain enumeration",
          "Email harvesting",
        ],
      },
      {
        phase: "2. Scanning & Enumeration",
        description: "Tìm kiếm điểm yếu và lỗ hổng",
        tools: ["Nmap NSE", "Nikto", "WPScan", "OWASP ZAP"],
        tasks: [
          "Vulnerability scanning",
          "Web application scanning",
          "CMS-specific scanning",
          "API endpoint discovery",
        ],
      },
      {
        phase: "3. Exploitation",
        description: "Khai thác lỗ hổng tìm được",
        tools: ["SQLMap", "Metasploit", "Burp Suite", "BeEF"],
        tasks: [
          "SQL Injection exploitation",
          "XSS exploitation",
          "Authentication bypass",
          "File upload exploitation",
          "Command injection",
        ],
      },
      {
        phase: "4. Post-Exploitation",
        description: "Duy trì access và mở rộng tấn công",
        tools: ["LinPEAS", "Chisel", "Metasploit"],
        tasks: [
          "Privilege escalation",
          "Lateral movement",
          "Data exfiltration",
          "Persistence mechanisms",
          "Pivoting to internal network",
        ],
      },
      {
        phase: "5. Reporting",
        description: "Ghi chép và báo cáo kết quả",
        tools: ["CherryTree", "Markdown"],
        tasks: [
          "Document findings with evidence",
          "Risk assessment & scoring",
          "Remediation recommendations",
          "Executive summary",
        ],
      },
    ],
  },
];
