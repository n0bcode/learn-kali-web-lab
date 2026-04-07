import type { KaliTool } from "../vulnerabilities";

export const wifiteTool: KaliTool = {
  name: "Wifite",
  category: "Wireless Attacks",
  description:
    "Công cụ tự động hóa việc tấn công mạng không dây (WiFi). Tự động chạy tất cả các cuộc tấn công (WEP, WPA, WPS) có thể.",
  usage: "wifite [options]",
  flags: [
    { flag: "--kill", desc: "Tự động kill các process gây rối" },
    { flag: "-i", desc: "Chỉ định interface" },
    { flag: "--wpa", desc: "Chỉ tấn công WPA networks" },
    { flag: "--wps", desc: "Chỉ tấn công WPS (Pixie Dust)" },
  ],
  example: `# Chạy Wifite cơ bản (tự động mọi thứ)
wifite --kill

# Chỉ nhắm vào mạng WPA
wifite --wpa --kill`,
};
