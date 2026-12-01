"use client";

import React, { useState } from "react";
import {
  Layers,
  Target,
  FileText,
  MessageSquare,
  Plus,
  Star,
  CheckCircle2,
  Trash2,
  Edit2,
  ExternalLink,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useStore } from "@/lib/store-context";
import { UserSkill, ResumeRecord, InterviewPreparation } from "@/types/database";
import { cn, formatDate } from "@/lib/utils";

export default function CareerPage() {
  const {
    goals,
    skills,
    resumes,
    interviewPrep,
    addSkill,
    updateSkill,
    deleteSkill,
    addResume,
    deleteResume,
    addInterviewPrep,
    updateInterviewPrep,
  } = useStore();

  const [activeTab, setActiveTab] = useState<"skills" | "resumes" | "interview">("skills");

  // Add Skill Modal State
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [skillName, setSkillName] = useState("");
  const [skillCategory, setSkillCategory] = useState("Frontend");
  const [skillProficiency, setSkillProficiency] = useState<"beginner" | "intermediate" | "advanced" | "expert">("intermediate");
  const [skillTarget, setSkillTarget] = useState<"intermediate" | "advanced" | "expert">("expert");
  const [skillFocus, setSkillFocus] = useState(true);

  // Add Resume Modal State
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [resumeVersion, setResumeVersion] = useState("");
  const [resumeRole, setResumeRole] = useState("");
  const [resumeHighlights, setResumeHighlights] = useState("");

  // Add Interview Topic Modal State
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [interviewTopic, setInterviewTopic] = useState("");
  const [interviewCategory, setInterviewCategory] = useState<"frontend" | "backend" | "system_design" | "behavioral">("frontend");
  const [interviewQuestions, setInterviewQuestions] = useState("");
  const [interviewScore, setInterviewScore] = useState(3);

  const handleCreateSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillName.trim()) return;
    addSkill({
      name: skillName.trim(),
      category: skillCategory,
      proficiency_level: skillProficiency,
      target_level: skillTarget,
      is_focus_area: skillFocus,
    });
    setSkillName("");
    setShowSkillModal(false);
  };

  const handleCreateResume = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeVersion.trim() || !resumeRole.trim()) return;
    addResume({
      version_name: resumeVersion.trim(),
      target_role: resumeRole.trim(),
      key_highlights: resumeHighlights
        .split("\n")
        .map((h) => h.trim())
        .filter(Boolean),
      last_reviewed_at: new Date().toISOString(),
    });
    setResumeVersion("");
    setResumeRole("");
    setResumeHighlights("");
    setShowResumeModal(false);
  };

  const handleCreateInterview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interviewTopic.trim()) return;
    addInterviewPrep({
      topic: interviewTopic.trim(),
      category: interviewCategory,
      key_questions: interviewQuestions
        .split("\n")
        .map((q) => q.trim())
        .filter(Boolean),
      confidence_score: interviewScore,
      last_practiced_at: new Date().toISOString().split("T")[0],
    });
    setInterviewTopic("");
    setInterviewQuestions("");
    setShowInterviewModal(false);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header with Career Goals Banner */}
        <div className="rounded-2xl p-6 bg-gradient-to-r from-purple-900/30 via-blue-900/30 to-slate-900/40 border border-purple-500/20 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Target className="h-5 w-5 text-purple-400" />
                <h1 className="text-xl font-bold text-white">Career Development &amp; Trajectory</h1>
              </div>
              <p className="text-xs text-slate-300">
                Skills matrices, tailored resume records, and technical interview question bank.
              </p>
            </div>

            {goals[0] && (
              <div className="rounded-xl p-3 bg-purple-950/40 border border-purple-500/30 text-xs">
                <span className="text-[10px] uppercase font-bold text-purple-300 tracking-wider block">
                  Primary Objective
                </span>
                <p className="font-semibold text-white mt-0.5">{goals[0].title}</p>
                <p className="text-[11px] text-purple-200/80 mt-0.5">{goals[0].metrics}</p>
              </div>
            )}
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg text-xs font-medium">
            <button
              onClick={() => setActiveTab("skills")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeTab === "skills"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-white"
              )}
            >
              Skills Matrix ({skills.length})
            </button>
            <button
              onClick={() => setActiveTab("resumes")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeTab === "resumes"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-white"
              )}
            >
              Resume Records ({resumes.length})
            </button>
            <button
              onClick={() => setActiveTab("interview")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeTab === "interview"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-white"
              )}
            >
              Interview Prep ({interviewPrep.length})
            </button>
          </div>

          <div>
            {activeTab === "skills" && (
              <button
                onClick={() => setShowSkillModal(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium"
              >
                <Plus className="h-4 w-4" />
                <span>Add Skill</span>
              </button>
            )}
            {activeTab === "resumes" && (
              <button
                onClick={() => setShowResumeModal(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium"
              >
                <Plus className="h-4 w-4" />
                <span>New Resume Version</span>
              </button>
            )}
            {activeTab === "interview" && (
              <button
                onClick={() => setShowInterviewModal(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium"
              >
                <Plus className="h-4 w-4" />
                <span>Add Prep Topic</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab 1: Skills Matrix */}
        {activeTab === "skills" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm text-xs flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      {skill.category}
                    </span>
                    {skill.is_focus_area && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20">
                        Focus Area
                      </span>
                    )}
                  </div>

                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                    {skill.name}
                  </h3>

                  <div className="mt-3 flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span>Current: <strong className="capitalize text-blue-500">{skill.proficiency_level}</strong></span>
                    <span>Target: <strong className="capitalize text-emerald-500">{skill.target_level}</strong></span>
                  </div>

                  {skill.notes && (
                    <p className="mt-2 text-[11px] text-slate-400 italic bg-slate-50 dark:bg-slate-900/60 p-2 rounded">
                      {skill.notes}
                    </p>
                  )}
                </div>

                <div className="pt-3 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => updateSkill(skill.id, { is_focus_area: !skill.is_focus_area })}
                    className="text-[11px] text-slate-400 hover:text-amber-400 flex items-center gap-1"
                  >
                    <Star className={cn("h-3.5 w-3.5", skill.is_focus_area && "fill-amber-400 text-amber-400")} />
                    <span>{skill.is_focus_area ? "Active Focus" : "Mark Focus"}</span>
                  </button>

                  <button
                    onClick={() => deleteSkill(skill.id)}
                    className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Resume Records */}
        {activeTab === "resumes" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm text-xs flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-400 text-[10px]">
                      Reviewed: {formatDate(resume.last_reviewed_at)}
                    </span>
                    <button
                      onClick={() => deleteResume(resume.id)}
                      className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                    {resume.version_name}
                  </h3>
                  <span className="text-blue-500 text-[11px] font-medium block mt-0.5">
                    Target Role: {resume.target_role}
                  </span>

                  <div className="mt-3 space-y-1.5">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Key Highlights:
                    </span>
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                      {resume.key_highlights.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[11px]">
                          <span className="text-blue-500 font-bold">&bull;</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 mt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Status: Verified</span>
                  <span className="text-blue-500 font-medium">Ready for Applications</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Interview Question Bank */}
        {activeTab === "interview" && (
          <div className="space-y-3">
            {interviewPrep.map((item) => (
              <div
                key={item.id}
                className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm text-xs space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {item.category.replace("_", " ")}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white mt-1">
                      {item.topic}
                    </h3>
                  </div>

                  {/* Confidence Rating Stars */}
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-slate-400 mr-1">Confidence:</span>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => updateInterviewPrep(item.id, { confidence_score: star })}
                        className="p-0.5 text-amber-400"
                        title={`Rate ${star}/5`}
                      >
                        <Star
                          className={cn(
                            "h-3.5 w-3.5",
                            star <= item.confidence_score ? "fill-amber-400" : "text-slate-600"
                          )}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {item.key_questions && item.key_questions.length > 0 && (
                  <div className="space-y-1.5 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200/60 dark:border-slate-800/60">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Target Questions:
                    </span>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                      {item.key_questions.map((q, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[11px]">
                          <span className="font-mono text-blue-500 font-bold">{idx + 1}.</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.notes && (
                  <p className="text-[11px] text-slate-400 italic">
                    Key Answer Points: {item.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Add Skill Modal */}
        {showSkillModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-semibold text-sm">Add Technical Skill</h3>
                <button onClick={() => setShowSkillModal(false)} className="p-1 text-slate-400 hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleCreateSkill} className="mt-4 space-y-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Skill Name</label>
                  <input
                    type="text"
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                    required
                    placeholder="e.g. Distributed Consensus (Raft/Paxos)"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Category</label>
                    <select
                      value={skillCategory}
                      onChange={(e) => setSkillCategory(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                    >
                      <option value="Frontend">Frontend</option>
                      <option value="Backend">Backend</option>
                      <option value="Database">Database</option>
                      <option value="Architecture">Architecture</option>
                      <option value="Languages">Languages</option>
                      <option value="DevOps">DevOps</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Current Level</label>
                    <select
                      value={skillProficiency}
                      onChange={(e) =>
                        setSkillProficiency(
                          e.target.value as "beginner" | "intermediate" | "advanced" | "expert"
                        )
                      }
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                      <option value="expert">Expert</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="focusCheck"
                    checked={skillFocus}
                    onChange={(e) => setSkillFocus(e.target.checked)}
                    className="rounded border-slate-700 bg-slate-900"
                  />
                  <label htmlFor="focusCheck" className="text-slate-300 text-xs">
                    Set as high-priority career focus area
                  </label>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowSkillModal(false)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium"
                  >
                    Save Skill
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Resume Modal */}
        {showResumeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-semibold text-sm">Add Resume Version</h3>
                <button onClick={() => setShowResumeModal(false)} className="p-1 text-slate-400 hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleCreateResume} className="mt-4 space-y-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Version Name</label>
                  <input
                    type="text"
                    value={resumeVersion}
                    onChange={(e) => setResumeVersion(e.target.value)}
                    required
                    placeholder="e.g. Senior Backend / Distributed Systems Focus"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Target Role</label>
                  <input
                    type="text"
                    value={resumeRole}
                    onChange={(e) => setResumeRole(e.target.value)}
                    required
                    placeholder="e.g. Senior Full-Stack Engineer"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Key Highlights (one per line)</label>
                  <textarea
                    rows={3}
                    value={resumeHighlights}
                    onChange={(e) => setResumeHighlights(e.target.value)}
                    placeholder="Designed real-time collaborative state sync with CRDTs&#10;Decreased p99 response times by 40% with database indexing"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowResumeModal(false)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium"
                  >
                    Save Resume
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Interview Modal */}
        {showInterviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-semibold text-sm">Add Interview Prep Topic</h3>
                <button onClick={() => setShowInterviewModal(false)} className="p-1 text-slate-400 hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleCreateInterview} className="mt-4 space-y-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Topic</label>
                  <input
                    type="text"
                    value={interviewTopic}
                    onChange={(e) => setInterviewTopic(e.target.value)}
                    required
                    placeholder="e.g. Designing a Distributed Task Queue"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Category</label>
                    <select
                      value={interviewCategory}
                      onChange={(e) =>
                        setInterviewCategory(
                          e.target.value as "frontend" | "backend" | "system_design" | "behavioral"
                        )
                      }
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                    >
                      <option value="frontend">Frontend</option>
                      <option value="backend">Backend</option>
                      <option value="system_design">System Design</option>
                      <option value="behavioral">Behavioral</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Confidence (1-5)</label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={interviewScore}
                      onChange={(e) => setInterviewScore(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Questions (one per line)</label>
                  <textarea
                    rows={3}
                    value={interviewQuestions}
                    onChange={(e) => setInterviewQuestions(e.target.value)}
                    placeholder="How to guarantee at-least-once delivery?&#10;How to handle poison pill messages?"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowInterviewModal(false)}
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
              </form>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
