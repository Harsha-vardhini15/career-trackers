"use client";

import React, { useState } from "react";
import { X, CheckSquare, Briefcase, Calendar, Clock } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { JobStatus, PriorityLevel } from "@/types/database";

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuickAddModal({ isOpen, onClose }: QuickAddModalProps) {
  const [tab, setTab] = useState<"task" | "job" | "schedule" | "study">("task");
  const { addTask, addJobApplication, addTimetableEntry, logStudySession, subjects } = useStore();

  // Task form state
  const [taskTitle, setTaskTitle] = useState("");
  const [taskSubjectId, setTaskSubjectId] = useState("");
  const [taskPriority, setTaskPriority] = useState<PriorityLevel>("medium");
  const [taskDueDate, setTaskDueDate] = useState("2026-11-28");

  // Job form state
  const [jobCompany, setJobCompany] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [jobStatus, setJobStatus] = useState<JobStatus>("Applied");
  const [jobSalary, setJobSalary] = useState("");
  const [jobLocation, setJobLocation] = useState("Remote");

  // Schedule form state
  const [scheduleTitle, setScheduleTitle] = useState("");
  const [scheduleDay, setScheduleDay] = useState(1);
  const [scheduleStart, setScheduleStart] = useState("09:00");
  const [scheduleEnd, setScheduleEnd] = useState("10:30");
  const [scheduleType, setScheduleType] = useState<"study" | "practice" | "revision" | "break" | "interview_prep">("study");

  // Study log state
  const [studyMinutes, setStudyMinutes] = useState(60);
  const [studyNotes, setStudyNotes] = useState("");

  if (!isOpen) return null;

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    const selectedSubj = subjects.find((s) => s.id === taskSubjectId);
    addTask({
      title: taskTitle.trim(),
      subject_id: taskSubjectId || null,
      subject_name: selectedSubj?.name || null,
      due_date: taskDueDate,
      priority: taskPriority,
      status: "pending",
      is_recurring: false,
    });
    setTaskTitle("");
    onClose();
  };

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobCompany.trim() || !jobRole.trim()) return;
    addJobApplication({
      company: jobCompany.trim(),
      role: jobRole.trim(),
      status: jobStatus,
      salary_range: jobSalary.trim() || undefined,
      location: jobLocation.trim() || undefined,
      application_date: new Date().toISOString().split("T")[0],
      interview_rounds: jobStatus === "Interview" ? 1 : 0,
    });
    setJobCompany("");
    setJobRole("");
    onClose();
  };

  const handleCreateSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scheduleTitle.trim()) return;
    addTimetableEntry({
      title: scheduleTitle.trim(),
      day_of_week: Number(scheduleDay),
      start_time: scheduleStart,
      end_time: scheduleEnd,
      activity_type: scheduleType,
    });
    setScheduleTitle("");
    onClose();
  };

  const handleLogStudy = (e: React.FormEvent) => {
    e.preventDefault();
    if (studyMinutes <= 0) return;
    logStudySession(Number(studyMinutes), studyNotes.trim() || undefined);
    setStudyNotes("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-base font-semibold">Quick Create</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-4 gap-1 p-1 my-4 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-xs font-medium">
          <button
            onClick={() => setTab("task")}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
              tab === "task"
                ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <CheckSquare className="h-3.5 w-3.5" />
            <span>Task</span>
          </button>
          <button
            onClick={() => setTab("job")}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
              tab === "job"
                ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>Job</span>
          </button>
          <button
            onClick={() => setTab("schedule")}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
              tab === "schedule"
                ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Schedule</span>
          </button>
          <button
            onClick={() => setTab("study")}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
              tab === "study"
                ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>Log Study</span>
          </button>
        </div>

        {/* Tab 1: Task */}
        {tab === "task" && (
          <form onSubmit={handleCreateTask} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Task Title</label>
              <input
                type="text"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="e.g. Implement resilient cache retry policy"
                required
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Subject Category</label>
                <select
                  value={taskSubjectId}
                  onChange={(e) => setTaskSubjectId(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">General</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Priority</label>
                <select
                  value={taskPriority}
                  onChange={(e) => setTaskPriority(e.target.value as PriorityLevel)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Due Date</label>
              <input
                type="date"
                value={taskDueDate}
                onChange={(e) => setTaskDueDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 shadow-sm"
              >
                Save Task
              </button>
            </div>
          </form>
        )}

        {/* Tab 2: Job */}
        {tab === "job" && (
          <form onSubmit={handleCreateJob} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Company Name</label>
                <input
                  type="text"
                  value={jobCompany}
                  onChange={(e) => setJobCompany(e.target.value)}
                  placeholder="e.g. Figma, Stripe, OpenAI"
                  required
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Role</label>
                <input
                  type="text"
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  placeholder="e.g. Senior Frontend Engineer"
                  required
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Status</label>
                <select
                  value={jobStatus}
                  onChange={(e) => setJobStatus(e.target.value as JobStatus)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Interested">Interested</option>
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Withdrawn">Withdrawn</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Salary Range</label>
                <input
                  type="text"
                  value={jobSalary}
                  onChange={(e) => setJobSalary(e.target.value)}
                  placeholder="$180k - $220k"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Location</label>
                <input
                  type="text"
                  value={jobLocation}
                  onChange={(e) => setJobLocation(e.target.value)}
                  placeholder="Remote / SF"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 shadow-sm"
              >
                Add Application
              </button>
            </div>
          </form>
        )}

        {/* Tab 3: Schedule */}
        {tab === "schedule" && (
          <form onSubmit={handleCreateSchedule} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Session Title</label>
              <input
                type="text"
                value={scheduleTitle}
                onChange={(e) => setScheduleTitle(e.target.value)}
                placeholder="e.g. Distributed Consensus Algorithms Study"
                required
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Day of Week</label>
                <select
                  value={scheduleDay}
                  onChange={(e) => setScheduleDay(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={1}>Monday</option>
                  <option value={2}>Tuesday</option>
                  <option value={3}>Wednesday</option>
                  <option value={4}>Thursday</option>
                  <option value={5}>Friday</option>
                  <option value={6}>Saturday</option>
                  <option value={0}>Sunday</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Activity Type</label>
                <select
                  value={scheduleType}
                  onChange={(e) =>
                    setScheduleType(
                      e.target.value as
                        | "study"
                        | "practice"
                        | "revision"
                        | "break"
                        | "interview_prep"
                    )
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="study">Deep Study</option>
                  <option value="practice">Hands-on Practice</option>
                  <option value="revision">Review & Revision</option>
                  <option value="interview_prep">Interview Prep</option>
                  <option value="break">Break / Wellness</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Start Time</label>
                <input
                  type="time"
                  value={scheduleStart}
                  onChange={(e) => setScheduleStart(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">End Time</label>
                <input
                  type="time"
                  value={scheduleEnd}
                  onChange={(e) => setScheduleEnd(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 shadow-sm"
              >
                Add Time Block
              </button>
            </div>
          </form>
        )}

        {/* Tab 4: Study Log */}
        {tab === "study" && (
          <form onSubmit={handleLogStudy} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Duration (Minutes)</label>
              <input
                type="number"
                min="15"
                max="600"
                step="15"
                value={studyMinutes}
                onChange={(e) => setStudyMinutes(Number(e.target.value))}
                required
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-600 dark:text-slate-300 mb-1 font-medium">Study Focus / Notes</label>
              <textarea
                value={studyNotes}
                onChange={(e) => setStudyNotes(e.target.value)}
                placeholder="Key takeaways, concepts mastered, or bottlenecks encountered..."
                rows={3}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-500 shadow-sm"
              >
                Log Study Session
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
