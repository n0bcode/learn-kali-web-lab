# UI Improvements Implementation Plan

> **For agentic workers:** Use this plan to implement UI improvements. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Global Search Bar, improve Mobile Responsiveness, and add Skeleton Loaders + Toast Notifications to the React frontend.

**Architecture:**

- Global Search: Client-side search using React state, filtering across vulnerabilities, tools, and labs
- Mobile: Better touch targets, collapsible sidebar improvements, responsive grid layouts
- Loading: Custom Skeleton components + Toast notifications using react-hot-toast

**Tech Stack:** React 18, TypeScript, Tailwind CSS, react-hot-toast

---

## File Structure

```
src/
├── components/
│   ├── SearchBar.tsx        (NEW - Global search component)
│   ├── Skeleton.tsx         (NEW - Skeleton loading component)
│   ├── Toast.tsx            (NEW - Toast provider)
│   └── Sidebar.tsx          (MODIFY - Add search trigger)
├── pages/
│   ├── Dashboard.tsx        (MODIFY - Add skeletons)
│   ├── VulnDetailPage.tsx   (MODIFY - Add skeletons)
│   └── LabsPage.tsx         (MODIFY - Add skeletons)
└── App.tsx                  (MODIFY - Add toast provider)
```

---

## Chunk 1: Global Search Bar

### Task 1: Create SearchBar Component

**Files:**

- Create: `src/components/SearchBar.tsx`

- [ ] **Step 1: Create SearchBar component**

```tsx
import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { vulnModules, kaliTools } from "../data/vulnerabilities";
import type { PageType } from "../App";

interface SearchBarProps {
  onNavigate: (page: PageType) => void;
}

interface SearchResult {
  type: "vulnerability" | "tool" | "lab";
  id: string;
  title: string;
  category?: string;
}

export function SearchBar({ onNavigate }: SearchBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const searchLower = query.toLowerCase();
    const searchResults: SearchResult[] = [];

    // Search vulnerabilities
    vulnModules.forEach((vuln) => {
      if (
        vuln.title.toLowerCase().includes(searchLower) ||
        vuln.id.toLowerCase().includes(searchLower)
      ) {
        searchResults.push({
          type: "vulnerability",
          id: vuln.id,
          title: vuln.title,
        });
      }
    });

    // Search tools
    kaliTools.forEach((tool) => {
      if (
        tool.name.toLowerCase().includes(searchLower) ||
        tool.description.toLowerCase().includes(searchLower)
      ) {
        searchResults.push({
          type: "tool",
          id: tool.name,
          title: tool.name,
          category: tool.category,
        });
      }
    });

    setResults(searchResults.slice(0, 8));
  }, [query]);

  const handleSelect = (result: SearchResult) => {
    if (result.type === "vulnerability") {
      onNavigate({ type: "vuln-detail", id: result.id });
    } else if (result.type === "tool") {
      onNavigate({ type: "tool-detail", name: result.id });
    }
    setIsOpen(false);
    setQuery("");
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/50 hover:bg-gray-800 text-gray-400 text-sm transition-colors"
      >
        <Search size={16} />
        <span className="hidden sm:inline">Search...</span>
        <kbd className="hidden md:inline px-1.5 py-0.5 text-[10px] bg-gray-700 rounded">
          ⌘K
        </kbd>
      </button>
    );
  }

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/80 border border-cyan-500/30">
        <Search size={16} className="text-cyan-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search vulnerabilities, tools..."
          className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
          autoFocus
        />
        <button onClick={() => setIsOpen(false)}>
          <X size={16} className="text-gray-500 hover:text-white" />
        </button>
      </div>

      {results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#111827] border border-gray-800 rounded-lg shadow-xl z-50 max-h-80 overflow-y-auto">
          {results.map((result) => (
            <button
              key={`${result.type}-${result.id}`}
              onClick={() => handleSelect(result)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 text-left transition-colors"
            >
              <span
                className={`text-xs px-2 py-0.5 rounded ${
                  result.type === "vulnerability"
                    ? "bg-red-500/20 text-red-400"
                    : "bg-cyan-500/20 text-cyan-400"
                }`}
              >
                {result.type}
              </span>
              <span className="text-sm text-gray-200">{result.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Test SearchBar component**

Verify the file compiles: `npx tsc --noEmit`
Expected: No errors

- [ ] **Step 3: Integrate SearchBar into Sidebar**

Modify: `src/components/Sidebar.tsx:60-64`

Add search trigger button in the header section of Sidebar:

```tsx
import { SearchBar } from "./SearchBar";

// In Sidebar component, after the logo section:
{
  isOpen && (
    <div className="px-3 pb-2">
      <SearchBar
        onNavigate={(page) => {
          navigate(page);
          onToggle();
        }}
      />
    </div>
  );
}
```

---

### Task 2: Add Keyboard Shortcut for Search

**Files:**

- Modify: `src/App.tsx`

- [ ] **Step 1: Add Cmd+K keyboard shortcut**

Modify: `src/App.tsx` - add useEffect for keyboard shortcut:

```tsx
import { useEffect } from "react";

// In App component:
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      // TODO: Trigger search modal - will implement in next task
    }
  };
  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}, []);
