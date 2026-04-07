import type { KaliTool } from "../vulnerabilities";

export const aircrackNgTool: KaliTool = {
  name: "Aircrack-ng",
  category: "Wireless Attacks",
  description:
    "Suite công cụ kiểm tra bảo mật WiFi: monitor mode, packet capture, WEP/WPA cracking.",
  usage: "aircrack-ng [options] <capture file>",
  flags: [
    { flag: "airmon-ng", desc: "Bật/tắt monitor mode" },
    { flag: "airodump-ng", desc: "Capture packets" },
    { flag: "aireplay-ng", desc: "Inject packets/deauth" },
    { flag: "aircrack-ng", desc: "Crack WEP/WPA keys" },
  ],
  example: `# 1. Enable monitor mode
airmon-ng start wlan0

# 2. Scan networks
airodump-ng wlan0mon

# 3. Capture specific AP
airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF -w capture wlan0mon

# 4. Deauth attack (force handshake)
aireplay-ng -0 5 -a AA:BB:CC:DD:EE:FF wlan0mon

# 5. Crack WPA handshake
aircrack-ng -w /usr/share/wordlists/rockyou.txt capture-01.cap`,
};
