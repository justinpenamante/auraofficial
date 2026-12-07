import { useEffect, useRef, useState } from "react";

import {
  Search,
  X,
  LayoutDashboard,
  Users,
  FolderOpen,
  ClipboardList,
  ScanLine,
  CalendarCheck,
  BookOpen,
  Sparkles,
  LayoutTemplate,
  ChartNoAxesCombined,
  Settings,
  ArrowUpRight,
  SearchX,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const searchItems = [
  {
    title: "Dashboard",
    description: "Teaching workspace overview",
    path: "/dashboard",
    icon: LayoutDashboard,
    keywords: "home overview dashboard",
  },
  {
    title: "Classes & Sections",
    description: "Manage classes and student rosters",
    path: "/classes",
    icon: Users,
    keywords: "class section students roster enrollment join code",
  },
  {
    title: "Learning Materials",
    description: "Manage lessons and teaching resources",
    path: "/materials",
    icon: FolderOpen,
    keywords: "lesson materials resources files documents",
  },
  {
    title: "Assessments",
    description: "Create quizzes and activities",
    path: "/assessments",
    icon: ClipboardList,
    keywords: "quiz exam test activity assessment questions",
  },
  {
    title: "Assessment Checking",
    description: "Review and check student submissions",
    path: "/checking",
    icon: ScanLine,
    keywords: "check answers submissions OCR rubric score quiz",
  },
  {
    title: "Attendance",
    description: "Monitor student attendance",
    path: "/attendance",
    icon: CalendarCheck,
    keywords: "attendance present absent late monitoring",
  },
  {
    title: "Gradebook",
    description: "Manage student grades and scores",
    path: "/gradebook",
    icon: BookOpen,
    keywords: "grades gradebook scores records",
  },
  {
    title: "AI Assistant",
    description: "Generate AI-assisted teaching resources",
    path: "/ai-assistant",
    icon: Sparkles,
    keywords: "ai generate lesson quiz activity teaching assistant",
  },
  {
    title: "Instructional Templates",
    description: "Create and manage reusable instructional templates",
    path: "/templates",
    icon: LayoutTemplate,
    keywords:
      "template templates lesson plan presentation teaching aid activity quiz built-in private custom formatting bloom taxonomy",
  },
  {
    title: "Analytics",
    description: "View class performance and reports",
    path: "/analytics",
    icon: ChartNoAxesCombined,
    keywords: "analytics reports performance statistics charts",
  },
  {
    title: "Settings",
    description: "Manage your account and preferences",
    path: "/settings",
    icon: Settings,
    keywords: "settings profile account password preferences",
  },
];

export default function GlobalSearch() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const results = searchItems.filter((item) => {
    const searchableText = `
      ${item.title}
      ${item.description}
      ${item.keywords}
    `.toLowerCase();

    return normalizedQuery
      .split(/\s+/)
      .every((word) => searchableText.includes(word));
  });

  // Close search when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Keyboard shortcut: Ctrl + K or Cmd + K
  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();

        setIsOpen(true);
        setActiveIndex(0);

        inputRef.current?.focus();
      }

      if (event.key === "Escape") {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    }

    document.addEventListener(
      "keydown",
      handleShortcut
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleShortcut
      );
    };
  }, []);

  // Keep the selected result visible
  useEffect(() => {
    if (!isOpen) return;

    const selectedResult =
      resultsRef.current?.children[activeIndex];

    selectedResult?.scrollIntoView({
      block: "nearest",
    });
  }, [activeIndex, isOpen]);

  function selectResult(path: string) {
    setQuery("");
    setIsOpen(false);
    setActiveIndex(0);

    inputRef.current?.blur();

    navigate(path);
  }

  return (
    <div
      ref={searchRef}
      className="relative hidden lg:block"
    >
      {/* Search Input */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />

        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label="Search workspace"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          aria-controls="global-search-results"
          aria-activedescendant={
            isOpen && results.length > 0
              ? `search-result-${activeIndex}`
              : undefined
          }
          autoComplete="off"
          placeholder="Search anything..."
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
            setActiveIndex(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setIsOpen(true);

              if (results.length > 0) {
                setActiveIndex((previous) =>
                  Math.min(
                    previous + 1,
                    results.length - 1
                  )
                );
              }
            }

            if (event.key === "ArrowUp") {
              event.preventDefault();

              setActiveIndex((previous) =>
                Math.max(previous - 1, 0)
              );
            }

            if (
              event.key === "Enter" &&
              isOpen &&
              results[activeIndex]
            ) {
              event.preventDefault();

              selectResult(
                results[activeIndex].path
              );
            }
          }}
          className="h-9 w-72 rounded-lg border border-border bg-background pl-10 pr-16 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
        />

        {/* Clear Search */}
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setActiveIndex(0);
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X size={16} />
          </button>
        ) : (
          <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border bg-card px-1.5 py-0.5 text-[10px] text-muted-foreground">
            Ctrl K
          </kbd>
        )}
      </div>

      {/* Search Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-3 w-105 overflow-hidden rounded-xl border border-border bg-card shadow-xl">

          {/* Dropdown Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">

            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {query.trim()
                ? "Search Results"
                : "Workspace Modules"}
            </p>

            <span className="text-xs text-muted-foreground">
              {results.length} results
            </span>

          </div>

          {/* Results */}
          <div
            id="global-search-results"
            role="listbox"
            aria-label="Workspace search results"
            ref={resultsRef}
            className="max-h-95 space-y-1 overflow-y-auto p-2"
          >

            {results.map((item, index) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.path}
                  id={`search-result-${index}`}
                  type="button"
                  role="option"
                  aria-selected={activeIndex === index}
                  tabIndex={-1}
                  onMouseEnter={() =>
                    setActiveIndex(index)
                  }
                  onClick={() =>
                    selectResult(item.path)
                  }
                  className={`flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors ${
                    activeIndex === index
                      ? "bg-primary/10"
                      : "hover:bg-muted"
                  }`}
                >

                  {/* Module Icon */}
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon size={19} />
                  </div>

                  {/* Module Information */}
                  <div className="min-w-0 flex-1">

                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.description}
                    </p>

                  </div>

                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted-foreground"
                  />

                </button>
              );
            })}

            {/* No Results */}
            {results.length === 0 && (
              <div className="flex flex-col items-center px-6 py-10 text-center">

                <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <SearchX size={28} />
                </div>

                <p className="text-sm font-semibold">
                  No results found
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  No matching modules for "{query}".
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Try searching with a different keyword.
                </p>

              </div>
            )}

          </div>

          {/* Keyboard Instructions */}
          <div className="flex items-center justify-between gap-2 border-t border-border bg-muted/30 px-4 py-3 text-[11px] text-muted-foreground">

            <div className="flex items-center gap-3">

              <span>
                <kbd className="rounded border border-border bg-card px-1 py-0.5">
                  ↑ ↓
                </kbd>{" "}
                Navigate
              </span>

              <span>
                <kbd className="rounded border border-border bg-card px-1 py-0.5">
                  ↵
                </kbd>{" "}
                Select
              </span>

            </div>

            <span>
              <kbd className="rounded border border-border bg-card px-1 py-0.5">
                Esc
              </kbd>{" "}
              Close
            </span>

          </div>

        </div>
      )}
    </div>
  );
}