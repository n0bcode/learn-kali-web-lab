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

Transform the page into a Tabbed interface or structured sections with a 3-part layout:

#### Layout Structure

- **Top Bar (Hero Header):**
  - "Back to Database" button.
  - Large Tool Name and Logo (if available).
  - **Badges:** Category, Difficulty, Mastery Status.
  - **Action Buttons:** Bookmark (❤️), Mark as Mastered (✅), and Official Kali.org Link (🌐).
- **Main Content Area (Left - 75% width):** Houses the tabbed interface.
- **Sticky Sidebar (Right - 25% width):** Fixed context panel for easy navigation.

#### Main Content Tabs

1. **🚀 Overview:** Short description, tags, and use cases (e.g., `#port-scanning`, `#os-detection`).
2. **⚡ Command Arsenal:** Extracted commands and common payloads rendered in `<CodeBlock />` components. Each includes a **1-Click Copy** button and brief explanations of flags (e.g., `-sC`, `-sV`).
3. **📖 Official Docs:** Full Markdown from Kali.org rendered via `react-markdown`. Custom components will inject Copy buttons into all `<pre><code>` blocks.
4. **🧪 Practice Labs:** Displays cards linking to internal Vulnerability Labs where this tool is applicable.

#### Sticky Sidebar Features

- **Table of Contents (TOC):** Auto-generated from H2/H3 tags in the Official Docs tab using an intersection observer to highlight the active section.
- **Related Tools:** Suggestions for 2-3 related tools (e.g., viewing Nmap suggests Masscan or Rustscan).
- **Your Notes:** A small text area saving directly to `localStorage` for personal findings.

#### Technical Approach for Detail Page

- **Routing:** `react-router-dom` (e.g., `/tools/nmap`).
- **Markdown Rendering:** `react-markdown` + `remark-gfm` + `rehype-raw` + `rehype-slug`.
- **TOC Generator:** Custom `useHeadings()` hook to parse DOM for H2/H3 elements and build the navigation tree.

## 4. Educational Correlation & Gamification

- **Cross-linking:** Bi-directional links. Tool pages link to Vulnerability Labs, and Lab pages have a "Recommended Tools" section linking back to the Database.
- **Mastery Tracking:** Users can mark tools as `Want to Learn`, `Learning`, or `Mastered`. Display a progress bar (e.g., "Information Gathering: 67% Mastered") to gamify the learning experience.

## 5. Development Phases

- **Phase 1 (MVP+):** Implement React Router migration, the Python Crawler, All Tools Page (Grid/List toggle, basic filters, virtualization), and Detail Page (Markdown + TOC + Copy Button).
- **Phase 2 (Educational Integration):** Cross-link with Labs/Vulnerabilities, implement Related Tools, and `localStorage` Bookmarking/Mastery tracking.
- **Phase 3 (Advanced):** Interactive Command Builder, Cheatsheet integration, GitHub Actions automation for the crawler, and Advanced Tagging (Cyber Kill Chain).
