"use client";

import React, { useState, useMemo } from "react";
import {
  Briefcase,
  Plus,
  Search,
  Filter,
  ExternalLink,
  Calendar,
  DollarSign,
  MapPin,
  Clock,
  Trash2,
  Edit2,
  Table as TableIcon,
  LayoutGrid,
  ChevronRight,
  CheckCircle,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useStore } from "@/lib/store-context";
import { JobApplication, JobStatus } from "@/types/database";
import { cn, formatDate } from "@/lib/utils";

const ALL_STATUSES: JobStatus[] = [
  "Interested",
  "Applied",
  "Assessment",
  "Interview",
  "Selected",
  "Rejected",
  "Withdrawn",
];

export default function JobTrackerPage() {
  const { jobApplications, addJobApplication, updateJobApplication, deleteJobApplication } = useStore();

  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  // Create Job Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState<JobApplication | null>(null);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<JobStatus>("Applied");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("Remote");
  const [jdUrl, setJdUrl] = useState("");
  const [appDate, setAppDate] = useState("2026-11-28");
  const [interviewDate, setInterviewDate] = useState("");
  const [interviewRounds, setInterviewRounds] = useState(0);
  const [followUpDate, setFollowUpDate] = useState("");
  const [notes, setNotes] = useState("");

  const filteredJobs = useMemo(() => {
    return jobApplications.filter((job) => {
      const matchSearch =
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (job.location && job.location.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchStatus = filterStatus === "all" || job.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [jobApplications, searchQuery, filterStatus]);

  const openCreateModal = () => {
    setEditingJob(null);
    setCompany("");
    setRole("");
    setStatus("Applied");
    setSalary("");
    setLocation("Remote");
    setJdUrl("");
    setAppDate(new Date().toISOString().split("T")[0]);
    setInterviewDate("");
    setInterviewRounds(0);
    setFollowUpDate("");
    setNotes("");
    setShowModal(true);
  };

  const openEditModal = (job: JobApplication) => {
    setEditingJob(job);
    setCompany(job.company);
    setRole(job.role);
    setStatus(job.status);
    setSalary(job.salary_range || "");
    setLocation(job.location || "Remote");
    setJdUrl(job.job_description_url || "");
    setAppDate(job.application_date);
    setInterviewDate(job.interview_date ? job.interview_date.split("T")[0] : "");
    setInterviewRounds(job.interview_rounds);
    setFollowUpDate(job.follow_up_date || "");
    setNotes(job.notes || "");
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;

    if (editingJob) {
      updateJobApplication(editingJob.id, {
        company: company.trim(),
        role: role.trim(),
        status,
        salary_range: salary.trim() || null,
        location: location.trim() || null,
        job_description_url: jdUrl.trim() || null,
        application_date: appDate,
        interview_date: interviewDate ? `${interviewDate}T12:00:00Z` : null,
        interview_rounds: Number(interviewRounds),
        follow_up_date: followUpDate || null,
        notes: notes.trim() || null,
      });
    } else {
      addJobApplication({
        company: company.trim(),
        role: role.trim(),
        status,
        salary_range: salary.trim() || null,
        location: location.trim() || null,
        job_description_url: jdUrl.trim() || null,
        application_date: appDate,
        interview_date: interviewDate ? `${interviewDate}T12:00:00Z` : null,
        interview_rounds: Number(interviewRounds),
        follow_up_date: followUpDate || null,
        notes: notes.trim() || null,
      });
    }
    setShowModal(false);
  };

  const getStatusBadge = (jobStatus: JobStatus) => {
    switch (jobStatus) {
      case "Selected":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      case "Interview":
        return "bg-purple-500/10 text-purple-400 border-purple-500/30";
      case "Assessment":
        return "bg-amber-500/10 text-amber-400 border-amber-500/30";
      case "Applied":
        return "bg-blue-500/10 text-blue-400 border-blue-500/30";
      case "Interested":
        return "bg-slate-500/10 text-slate-400 border-slate-500/30";
      case "Rejected":
        return "bg-red-500/10 text-red-400 border-red-500/30";
      case "Withdrawn":
        return "bg-zinc-500/10 text-zinc-400 border-zinc-500/30";
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-blue-500" />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Job Application Tracker
              </h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              End-to-end management of engineering job applications, interviews, and compensation offers.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-medium">
              <button
                onClick={() => setViewMode("card")}
                className={cn(
                  "p-1.5 rounded-md transition-colors",
                  viewMode === "card"
                    ? "bg-white dark:bg-slate-900 text-blue-500 shadow-sm"
                    : "text-slate-400 hover:text-white"
                )}
                title="Card View"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={cn(
                  "p-1.5 rounded-md transition-colors",
                  viewMode === "table"
                    ? "bg-white dark:bg-slate-900 text-blue-500 shadow-sm"
                    : "text-slate-400 hover:text-white"
                )}
                title="Table View"
              >
                <TableIcon className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={openCreateModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-sm transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Application</span>
            </button>
          </div>
        </div>

        {/* Toolbar: Search & Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs font-medium">
            <button
              onClick={() => setFilterStatus("all")}
              className={cn(
                "px-3 py-1.5 rounded-lg shrink-0 transition-colors",
                filterStatus === "all"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800/80 text-slate-400 hover:text-white"
              )}
            >
              All ({jobApplications.length})
            </button>
            {ALL_STATUSES.map((st) => {
              const count = jobApplications.filter((j) => j.status === st).length;
              if (count === 0 && st !== "Applied" && st !== "Interview") return null;
              return (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg shrink-0 transition-colors",
                    filterStatus === st
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-400 hover:text-white"
                  )}
                >
                  {st} ({count})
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
              placeholder="Search company or role..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* View Mode: Card View */}
        {viewMode === "card" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredJobs.length === 0 ? (
              <div className="col-span-full text-center py-16 text-slate-400 text-xs rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
                No job applications found matching your criteria.
              </div>
            ) : (
              filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm text-xs flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-700 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                      <span className="font-semibold text-base text-slate-900 dark:text-white">
                        {job.company}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] px-2 py-0.5 rounded-full font-medium border capitalize",
                          getStatusBadge(job.status)
                        )}
                      >
                        {job.status}
                      </span>
                    </div>

                    <h4 className="font-medium text-slate-700 dark:text-slate-300 text-xs">
                      {job.role}
                    </h4>

                    <div className="mt-3 space-y-1.5 text-slate-500 dark:text-slate-400 text-[11px]">
                      {job.salary_range && (
                        <div className="flex items-center gap-1.5">
                          <DollarSign className="h-3 w-3 text-emerald-500" />
                          <span>{job.salary_range}</span>
                        </div>
                      )}
                      {job.location && (
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-3 w-3 text-blue-500" />
                          <span>{job.location}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-slate-400" />
                        <span>Applied: {formatDate(job.application_date)}</span>
                      </div>
                      {job.interview_date && (
                        <div className="flex items-center gap-1.5 font-medium text-purple-400">
                          <Clock className="h-3 w-3" />
                          <span>Interview: {formatDate(job.interview_date)}</span>
                        </div>
                      )}
                    </div>

                    {job.notes && (
                      <p className="mt-3 text-[11px] text-slate-400 italic bg-slate-50 dark:bg-slate-900/60 p-2 rounded">
                        {job.notes}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(job)}
                        className="text-[11px] text-blue-500 hover:underline"
                      >
                        Edit Details
                      </button>
                      {job.job_description_url && (
                        <a
                          href={job.job_description_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>Job Link</span>
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => deleteJobApplication(job.id)}
                      className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-400"
                      title="Delete Application"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* View Mode: Table View */}
        {viewMode === "table" && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden text-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-900/80 text-slate-500 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="p-3">Company</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Compensation</th>
                    <th className="p-3">Location</th>
                    <th className="p-3">Applied</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {filteredJobs.map((job) => (
                    <tr key={job.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/40">
                      <td className="p-3 font-semibold text-slate-900 dark:text-white">
                        {job.company}
                      </td>
                      <td className="p-3 text-slate-700 dark:text-slate-300">{job.role}</td>
                      <td className="p-3">
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded-full text-[10px] font-medium border",
                            getStatusBadge(job.status)
                          )}
                        >
                          {job.status}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400">{job.salary_range || "-"}</td>
                      <td className="p-3 text-slate-400">{job.location || "-"}</td>
                      <td className="p-3 text-slate-400">{formatDate(job.application_date)}</td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(job)}
                            className="p-1 text-slate-400 hover:text-white"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => deleteJobApplication(job.id)}
                            className="p-1 text-slate-400 hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Create / Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-semibold text-sm">
                  {editingJob ? "Edit Job Application" : "New Job Application"}
                </h3>
                <button onClick={() => setShowModal(false)} className="p-1 text-slate-400 hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Company</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      required
                      placeholder="e.g. OpenAI"
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Role</label>
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      required
                      placeholder="e.g. Senior Backend Engineer"
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as JobStatus)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                    >
                      {ALL_STATUSES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Salary Range</label>
                    <input
                      type="text"
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                      placeholder="$190k - $220k"
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Location</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Remote / SF"
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Application Date</label>
                    <input
                      type="date"
                      value={appDate}
                      onChange={(e) => setAppDate(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Interview Date (if scheduled)</label>
                    <input
                      type="date"
                      value={interviewDate}
                      onChange={(e) => setInterviewDate(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Job Description Link</label>
                  <input
                    type="url"
                    value={jdUrl}
                    onChange={(e) => setJdUrl(e.target.value)}
                    placeholder="https://company.com/careers/job-id"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Notes / Interview Debrief</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Interview feedback, referral contacts, or offer details..."
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium"
                  >
                    {editingJob ? "Save Updates" : "Create Application"}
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
