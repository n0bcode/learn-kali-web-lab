# Kali Linux All Tools Database Design Spec

## 1. Overview
The goal is to provide a comprehensive, searchable database of all Kali Linux tools (300+) within the web application. This expands the current curated list (30 tools) into a full-scale reference guide, enhancing the educational value of the lab.

## 2. Architecture & Data Strategy

### 2.1. Data Sourcing (Crawler)
- **Mechanism:** A standalone Python crawler script (`scripts/crawl_kali_tools.py`) will be created.
- **Source:** `https://www.kali.org/tools/`
- **Data Extracted per Tool:**
  - Tool Name
  - Category (if available, or infer from context/defaults)
  - Short Description
  - Associated Commands (e.g., `$ nmap`)
  - Full Documentation (converted from HTML to Markdown format)
  - Original URL (`https://www.kali.org/tools/{tool}/`)
- **Storage:** The crawler will output a single JSON file: `public/data/kali-tools-database.json`.
- **Rationale for `public/` directory:** Storing a large JSON file (potentially megabytes) in the `src/` directory would bloat the main React JavaScript bundle. Serving it from `public/` allows the client to fetch it asynchronously only when the user visits the All Tools page.

### 2.2. Data Structure (`kali-tools-database.json`)
```json
[
  {
    "id": "nmap",
    "name": "Nmap",
    "category": "Information Gathering",
    "description": "Network exploration tool and security / port scanner",
    "kali_url": "https://www.kali.org/tools/nmap/",
    "commands": ["nmap", "ncat", "ndiff"],
    "details_markdown": "# Nmap\\n\\nNmap is a utility for network discovery..."
  }
]
```

## 3. Frontend Implementation

### 3.1. Navigation & Routing
- **Sidebar Integration:** Add a new menu item "All Tools Database" in `src/components/Sidebar.tsx`, positioned below the existing "Kali Tools".
- **Routes:**
  - `/all-tools`: The main list and search page (`AllToolsPage.tsx`).
  - `/all-tools/:id`: The detailed view for a specific tool (`AllToolDetailPage.tsx`).
  - *Note: As this is a SPA without react-router (using custom `PageType` state in `App.tsx`), we will update `App.tsx` and `PageType` to support `{ type: 'all-tools' }` and `{ type: 'all-tool-detail', toolId: string }`.*

### 3.2. All Tools List Page (`AllToolsPage.tsx`)
- **Data Fetching:** On mount, `fetch('/data/kali-tools-database.json')`. Show a skeleton loader while fetching.
- **Search Mechanism:** Implement client-side instant search filtering by `name`, `category`, and `description`.
- **Performance Optimization:** Because rendering 300+ DOM nodes simultaneously can cause lag, implement **Pagination** (e.g., 20-30 items per page) or **Virtualization/Infinite Scrolling**. Pagination is simpler and provides a good UX.
- **UI Layout:** A grid of cards. Each card displays the tool's name, category badge, short description, and a "View Details" button.

### 3.3. Tool Detail Page (`AllToolDetailPage.tsx`)
- **Layout:** Back button, Header (Name, Category, External Link to Kali.org), and a Content Body.
- **Content Rendering:** Use a Markdown renderer (e.g., `react-markdown` + `remark-gfm` + `rehype-raw` or similar existing project setup) to render the `details_markdown` safely.
- **Styling:** Ensure markdown elements (headings, code blocks, tables) match the app's dark theme (Tailwind typography plugin or custom CSS).

## 4. Development Phases
1. **Data Pipeline:** Write the Python crawler, test it on a subset, then run a full crawl to generate the `public/data/kali-tools-database.json`.
2. **Routing & Menu:** Update `App.tsx` types and `Sidebar.tsx`.
3. **UI Components:** Build `AllToolsPage` with search and pagination, then `AllToolDetailPage` with markdown rendering.
4. **Testing & Polish:** Ensure fast load times, responsive design on mobile, and correct markdown formatting.

## 5. Security & Error Handling
- **XSS Prevention:** Ensure the Markdown renderer sanitizes HTML if HTML is allowed, or strictly escapes it. Since the data source (Kali.org) is trusted, standard `react-markdown` handling is sufficient, but good practice applies.
- **Fetch Errors:** Handle cases where the JSON fails to load (e.g., network error) with a user-friendly error message and retry button.