```

---

## Chunk 2: Mobile Responsiveness

### Task 3: Improve Touch Targets and Layout

**Files:**

- Modify: `src/components/Sidebar.tsx`
- Modify: `src/pages/Dashboard.tsx`

- [ ] **Step 1: Improve sidebar touch targets**

Modify: `src/components/Sidebar.tsx:70-84` - increase min-height:

```tsx
// Change py-2.5 to py-3 and add min-h-11
className={`w-full flex items-center gap-3 px-3 py-3 min-h-11 rounded-lg text-sm transition-all ${isActive(item.page.type)
  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
  : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
}`}
```

- [ ] **Step 2: Improve Dashboard card layouts for mobile**

Modify: `src/pages/Dashboard.tsx:153-178` - better grid for small screens:

```tsx
// Change grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
// to include better responsive breakpoints
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
```

- [ ] **Step 3: Improve stats cards for mobile**

Modify: `src/pages/Dashboard.tsx:67-90` - make stats more readable on small screens:

```tsx
// Add better spacing and font sizes
<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
```

- [ ] **Step 4: Add horizontal scroll for overflow content**

Modify: `src/index.css` - add utility classes:

```css
@layer utilities {
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
}
```

---

## Chunk 3: Skeleton Loaders + Toast Notifications

### Task 4: Create Skeleton Component

**Files:**

- Create: `src/components/Skeleton.tsx`

- [ ] **Step 1: Create Skeleton component**

```tsx
interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  className = "",
  variant = "rectangular",
  width,
  height,
}: SkeletonProps) {
  const baseClasses = "animate-pulse bg-gray-700/50";

  const variantClasses = {
    text: "rounded",
    circular: "rounded-full",
    rectangular: "rounded-lg",
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={{
        width: width,
        height: height,
      }}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-[#111827] border border-gray-800/50 rounded-xl p-5 space-y-3">
      <Skeleton variant="rectangular" height={28} className="w-1/3" />
      <Skeleton variant="text" height={16} className="w-1/2" />
      <Skeleton variant="text" height={16} className="w-3/4" />
      <Skeleton variant="rectangular" height={40} className="mt-4" />
    </div>
  );
}

export function SkeletonGrid({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Add Skeleton usage to Dashboard**

Modify: `src/pages/Dashboard.tsx` - add loading state:

```tsx
import { SkeletonGrid } from "../components/Skeleton";

export function Dashboard({ navigate }: DashboardProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 500);
  }, []);

  // Replace static content with:
  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <Skeleton variant="rectangular" height={200} className="w-full" />
        <SkeletonGrid count={4} />
      </div>
    );
  }
}
```

---

### Task 5: Toast Notifications

**Files:**

- Create: `src/components/Toast.tsx`
- Modify: `src/App.tsx`
- Modify: `src/pages/vulnerable/ContainerOrchestrator.tsx`

- [ ] **Step 1: Create Toast component using react-hot-toast**

First install: `npm install react-hot-toast`

Create: `src/components/Toast.tsx`

```tsx
import { Toaster } from "react-hot-toast";

export function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: "#111827",
          color: "#fff",
          border: "1px solid #374151",
        },
        success: {
          iconTheme: {
            primary: "#10b981",
            secondary: "#fff",
          },
        },
        error: {
          iconTheme: {
            primary: "#ef4444",
            secondary: "#fff",
          },
        },
      }}
    />
  );
}
```

- [ ] **Step 2: Add ToastProvider to App**

Modify: `src/App.tsx`

```tsx
import { ToastProvider } from './components/Toast';

// In App return:
return (
  <div className="flex bg-[#0a0e1a] text-gray-100 min-h-screen font-sans overflow-hidden">
    <Sidebar ... />
    <main ...>
      {renderPage()}
    </main>
    <ToastProvider />
  </div>
);
```

- [ ] **Step 3: Add toast notifications to ContainerOrchestrator**

Modify: `src/pages/vulnerable/ContainerOrchestrator.tsx`

```tsx
import toast from "react-hot-toast";

// After container starts successfully:
toast.success("Container started successfully!");

// After container stops:
toast.success("Container stopped.");

// On error:
toast.error("Failed to start container");
```

- [ ] **Step 4: Add toast to progress tracking**

Modify: `src/utils/progress.ts`

```tsx
import toast from "react-hot-toast";

export function completeLab(labId: string) {
  // existing logic...
  toast.success("🎉 Lab completed! Great job!");
}

export function completeTool(toolName: string) {
  // existing logic...
  toast.success(`Tool "${toolName}" marked as learned!`);
}
```

---

## Chunk 4: Testing and Polish

### Task 6: Final Testing

**Files:**

- Test: All modified files

- [ ] **Step 1: Run TypeScript check**

Run: `npx tsc --noEmit`
Expected: No type errors

- [ ] **Step 2: Test development server**

Run: `npm run dev`
Expected: App runs without errors

- [ ] **Step 3: Test responsive layout**

Manually verify:

- Mobile: Touch targets ≥ 44px
- Sidebar: Collapses properly
- Search: Opens/closes correctly
- Toasts: Display properly

---

## Summary

This plan adds:

1. **Global Search Bar** - Client-side search with Cmd+K shortcut
2. **Mobile Responsiveness** - Better touch targets, responsive grids
3. **Skeleton Loaders** - Loading states for Dashboard
4. **Toast Notifications** - Success/error feedback for user actions

Total estimated time: 30-45 minutes for implementation.
