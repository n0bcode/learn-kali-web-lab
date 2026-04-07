# Kali Tools Database Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the existing curated tools list into a comprehensive, searchable, and interactive "Educational Assistant" hosting 300+ Kali tools.

**Architecture:** A standalone Python crawler generates a static JSON database. The React frontend consumes this JSON using `react-query` and `react-virtual` for performance, and `react-router-dom` for navigation. The Detail Page uses `react-markdown` to render the official documentation with interactive features like a Command Arsenal and TOC.

**Tech Stack:** React, TypeScript, TailwindCSS, `react-router-dom`, `@tanstack/react-query`, `@tanstack/react-virtual`, `react-markdown` (with `remark-gfm`, `rehype-raw`, `rehype-slug`), Python (Requests, BeautifulSoup/Markdownify).

---

## Chunk 1: Setup and Python Crawler

### Task 1: Install Frontend Dependencies

**Files:**

- Modify: `package.json`

- [ ] **Step 1: Install required packages**

```bash
npm install react-router-dom @tanstack/react-query @tanstack/react-virtual react-markdown remark-gfm rehype-raw rehype-slug
npm install -D @types/react-router-dom
```

- [ ] **Step 2: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: install dependencies for tools database feature"
```

### Task 2: Create Python Crawler Script

**Files:**

- Create: `scripts/crawl_kali_tools.py`

- [ ] **Step 1: Create virtual environment and install python deps**

```bash
cd scripts
python3 -m venv venv
source venv/bin/activate
pip install requests beautifulsoup4 markdownify
pip freeze > requirements.txt
cd ..
```

- [ ] **Step 2: Write the crawler script**
      The script should fetch the main list of tools from `https://www.kali.org/tools/`, extract basic info, then visit a few tool pages to extract their descriptions and commands. To avoid extremely long crawl times during development, limit the crawl to the first 20 tools for testing. Output to `public/data/kali-tools-database.json`.

```python
# scripts/crawl_kali_tools.py
import requests
from bs4 import BeautifulSoup
import json
import os
from markdownify import markdownify as md

def crawl_tools(limit=20):
    url = "https://www.kali.org/tools/"
    response = requests.get(url)
    soup = BeautifulSoup(response.text, 'html.parser')

    tools = []
    # Extract tool links and basic info (mock logic for now)
    # [...]

    output_path = os.path.join(os.path.dirname(__file__), '..', 'public', 'data', 'kali-tools-database.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w') as f:
        json.dump(tools, f, indent=2)

if __name__ == "__main__":
    crawl_tools(limit=20)
```

- [ ] **Step 3: Run the crawler**

```bash
cd scripts && source venv/bin/activate && python crawl_kali_tools.py && cd ..
```

- [ ] **Step 4: Commit**

```bash
git add scripts/crawl_kali_tools.py scripts/requirements.txt public/data/kali-tools-database.json
git commit -m "feat: add python crawler for kali tools"
```

---

## Chunk 2: React Router Migration and Sidebar

### Task 3: Migrate App.tsx to React Router

**Files:**

- Modify: `src/App.tsx`
- Modify: `src/main.tsx`

- [ ] **Step 1: Update App.tsx to use React Router**
      Replace custom `PageType` state routing with `<BrowserRouter>`, `<Routes>`, and `<Route>`.
      Keep existing pages but map them to routes (`/`, `/labs`, `/cheatsheet`, `/methodology`, `/tools`).

- [ ] **Step 2: Update Sidebar navigation**
      Modify `src/components/Sidebar.tsx` to use `Link` or `useNavigate` from `react-router-dom` instead of the custom `navigate` function. Add the new "All Tools Database" link pointing to `/all-tools`.

- [ ] **Step 3: Test routing**
      Run `npm run dev` and ensure clicking Sidebar links correctly changes the URL and renders the existing pages.

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx src/main.tsx src/components/Sidebar.tsx
git commit -m "refactor: migrate to react-router-dom and update sidebar"
```

---

## Chunk 3: All Tools List Page

### Task 4: Create All Tools Page with React Query and Virtualization

**Files:**

- Create: `src/pages/AllToolsPage.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Set up React Query Provider**
      Wrap the app in `QueryClientProvider` in `src/main.tsx` or `src/App.tsx`.

- [ ] **Step 2: Write data fetching logic**
      In `AllToolsPage.tsx`, use `useQuery` to fetch `/data/kali-tools-database.json`.

- [ ] **Step 3: Implement filtering and view toggles**
      Add a search bar and a toggle for Grid vs Compact Table view. Filter the fetched data based on the search query.

- [ ] **Step 4: Implement Virtualization**
      Use `@tanstack/react-virtual` to render the filtered list efficiently, especially when the list grows to 300+ items.

- [ ] **Step 5: Add Route in App.tsx**
      Add `<Route path="/all-tools" element={<AllToolsPage />} />`

- [ ] **Step 6: Commit**

```bash
git add src/pages/AllToolsPage.tsx src/App.tsx src/main.tsx
git commit -m "feat: implement AllToolsPage with search and virtualization"
```

---

## Chunk 4: All Tool Detail Page

### Task 5: Create the Detail Page Layout and Markdown Renderer

**Files:**

- Create: `src/pages/AllToolDetailPage.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create the basic layout**
      Implement the Top Bar (Hero Header) with Badges and action buttons. Add the Main Content Area with tabs (Overview, Command Arsenal, Official Docs, Practice Labs). Add the Sticky Sidebar for TOC and Related Tools.

- [ ] **Step 2: Fetch specific tool data**
      Use `useParams` to get the tool ID from the URL (`/all-tools/:id`). Use `useQuery` to fetch the database and find the matching tool.

- [ ] **Step 3: Implement Markdown Rendering**
      In the "Official Docs" tab, use `react-markdown` with plugins to render the `details_markdown` string.

- [ ] **Step 4: Implement the Command Arsenal**
      In the "Command Arsenal" tab, map over the tool's `commands` array and render them using the existing `<CodeBlock />` component (which should already have a copy button).

- [ ] **Step 5: Add Route in App.tsx**
      Add `<Route path="/all-tools/:id" element={<AllToolDetailPage />} />`

- [ ] **Step 6: Commit**

```bash
git add src/pages/AllToolDetailPage.tsx src/App.tsx
git commit -m "feat: implement AllToolDetailPage with tabs and markdown rendering"
```
