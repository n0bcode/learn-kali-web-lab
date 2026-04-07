import type { KaliTool } from "../vulnerabilities";

export const wPScanTool: KaliTool = {
  name: "WPScan",
  category: "Vulnerability Analysis",
  description:
    "WordPress vulnerability scanner. Kiểm tra WordPress core, plugins, themes cho các lỗ hổng đã biết.",
  usage: "wpscan --url [target] [options]",
  flags: [
    { flag: "--url", desc: "Target WordPress URL" },
    { flag: "-e", desc: "Enumerate (vp,vt,u,ap,at)" },
    { flag: "--api-token", desc: "WPVulnDB API token" },
    { flag: "--passwords", desc: "Password list for brute-force" },
    { flag: "--usernames", desc: "Username list" },
    {
      flag: "--plugins-detection",
      desc: "Detection mode (mixed, passive, aggressive)",
    },
  ],
  example: `# Full enumeration
wpscan --url http://target.com -e vp,vt,u

# Brute-force login
wpscan --url http://target.com --passwords rockyou.txt --usernames admin`,
};
