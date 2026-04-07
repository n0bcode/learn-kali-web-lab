import requests
from bs4 import BeautifulSoup
import json
import os
from markdownify import markdownify as md
import time
import re


def crawl_tools(limit=20):
    url = "https://www.kali.org/tools/"
    print(f"Fetching {url}")
    response = requests.get(url)
    soup = BeautifulSoup(response.text, "html.parser")

    tools = []
    # Find tool links
    tool_links = []
    for a in soup.find_all("a", href=True):
        href = a["href"]
        if href.startswith("https://www.kali.org/tools/") or href.startswith("/tools/"):
            # clean up
            if href.startswith("/"):
                href = f"https://www.kali.org{href}"

            # exclude all-tools, submitting-tools etc
            if "submitting-tools" in href or "all-tools" in href:
                continue

            parts = href.strip("/").split("/")
            if len(parts) > 0 and parts[-2] == "tools":
                tool_id = parts[-1]
                if tool_id and tool_id not in [t["id"] for t in tool_links]:
                    tool_links.append({"id": tool_id, "url": href})

    print(f"Found {len(tool_links)} tools")

    count = 0
    for t in tool_links:
        if count >= limit:
            break

        print(f"Processing {t['id']} ({t['url']})")
        try:
            r = requests.get(t["url"])
            if r.status_code != 200:
                continue

            tsoup = BeautifulSoup(r.text, "html.parser")

            # Title
            title_el = tsoup.find("title")
            title = title_el.text.split(" |")[0].strip() if title_el else t["id"]

            # Simple Heuristics for better data
            category = "Uncategorized"
            difficulty = "Beginner"
            tags = []
            common_with = []

            tool_id_lower = t["id"].lower()

            if tool_id_lower in ["nmap", "masscan", "rustscan"]:
                category = "Information Gathering"
                tags = ["recon", "active", "scanning"]
                common_with = (
                    ["masscan", "rustscan", "nikto"]
                    if tool_id_lower == "nmap"
                    else ["nmap"]
                )

            elif tool_id_lower in ["gobuster", "ffuf", "dirsearch", "dirb"]:
                category = "Web Application Analysis"
                tags = ["web", "fuzzing", "directory-brute"]
                common_with = (
                    ["ffuf", "dirsearch"]
                    if tool_id_lower == "gobuster"
                    else ["gobuster"]
                )
                difficulty = "Intermediate"

            elif tool_id_lower in ["sqlmap", "ghauri"]:
                category = "Vulnerability Analysis"
                tags = ["web", "sqli", "database", "injection"]
                difficulty = "Intermediate"
                common_with = ["burpsuite"]

            elif tool_id_lower in ["hashcat", "john", "hydra", "crunch"]:
                category = "Password Attacks"
                tags = ["cracking", "brute-force", "offline"]
                difficulty = (
                    "Advanced" if tool_id_lower == "hashcat" else "Intermediate"
                )
                common_with = ["crunch", "hydra"]

            elif tool_id_lower in ["wireshark", "tcpdump", "responder"]:
                category = "Sniffing & Spoofing"
                tags = ["network", "sniffing", "pcap"]
                difficulty = "Intermediate"
                common_with = (
                    ["tcpdump"] if tool_id_lower == "wireshark" else ["wireshark"]
                )

            elif tool_id_lower in ["metasploit-framework", "beef-xss"]:
                category = "Exploitation"
                tags = ["framework", "exploit", "payloads"]
                difficulty = "Advanced"

            # Description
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

            # Commands
            commands = []
            for code in tsoup.find_all("code"):
                text = code.text.strip()
                if text.startswith(t["id"]) or " " not in text:
                    if text not in commands:
                        commands.append(text)

            # Find the main content for markdown
            # Usually in article or main or div with class containing content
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
                    "commands": commands[:5],  # limit to 5 commands
                    "common_with": common_with,
                    "related_vulnerabilities": [],
                    "details_markdown": details_md,
                }
            )
            count += 1
            time.sleep(0.1)  # be nice
        except Exception as e:
            print(f"Error processing {t['id']}: {e}")

    output_path = os.path.join(
        os.path.dirname(__file__), "..", "public", "data", "kali-tools-database.json"
    )
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(tools, f, indent=2, ensure_ascii=False)

    print(f"Saved {len(tools)} tools to {output_path}")


if __name__ == "__main__":
    crawl_tools(limit=20)
