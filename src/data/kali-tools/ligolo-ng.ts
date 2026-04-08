import { Tool } from "../../components/ToolCard";

export const ligoloNgTool: Tool = {
  "id": "ligolo-ng",
  "name": "ligolo-ng",
  "category": "Reverse Engineering & Exploitation",
  "difficulty": "Advanced",
  "tags": [
    "re",
    "exploit",
    "post-exploitation"
  ],
  "description": "Advanced, yet simple, tunneling/pivoting tool that uses a TUN interface Ligolo-ng is a simple, lightweight and fast tool that allows pentesters to\nestablish tunnels from a reverse TCP/TLS connection using a tun interface\n(without the need of SOCKS).",
  "kali_url": "https://www.kali.org/tools/ligolo-ng/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### ligolo-ng\n\n**Advanced, yet simple, tunneling/pivoting tool that uses a TUN interface**  \nLigolo-ng is a simple, lightweight and fast tool that allows pentesters to\nestablish tunnels from a reverse TCP/TLS connection using a tun interface\n(without the need of SOCKS).\n\n**Installed size:** `25.74 MB`  \n**How to install:** `sudo apt install ligolo-ng`\n\nDependencies:\n\n* libc6\n\n##### ligolo-agent\n\n```\nroot@kali:~# ligolo-agent -h\n  -accept-fingerprint string\n    \taccept certificates matching the following SHA256 fingerprint (hex format)\n  -bind string\n    \tbind to ip:port\n  -connect string\n    \tconnect to proxy (domain:port)\n  -ignore-cert\n    \tignore TLS certificate validation (dangerous), only for debug purposes\n  -proxy string\n    \tproxy URL address (http://admin:[email protected]:8080) or socks://admin:[email protected]:8080\n  -reconnect\n    \tauto-reconnect after established connection is lost (default true)\n  -reconnect-delay int\n    \treconnection delay in seconds (default: 20) (default 20)\n  -reconnect-timeout int\n    \ttotal reconnection timeout in seconds (default: 300 = 5 minutes) (default 300)\n  -retry\n    \tauto-retry on initial connection error\n  -retry-delay int\n    \tretry delay in seconds for initial connection (default: 5) (default 5)\n  -ua string\n    \tHTTP User-Agent (default \"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/103.0.0.0 Safari/537.36\")\n  -v\tenable verbose mode\n  -version\n    \tshow the current version\n```\n\n---\n\n##### ligolo-proxy\n\n```\nroot@kali:~# ligolo-proxy -h\n  -allow-domains string\n    \tautocert authorised domains, if empty, allow all domains, multiple domains should be comma-separated.\n  -api-laddr string\n    \tAPI server listening address (default: 127.0.0.1:8080)\n  -autocert\n    \tautomatically request letsencrypt certificates, requires port 80 to be accessible\n  -certfile string\n    \tTLS server certificate (default \"certs/cert.pem\")\n  -config string\n    \tthe config file to use\n  -cpuprofile file\n    \twrite cpu profile to file\n  -daemon\n    \trun as daemon mode (no CLI)\n  -keyfile string\n    \tTLS server key (default \"certs/key.pem\")\n  -laddr string\n    \tlistening address (prefix with http(s):// for websocket) (default \"0.0.0.0:11601\")\n  -memprofile file\n    \twrite memory profile to file\n  -nobanner\n    \tdon't show banner on startup\n  -selfcert\n    \tdynamically generate self-signed certificates\n  -selfcert-domain string\n    \tThe selfcert TLS domain to use (default \"ligolo\")\n  -v\tenable verbose mode\n  -version\n    \tshow the current version\n```\n\n---"
};
