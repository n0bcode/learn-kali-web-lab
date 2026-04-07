import type { KaliTool } from "../vulnerabilities";

export const burpSuiteTool: KaliTool = {
  name: "Burp Suite",
  category: "Web Application Analysis",
  description:
    "Nền tảng tích hợp để kiểm thử bảo mật ứng dụng web. Bao gồm proxy, scanner, intruder, repeater, và nhiều công cụ khác.",
  usage: "GUI Application - Proxy trên 127.0.0.1:8080",
  flags: [
    { flag: "Proxy", desc: "Intercept và modify HTTP/HTTPS traffic" },
    { flag: "Scanner", desc: "Tự động scan lỗ hổng (Pro)" },
    { flag: "Intruder", desc: "Automated customized attacks" },
    { flag: "Repeater", desc: "Manually modify và re-send requests" },
    { flag: "Decoder", desc: "Encode/decode data" },
    { flag: "Comparer", desc: "So sánh data" },
    { flag: "Sequencer", desc: "Phân tích session tokens" },
  ],
  example: `# Cấu hình Proxy:
1. Mở Burp Suite → Proxy → Options
2. Listener: 127.0.0.1:8080
3. Cấu hình browser proxy → 127.0.0.1:8080
4. Import Burp CA certificate

# Intercept request:
Proxy → Intercept → Intercept is on
→ Modify request → Forward

# Send to Repeater:
Right-click request → Send to Repeater
→ Modify parameters → Send`,
};
