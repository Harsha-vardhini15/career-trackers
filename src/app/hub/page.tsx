"use client";

import React, { useState, useMemo } from "react";
import {
  GraduationCap,
  BookOpen,
  Plus,
  Search,
  Clock,
  CheckCircle2,
  ExternalLink,
  Edit2,
  Trash2,
  FileText,
  FolderPlus,
  X,
  Layers,
} from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useStore } from "@/lib/store-context";
import { Subject, Topic, StatusType } from "@/types/database";
import { cn } from "@/lib/utils";

export default function LearningHubPage() {
  const {
    subjects,
    topics,
    addSubject,
    deleteSubject,
    addTopic,
    updateTopic,
    deleteTopic,
    clearLearningHub,
  } = useStore();

  const [activeSubjectId, setActiveSubjectId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

  // New subject modal state
  const [showNewSubject, setShowNewSubject] = useState(false);
  const [newSubjName, setNewSubjName] = useState("");
  const [newSubjCategory, setNewSubjCategory] = useState("Engineering");
  const [newSubjColor, setNewSubjColor] = useState("#3b82f6");
  const [newSubjDesc, setNewSubjDesc] = useState("");

  // New topic modal state
  const [showNewTopic, setShowNewTopic] = useState(false);
  const [newTopicSubjectId, setNewTopicSubjectId] = useState("");
  const [newTopicTitle, setNewTopicTitle] = useState("");
  const [newTopicDesc, setNewTopicDesc] = useState("");
  const [newTopicGoals, setNewTopicGoals] = useState("");
  const [newTopicEstTime, setNewTopicEstTime] = useState(90);
  const [confirmClearHub, setConfirmClearHub] = useState(false);

  const filteredTopics = useMemo(() => {
    return topics.filter((t) => {
      const matchSubject = activeSubjectId === "all" || t.subject_id === activeSubjectId;
      const matchSearch =
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.description && t.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (t.notes && t.notes.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchSubject && matchSearch;
    });
  }, [topics, activeSubjectId, searchQuery]);

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubjName.trim()) return;
    addSubject({
      name: newSubjName.trim(),
      slug: newSubjName.trim().toLowerCase().replace(/[^a-z0-9]/g, "-"),
      category: newSubjCategory,
      color: newSubjColor,
      description: newSubjDesc.trim() || undefined,
    });
    setNewSubjName("");
    setNewSubjDesc("");
    setShowNewSubject(false);
  };

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopicTitle.trim() || !newTopicSubjectId) return;
    const goalsArray = newTopicGoals
      .split("\n")
      .map((g) => g.trim())
      .filter(Boolean);

    addTopic({
      subject_id: newTopicSubjectId,
      title: newTopicTitle.trim(),
      description: newTopicDesc.trim() || undefined,
      learning_goals: goalsArray,
      estimated_minutes: Number(newTopicEstTime) || 60,
      actual_minutes: 0,
      status: "not_started",
      notes: "",
    });
    setNewTopicTitle("");
    setNewTopicDesc("");
    setNewTopicGoals("");
    setShowNewTopic(false);
  };

  const handleToggleTopicStatus = (topic: Topic) => {
    const nextStatus: StatusType =
      topic.status === "completed"
        ? "in_progress"
        : topic.status === "in_progress"
        ? "not_started"
        : "completed";
    updateTopic(topic.id, { status: nextStatus });
    if (selectedTopic && selectedTopic.id === topic.id) {
      setSelectedTopic({ ...selectedTopic, status: nextStatus });
    }
  };

  const handleSaveNotes = (topicId: string, notes: string) => {
    updateTopic(topicId, { notes });
    if (selectedTopic && selectedTopic.id === topicId) {
      setSelectedTopic({ ...selectedTopic, notes });
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-blue-500" />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Learning Hub
              </h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Curate structured subjects, topics, technical notes, and reference materials.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowNewSubject(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors"
            >
              <FolderPlus className="h-4 w-4" />
              <span>New Subject</span>
            </button>
            <button
              onClick={() => {
                if (subjects.length > 0 && !newTopicSubjectId) {
                  setNewTopicSubjectId(subjects[0].id);
                }
                setShowNewTopic(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-sm transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Topic</span>
            </button>
            {(subjects.length > 0 || topics.length > 0) && (
              <button
                type="button"
                onClick={() => setConfirmClearHub(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-xs font-medium text-red-400 transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        </div>

        {/* Subjects Selector Pills & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setActiveSubjectId("all")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-colors",
                activeSubjectId === "all"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-white"
              )}
            >
              All Subjects ({topics.length})
            </button>
            {subjects.map((s) => {
              const count = topics.filter((t) => t.subject_id === s.id).length;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSubjectId(s.id)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-colors",
                    activeSubjectId === s.id
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-white"
                  )}
                >
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: s.color }}
                  />
                  <span>{s.name} ({count})</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-60">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics or notes..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Main Content Layout: Topics Grid + Detailed Topic Reader */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Topics Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            {filteredTopics.length === 0 ? (
              <div className="text-center py-14 px-4 rounded-2xl bg-white dark:bg-[#111827] border border-dashed border-slate-300 dark:border-slate-800 space-y-3">
                <BookOpen className="h-9 w-9 text-slate-400 mx-auto" />
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {subjects.length === 0 ? "Learning Hub is Empty" : "No Topics Found"}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    {subjects.length === 0
                      ? "Your Learning Hub starts completely clean with zero sample data. Create a subject first, then add your own study topics and notes."
                      : "No topics match the current filter. Create a new topic to start tracking notes and goals."}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowNewSubject(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition-colors"
                  >
                    <FolderPlus className="h-3.5 w-3.5" />
                    <span>Create Subject</span>
                  </button>
                  {subjects.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setNewTopicSubjectId(subjects[0].id);
                        setShowNewTopic(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Topic</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              filteredTopics.map((topic) => {
                const parentSubject = subjects.find((s) => s.id === topic.subject_id);
                const isSelected = selectedTopic?.id === topic.id;
                const isCompleted = topic.status === "completed";

                return (
                  <div
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic)}
                    className={cn(
                      "rounded-xl p-5 border transition-all cursor-pointer text-xs space-y-3",
                      isSelected
                        ? "border-blue-500 bg-blue-50/20 dark:bg-blue-950/20 ring-1 ring-blue-500/50"
                        : "bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {parentSubject && (
                            <span
                              className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                              style={{
                                backgroundColor: `${parentSubject.color}15`,
                                color: parentSubject.color,
                              }}
                            >
                              {parentSubject.name}
                            </span>
                          )}
                          <span className="text-[10px] text-slate-400 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {topic.estimated_minutes} mins est.
                          </span>
                        </div>
                        <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                          {topic.title}
                        </h3>
                        {topic.description && (
                          <p className="text-slate-600 dark:text-slate-400 text-xs mt-1 leading-relaxed">
                            {topic.description}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleTopicStatus(topic);
                        }}
                        className={cn(
                          "flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium border shrink-0 transition-colors",
                          isCompleted
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                            : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-white"
                        )}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span className="capitalize">{topic.status.replace("_", " ")}</span>
                      </button>
                    </div>

                    {/* Learning Goals Checklist preview */}
                    {topic.learning_goals && topic.learning_goals.length > 0 && (
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-1">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Goals ({topic.learning_goals.length})
                        </span>
                        <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                          {topic.learning_goals.slice(0, 2).map((goal, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-[11px]">
                              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                              <span className="truncate">{goal}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Dedicated Topic Reader & Notes Editor (1 Col) */}
          <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between text-xs space-y-4">
            {selectedTopic ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-500">
                      Topic Workspace
                    </span>
                    <h3 className="font-semibold text-base text-slate-900 dark:text-white mt-0.5">
                      {selectedTopic.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleToggleTopicStatus(selectedTopic)}
                      className="p-1 text-slate-400 hover:text-white"
                      title="Toggle Status"
                    >
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteTopic(selectedTopic.id);
                        setSelectedTopic(null);
                      }}
                      className="p-1 text-slate-400 hover:text-red-400"
                      title="Delete Topic"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Goals full checklist */}
                {selectedTopic.learning_goals && selectedTopic.learning_goals.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-700 dark:text-slate-300 text-xs">
                      Learning Objectives:
                    </h4>
                    <div className="space-y-1.5 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800/60">
                      {selectedTopic.learning_goals.map((g, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="h-3.5 w-3.5 text-blue-500 shrink-0 mt-0.5" />
                          <span>{g}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technical Study Notes Editor */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-slate-700 dark:text-slate-300 text-xs flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-blue-500" />
                      <span>Study Notes & Architectural Summaries</span>
                    </h4>
                  </div>
                  <textarea
                    rows={8}
                    value={selectedTopic.notes || ""}
                    onChange={(e) => handleSaveNotes(selectedTopic.id, e.target.value)}
                    placeholder="Document implementation insights, API notes, or questions..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono leading-relaxed"
                  />
                  <span className="text-[10px] text-slate-400">Notes auto-save continuously.</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-80 text-center text-slate-400 space-y-2">
                <BookOpen className="h-8 w-8 text-slate-500" />
                <p className="font-medium text-slate-300">No topic selected</p>
                <p className="text-[11px] max-w-xs">
                  Click on any topic on the left to read its learning goals, edit notes, and track progress.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Create Subject Modal */}
        {showNewSubject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-semibold text-sm">Create New Subject</h3>
                <button
                  onClick={() => setShowNewSubject(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleCreateSubject} className="mt-4 space-y-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Subject Name</label>
                  <input
                    type="text"
                    value={newSubjName}
                    onChange={(e) => setNewSubjName(e.target.value)}
                    required
                    placeholder="e.g. Distributed Systems & Caching"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Category</label>
                    <input
                      type="text"
                      value={newSubjCategory}
                      onChange={(e) => setNewSubjCategory(e.target.value)}
                      placeholder="Core Engineering"
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Color Theme</label>
                    <input
                      type="color"
                      value={newSubjColor}
                      onChange={(e) => setNewSubjColor(e.target.value)}
                      className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 cursor-pointer"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={newSubjDesc}
                    onChange={(e) => setNewSubjDesc(e.target.value)}
                    placeholder="Focus areas and curriculum intent..."
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowNewSubject(false)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium"
                  >
                    Create Subject
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Create Topic Modal */}
        {showNewTopic && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-semibold text-sm">Add New Topic</h3>
                <button
                  onClick={() => setShowNewTopic(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleCreateTopic} className="mt-4 space-y-3">
                {subjects.length === 0 ? (
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200 space-y-2">
                    <p>Create at least one Subject before adding a Topic.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setShowNewTopic(false);
                        setShowNewSubject(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      <FolderPlus className="h-3.5 w-3.5" />
                      <span>Create Subject First</span>
                    </button>
                  </div>
                ) : (
                  <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Subject</label>
                    <select
                      value={newTopicSubjectId}
                      onChange={(e) => setNewTopicSubjectId(e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Est. Duration (mins)</label>
                    <input
                      type="number"
                      value={newTopicEstTime}
                      onChange={(e) => setNewTopicEstTime(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Topic Title</label>
                  <input
                    type="text"
                    value={newTopicTitle}
                    onChange={(e) => setNewTopicTitle(e.target.value)}
                    required
                    placeholder="e.g. Rate Limiting Algorithms in Distributed Systems"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Learning Goals (one per line)</label>
                  <textarea
                    rows={3}
                    value={newTopicGoals}
                    onChange={(e) => setNewTopicGoals(e.target.value)}
                    placeholder="Token bucket vs leaky bucket&#10;Redis sliding window implementation&#10;Concurrency control with Lua"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowNewTopic(false)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium"
                  >
                    Save Topic
                  </button>
                </div>
                  </>
                )}
              </form>
            </div>
          </div>
        )}

        {/* Confirm Clear Hub Modal */}
        {confirmClearHub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white space-y-4">
              <h3 className="font-semibold text-base">Clear Learning Hub?</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                This will remove all subjects and topics for the current account.
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmClearHub(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-xs text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearLearningHub();
                    setSelectedTopic(null);
                    setActiveSubjectId("all");
                    setConfirmClearHub(false);
                  }}
                  className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-xs font-semibold text-white"
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
