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
  Trash2,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useStore } from "@/lib/store-context";
import { LearningResource } from "@/types/database";
import { TestingRoadmapReaderModal } from "@/components/resources/TestingRoadmapReaderModal";
import { cn } from "@/lib/utils";

export default function ResourcesPage() {
  const { resources, subjects, addResource, deleteResource } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [readerOpen, setReaderOpen] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<LearningResource["type"]>("article");
  const [subjectId, setSubjectId] = useState("");
  const [url, setUrl] = useState("");
  const [tags, setTags] = useState("");
  const [notes, setNotes] = useState("");

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return resources.filter((r) => {
      const matchType = filterType === "all" || r.type === filterType;
      if (!matchType) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        (r.notes && r.notes.toLowerCase().includes(q)) ||
        (r.tags && r.tags.some((t) => t.toLowerCase().includes(q)))
      );
    });
  }, [resources, filterType, searchQuery]);

  const handleAddResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tagsArray = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    addResource({
      title: title.trim(),
      type,
      subject_id: subjectId || null,
      url: url.trim() || null,
      tags: tagsArray,
      notes: notes.trim() || null,
    });

    setTitle("");
    setType("article");
    setSubjectId("");
    setUrl("");
    setTags("");
    setNotes("");
    setShowAddModal(false);
  };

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

  const isInternalTestingRoadmap = (res: LearningResource) =>
    res.url === "#testing-roadmap-182" || res.id.startsWith("res-testing-roadmap-182");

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
              Curated architectural papers, roadmaps, official documentation, videos, and cheat-sheets.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors self-start sm:self-auto"
          >
            <Plus className="h-4 w-4" />
            <span>Add Resource</span>
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs font-medium">
            {["all", "pdf", "article", "documentation", "video", "book", "course"].map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={cn(
                  "px-3 py-1.5 rounded-lg shrink-0 capitalize transition-colors",
                  filterType === t
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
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
        {filteredResources.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center space-y-3">
            <Bookmark className="h-8 w-8 text-slate-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              No matching resources found
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Add a new resource or clear your search/filter.
            </p>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Resource</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredResources.map((res) => {
              const isGuide = isInternalTestingRoadmap(res);

              return (
                <div
                  key={res.id}
                  className={cn(
                    "rounded-xl p-5 bg-white dark:bg-[#111827] border shadow-sm text-xs flex flex-col justify-between group transition-all",
                    isGuide
                      ? "border-emerald-500/40 hover:border-emerald-400/70 shadow-emerald-500/5"
                      : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(res.type)}
                        <span className="text-[10px] uppercase font-semibold text-slate-400">
                          {res.type}
                        </span>
                        {isGuide && (
                          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[9px] font-bold text-emerald-400">
                            182-Day Curriculum
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {isGuide ? (
                          <button
                            type="button"
                            onClick={() => setReaderOpen(true)}
                            className="text-slate-400 hover:text-emerald-400 transition-colors"
                            title="Open Interactive 182-Day Guide"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          res.url && (
                            <a
                              href={res.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-slate-400 hover:text-blue-400 transition-colors"
                              title="Open Resource"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )
                        )}
                        <button
                          type="button"
                          onClick={() => deleteResource(res.id)}
                          className="opacity-70 group-hover:opacity-100 text-slate-400 hover:text-red-400 transition-colors"
                          title="Delete Resource"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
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
                            className="text-[9px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Saved to library</span>
                    {isGuide ? (
                      <button
                        type="button"
                        onClick={() => setReaderOpen(true)}
                        className="text-emerald-400 hover:underline font-semibold cursor-pointer"
                      >
                        Open 182-Day Guide &rarr;
                      </button>
                    ) : res.url ? (
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-500 hover:underline font-medium"
                      >
                        Read Resource &rarr;
                      </a>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Add Resource Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-semibold text-base">Add Technical Resource</h3>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="p-1 text-slate-400 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleAddResource} className="mt-4 space-y-3.5">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="e.g. Playwright Best Practices Guide"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as LearningResource["type"])}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="article">Article</option>
                      <option value="documentation">Documentation</option>
                      <option value="video">Video</option>
                      <option value="book">Book</option>
                      <option value="pdf">PDF</option>
                      <option value="course">Course</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 font-medium mb-1">
                      Subject (Optional)
                    </label>
                    <select
                      value={subjectId}
                      onChange={(e) => setSubjectId(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">General / Unassigned</option>
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">
                    URL / Reference Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="Playwright, QA, Testing"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Notes</label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Key takeaways or summary..."
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold"
                  >
                    Save Resource
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Interactive 182-Day Software Testing Roadmap Reader */}
        <TestingRoadmapReaderModal
          isOpen={readerOpen}
          onClose={() => setReaderOpen(false)}
        />
      </div>
    </AppShell>
  );
}
