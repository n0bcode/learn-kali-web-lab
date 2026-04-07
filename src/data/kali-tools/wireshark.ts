import type { KaliTool } from "../vulnerabilities";

export const wiresharkTool: KaliTool = {
  name: "Wireshark",
  category: "Sniffing & Spoofing",
  description:
    "Network protocol analyzer số 1. Capture và phân tích network traffic real-time.",
  usage: "wireshark (GUI) hoặc tshark (CLI)",
  flags: [
    { flag: "-i", desc: "Interface to capture" },
    { flag: "-f", desc: "Capture filter (BPF syntax)" },
    { flag: "-Y", desc: "Display filter" },
    { flag: "-w", desc: "Write to file" },
    { flag: "-r", desc: "Read from file" },
  ],
  example: `# Capture HTTP traffic
tshark -i eth0 -f "port 80" -w capture.pcap

# Display filter examples
http.request.method == "POST"
tcp.port == 443
ip.addr == 192.168.1.1
http contains "password"

# Extract credentials
tshark -r capture.pcap -Y "http.request.method==POST" -T fields -e http.file_data`,
};
