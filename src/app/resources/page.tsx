"use client";

import React, { useState, useMemo } from "react";
import {
  Bookmark,
  ExternalLink,
  Plus,
  Search,
  BookOpen,
  Video,
  FileText,
  FileCode,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useStore } from "@/lib/store-context";
import { LearningResource } from "@/types/database";
import { cn } from "@/lib/utils";

export default function ResourcesPage() {
  const { resources, subjects } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<LearningResource["type"]>("article");
  const [url, setUrl] = useState("");
  const [tags, setTags] = useState("");
  const [notes, setNotes] = useState("");

  const filteredResources = useMemo(() => {
    return resources.filter((r) => {
      const matchType = filterType === "all" || r.type === filterType;
      const matchSearch =
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.tags && r.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));
      return matchType && matchSearch;
    });
  }, [resources, filterType, searchQuery]);

  const getTypeIcon = (resourceType: LearningResource["type"]) => {
    switch (resourceType) {
      case "video":
        return <Video className="h-4 w-4 text-red-400" />;
      case "pdf":
      case "book":
        return <BookOpen className="h-4 w-4 text-amber-400" />;
      case "documentation":
        return <FileCode className="h-4 w-4 text-blue-400" />;
      default:
        return <FileText className="h-4 w-4 text-emerald-400" />;
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-blue-500" />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Technical Resource Bank
              </h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Curated architectural papers, official documentation, videos, and cheat-sheets.
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs font-medium">
            {["all", "article", "documentation", "video", "book", "pdf"].map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={cn(
                  "px-3 py-1.5 rounded-lg shrink-0 capitalize transition-colors",
                  filterType === t
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800/80 text-slate-400 hover:text-white"
                )}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-60">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search resource or tag..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm text-xs flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-700 transition-all"
            >
              <div>
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    {getTypeIcon(res.type)}
                    <span className="text-[10px] uppercase font-semibold text-slate-400">
                      {res.type}
                    </span>
                  </div>
                  {res.url && (
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-blue-400 transition-colors"
                      title="Open Resource"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <h3 className="font-semibold text-sm text-slate-900 dark:text-white leading-snug">
                  {res.title}
                </h3>

                {res.notes && (
                  <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {res.notes}
                  </p>
                )}

                {res.tags && res.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-3">
                    {res.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Saved to library</span>
                {res.url && (
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 hover:underline font-medium"
                  >
                    Read Resource &rarr;
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
