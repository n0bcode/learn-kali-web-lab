import { Tool } from "../../components/ToolCard";

export const macchangerTool: Tool = {
  "id": "macchanger",
  "name": "macchanger",
  "category": "Sniffing & Spoofing",
  "difficulty": "Intermediate",
  "tags": [
    "network",
    "sniffing",
    "pcap",
    "mitm"
  ],
  "description": "Utility for manipulating the MAC address of network interfaces GNU MAC Changer is an utility that makes the maniputation of MAC addresses of\nnetwork interfaces easier. MAC addresses are unique identifiers on networks,\nthey only need to be unique, they can be changed on most network hardware.\nMAC addresses have started to be abused by unscrupulous marketing firms,\ngovernment agencies, and others to provide an easy way to track a computer\nacross multiple networks. By changing the MAC address regularly, this kind\nof tracking can be thwarted, or at least made a lot more difficult.",
  "kali_url": "https://www.kali.org/tools/macchanger/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### macchanger\n\n**Utility for manipulating the MAC address of network interfaces**  \nGNU MAC Changer is an utility that makes the maniputation of MAC addresses of\nnetwork interfaces easier. MAC addresses are unique identifiers on networks,\nthey only need to be unique, they can be changed on most network hardware.\nMAC addresses have started to be abused by unscrupulous marketing firms,\ngovernment agencies, and others to provide an easy way to track a computer\nacross multiple networks. By changing the MAC address regularly, this kind\nof tracking can be thwarted, or at least made a lot more difficult.\n\nFeatures:\n\n* set specific MAC address of a network interface\n* set the MAC randomly\n* set a MAC of another vendor\n* set another MAC of the same vendor\n* set a MAC of the same kind (eg: wireless card)\n* display a vendor MAC list (today, 6200 items) to choose from\n\n**Installed size:** `641 KB`  \n**How to install:** `sudo apt install macchanger`\n\nDependencies:\n\n* debconf | debconf-2.0\n* libc6\n\n##### macchanger\n\nMAC Changer\n\n```\nroot@kali:~# macchanger -h\nGNU MAC Changer\nUsage: macchanger [options] device\n\n  -h,  --help                   Print this help\n  -V,  --version                Print version and exit\n  -s,  --show                   Print the MAC address and exit\n  -e,  --ending                 Don't change the vendor bytes\n  -a,  --another                Set random vendor MAC of the same kind\n  -A                            Set random vendor MAC of any kind\n  -p,  --permanent              Reset to original, permanent hardware MAC\n  -r,  --random                 Set fully random MAC\n  -l,  --list[=keyword]         Print known vendors\n  -b,  --bia                    Pretend to be a burned-in-address\n  -m,  --mac=XX:XX:XX:XX:XX:XX\n       --mac XX:XX:XX:XX:XX:XX  Set the MAC XX:XX:XX:XX:XX:XX\n\nReport bugs to https://github.com/alobbs/macchanger/issues\n```\n\n---"
};
