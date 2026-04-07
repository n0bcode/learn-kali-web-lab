# Kali Linux All Tools Database Design Spec (V2 - Educational Assistant)

## 1. Overview
The goal is to evolve the curated Kali tools list into a comprehensive, searchable, and interactive "Educational Assistant". It will host 300+ tools with deep correlations to vulnerabilities, labs, and real-world methodologies, transforming it from a static database into an interactive learning hub.

## 2. Architecture & Data Strategy

### 2.1. Data Sourcing (Crawler)
- **Mechanism:** A standalone Python crawler (`scripts/crawl_kali_tools.py`).
- **Automation:** Set up a GitHub Actions workflow to run the crawler periodically (e.g., monthly) to keep the database up-to-date and auto-commit changes.
- **Data Extracted per Tool:**
  - Name, Category, Short Description, Associated Commands, Full Markdown Documentation, Original URL.
  - **New Enriched Data (Manual/Heuristic mapping):**
    - `difficulty`: Beginner, Intermediate, Advanced.
    - `tags`: Cyber Kill Chain stages (Reconnaissance, Scanning, Exploitation, Post-Exploitation, Reporting).
    - `related_vulnerabilities`: e.g., ["SQLi", "Blind SQLi"].
    - `common_with`: e.g., ["gobuster", "ffuf"].
- **Storage:** Output to `public/data/kali-tools-database.json` to keep the React bundle light.

### 2.2. Data Structure Model
```json
[
  {
    "id": "nmap",
    "name": "Nmap",
    "category": "Information Gathering",
    "difficulty": "Beginner",
    "tags": ["recon", "active", "scanning"],
    "description": "Network exploration tool and security / port scanner",
    "kali_url": "https://www.kali.org/tools/nmap/",
    "commands": ["nmap", "ncat", "ndiff"],
    "common_with": ["masscan", "rustscan", "nikto"],
    "related_vulnerabilities": ["Network Misconfiguration"],
    "details_markdown": "# Nmap\\n..."
  }
]
```

## 3. Frontend Implementation

### 3.1. Routing & State Management (Crucial Upgrade)
- **Migrate to React Router:** Transition from the custom `PageType` state to `react-router-dom`. This enables independent URLs for each tool (e.g., `/tools/nmap`), bookmarking, and native browser navigation (back/forward).
- **Data Fetching & Caching:** Utilize `React Query` (TanStack Query) or `SWR` to fetch and cache `kali-tools-database.json`. This prevents refetching the large JSON file when switching tabs.

### 3.2. All Tools List Page
- **View Modes:** Provide a toggle between **Grid View** (detailed cards) and **Compact Table View** (for power users to scan quickly).
- **Advanced Filtering:**
  - Sidebar or dropdown filters for: Category, Difficulty, and Tags.
- **Performance:** Use `TanStack Virtual` (Virtualization) to smoothly render 300+ items without DOM lag.
- **Bookmarking & Progress:** Add a "Heart" (Favorite) icon on each card. Store favorites and mastery status in `localStorage` (or backend).

### 3.3. Tool Detail Page - "Learning Hub"
Transform the page into a Tabbed interface or structured sections:
1. **Overview:** Category, Difficulty, Tags, and a short description.
2. **Cheatsheet / Arsenal:** Highlight the most common payloads/commands at the top with a **"1-Click Copy"** button.
3. **Interactive Command Builder:** A mini-UI (for popular tools like Nmap/SQLMap) where users check boxes (e.g., "Scan all ports") and it auto-generates the command string.
4. **Documentation:** The full Markdown from Kali.org. Includes a **Sticky Table of Contents (TOC)** on the right sidebar for easy navigation.
5. **Educational Correlation (Labs & Vulns):** A section explicitly linking to internal Labs (e.g., "Practice this tool in the SQL Injection Lab").
6. **Related Tools:** Suggest tools often used in the same chain (e.g., viewing Nmap suggests Nikto).

## 4. Educational Correlation & Gamification
- **Cross-linking:** Bi-directional links. Tool pages link to Vulnerability Labs, and Lab pages have a "Recommended Tools" section linking back to the Database.
- **Mastery Tracking:** Users can mark tools as `Want to Learn`, `Learning`, or `Mastered`. Display a progress bar (e.g., "Information Gathering: 67% Mastered") to gamify the learning experience.

## 5. Development Phases
- **Phase 1 (MVP+):** Implement React Router migration, the Python Crawler, All Tools Page (Grid/List toggle, basic filters, virtualization), and Detail Page (Markdown + TOC + Copy Button).
- **Phase 2 (Educational Integration):** Cross-link with Labs/Vulnerabilities, implement Related Tools, and `localStorage` Bookmarking/Mastery tracking.
- **Phase 3 (Advanced):** Interactive Command Builder, Cheatsheet integration, GitHub Actions automation for the crawler, and Advanced Tagging (Cyber Kill Chain).