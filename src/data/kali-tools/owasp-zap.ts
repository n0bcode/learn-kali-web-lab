import type { KaliTool } from "../vulnerabilities";

export const owaspZapTool: KaliTool = {
  id: "owasp-zap",
  name: "OWASP ZAP",
  category: "Web Application Analysis",
  description:
    "Zed Attack Proxy - Tool miễn phí, open-source để tìm lỗ hổng trong web applications. Tương tự Burp Suite nhưng free.",
  usage: "zaproxy (GUI) hoặc zap-cli (CLI)",
  flags: [
    { flag: "Automated Scan", desc: "Quick automated scan" },
    { flag: "Manual Explore", desc: "Proxy-based manual testing" },
    { flag: "Active Scan", desc: "Actively attack target" },
    { flag: "Fuzzer", desc: "Fuzz parameters" },
    { flag: "Ajax Spider", desc: "Crawl Ajax applications" },
  ],
  example: `# CLI quick scan
zap-cli quick-scan http://target.com

# Full scan
zap-cli active-scan http://target.com

# API scan
zap-cli -p 8090 open-url http://target.com`,
};
