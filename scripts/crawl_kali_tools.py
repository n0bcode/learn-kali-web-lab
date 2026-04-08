import requests
from bs4 import BeautifulSoup
import json
import os
from markdownify import markdownify as md
import time
import re


# Expanded categorizations based on the new plan
TOOL_CATEGORIES = {
    "Information Gathering": [
        "nmap",
        "masscan",
        "rustscan",
        "subfinder",
        "dnsrecon",
        "dnsenum",
        "netdiscover",
        "sublist3r",
        "dmitry",
        "spiderfoot",
        "autorecon",
        "assetfinder",
        "maltego",
        "bloodhound",
        "cewl",
        "arp-scan",
        "recon-ng",
        "theharvester",
        "amass",
        "whatweb",
    ],
    "Vulnerability Analysis": [
        "legion",
        "yara",
        "sqlsus",
        "sqlmap",
        "ghauri",
        "nuclei",
        "wpscan",
        "openvas",
        "nessus",
        "nikto",
    ],
    "Web Application Analysis": [
        "dirb",
        "dirbuster",
        "bettercap",
        "caido",
        "arjun",
        "feroxbuster",
        "gobuster",
        "ffuf",
        "dirsearch",
        "burpsuite",
        "owasp-zap",
        "beef-xss",
    ],
    "Password Attacks": [
        "evil-winrm",
        "medusa",
        "rainbowcrack",
        "kerberoast",
        "hashcat",
        "john",
        "hydra",
        "crunch",
        "crackmapexec",
        "responder",
    ],
    "Wireless Attacks": [
        "fluxion",
        "reaver",
        "airgeddon",
        "wifiphisher",
        "kismet",
        "aircrack-ng",
        "wifite",
    ],
    "Reverse Engineering & Exploitation": [
        "apktool",
        "jadx",
        "ollydbg",
        "capstone",
        "impacket-scripts",
        "netcat",
        "netexec",
        "ligolo-ng",
        "metasploit-framework",
        "armitage",
        "ghidra",
        "autopsy",
        "binwalk",
        "chisel",
        "mimikatz",
        "linpeas",
    ],
    "Sniffing & Spoofing": [
        "snort",
        "ettercap",
        "mitm6",
        "macchanger",
        "tcpdump",
        "dsniff",
        "wireshark",
    ],
}


def determine_category_and_tags(tool_id_lower):
    category = "Uncategorized"
    difficulty = "Intermediate"
    tags = []

    for cat, tools in TOOL_CATEGORIES.items():
        if tool_id_lower in tools:
            category = cat
            break

    if category == "Information Gathering":
        tags = ["recon", "scanning", "osint"]
        difficulty = "Beginner" if tool_id_lower in ["nmap", "cewl"] else "Intermediate"
    elif category == "Vulnerability Analysis":
        tags = ["vuln-scan", "assessment"]
        difficulty = "Intermediate"
    elif category == "Web Application Analysis":
        tags = ["web", "fuzzing", "proxy"]
        difficulty = "Intermediate"
    elif category == "Password Attacks":
        tags = ["cracking", "brute-force", "hash"]
        difficulty = (
            "Advanced" if tool_id_lower in ["hashcat", "kerberoast"] else "Intermediate"
        )
    elif category == "Wireless Attacks":
        tags = ["wifi", "wps", "wpa", "sniffing"]
        difficulty = "Advanced" if tool_id_lower in ["kismet"] else "Intermediate"
    elif category == "Reverse Engineering & Exploitation":
        tags = ["re", "exploit", "post-exploitation"]
        difficulty = "Advanced"
    elif category == "Sniffing & Spoofing":
        tags = ["network", "sniffing", "pcap", "mitm"]
        difficulty = "Intermediate"

    return category, tags, difficulty


def crawl_tools(limit=100):
    url = "https://www.kali.org/tools/"
    print(f"Fetching {url}")
    response = requests.get(url)
    soup = BeautifulSoup(response.text, "html.parser")

    tools = []
    tool_links = []

    for a in soup.find_all("a", href=True):
        href = a["href"]
        if href.startswith("https://www.kali.org/tools/") or href.startswith("/tools/"):
            if href.startswith("/"):
                href = f"https://www.kali.org{href}"

            if "submitting-tools" in href or "all-tools" in href:
                continue

            parts = href.strip("/").split("/")
            if len(parts) > 0 and parts[-2] == "tools":
                tool_id = parts[-1]
                if tool_id and tool_id not in [t["id"] for t in tool_links]:
                    tool_links.append({"id": tool_id, "url": href})

    print(f"Found {len(tool_links)} tools in total on kali.org")

    # Prioritize the tools we explicitly categorized
    all_target_tools = set()
    for tools_list in TOOL_CATEGORIES.values():
        all_target_tools.update(tools_list)

    filtered_tool_links = []
    for t in tool_links:
        if t["id"].lower() in all_target_tools:
            filtered_tool_links.append(t)

    print(f"Filtered down to {len(filtered_tool_links)} targeted tools")

    count = 0
    for t in filtered_tool_links:
        if count >= limit:
            break

        print(f"[{count + 1}/{len(filtered_tool_links)}] Processing {t['id']}")
        try:
            r = requests.get(t["url"], timeout=10)
            if r.status_code != 200:
                continue

            tsoup = BeautifulSoup(r.text, "html.parser")

            title_el = tsoup.find("title")
            title = title_el.text.split(" |")[0].strip() if title_el else t["id"]

            tool_id_lower = t["id"].lower()
            category, tags, difficulty = determine_category_and_tags(tool_id_lower)

            desc = ""
            packages_info = tsoup.find("div", id="packages-info")
            if packages_info:
                desc_el = packages_info.find("p")
                if desc_el:
                    desc = desc_el.get_text(separator=" ", strip=True)

            if not desc:
                desc_el = tsoup.find("p")
                if desc_el:
                    desc = desc_el.get_text(separator=" ", strip=True)

            commands = []
            for code in tsoup.find_all("code"):
                text = code.text.strip()
                if text.startswith(t["id"]) or " " not in text:
                    if text not in commands:
                        commands.append(text)

            content_el = (
                tsoup.find("main")
                or tsoup.find("article")
                or tsoup.find("div", class_="content")
            )

            details_md = ""
            if content_el:
                details_md = md(str(content_el), heading_style="ATX")

            tools.append(
                {
                    "id": t["id"],
                    "name": title,
                    "category": category,
                    "difficulty": difficulty,
                    "tags": tags,
                    "description": desc,
                    "kali_url": t["url"],
                    "commands": commands[:5],
                    "common_with": [],
                    "related_vulnerabilities": [],
                    "details_markdown": details_md,
                }
            )
            count += 1
            time.sleep(0.1)
        except Exception as e:
            print(f"Error processing {t['id']}: {e}")

    output_path = os.path.join(
        os.path.dirname(__file__), "..", "src", "data", "kali-tools-database.json"
    )
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(tools, f, indent=2, ensure_ascii=False)

    print(f"Saved {len(tools)} tools to {output_path}")


if __name__ == "__main__":
    crawl_tools(limit=150)
