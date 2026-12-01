export type PriorityLevel = "low" | "medium" | "high" | "urgent";
export type StatusType = "not_started" | "in_progress" | "completed";
export type MilestoneStatus = "pending" | "completed";
export type JobStatus =
  | "Interested"
  | "Applied"
  | "Assessment"
  | "Interview"
  | "Selected"
  | "Rejected"
  | "Withdrawn";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string | null;
  current_role: string;
  target_role: string;
  streak_count: number;
  last_active_date?: string | null;
  total_study_minutes: number;
  created_at: string;
  updated_at: string;
}

export interface UserSettings {
  user_id: string;
  theme: "dark" | "light" | "system";
  roadmap_start_date: string;
  notifications_enabled: boolean;
  daily_target_minutes: number;
  created_at: string;
  updated_at: string;
}

export interface Roadmap {
  id: string;
  user_id: string;
  title: string;
  description?: string | null;
  start_date: string;
  current_day: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface RoadmapDay {
  id: string;
  roadmap_id: string;
  user_id: string;
  day_number: number;
  week_number?: number;
  target_date: string;
  title: string;
  subject: string;
  description?: string | null;
  practical_task?: string | null;
  expected_output?: string | null;
  planned_hours?: number | null;
  priority: "low" | "medium" | "high";
  status: StatusType;
  notes?: string | null;
  completed_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface WeeklyMilestone {
  id: string;
  roadmap_id: string;
  user_id: string;
  week_number: number;
  title: string;
  description?: string | null;
  status: MilestoneStatus;
  target_date?: string | null;
}

export interface Subject {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  category: string;
  color: string;
  icon?: string | null;
  description?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Topic {
  id: string;
  subject_id: string;
  user_id: string;
  title: string;
  description?: string | null;
  learning_goals: string[];
  estimated_minutes: number;
  actual_minutes: number;
  status: StatusType;
  notes?: string | null;
  subtopics?: Subtopic[];
  created_at: string;
  updated_at: string;
}

export interface Subtopic {
  id: string;
  topic_id: string;
  user_id: string;
  title: string;
  is_completed: boolean;
  created_at: string;
}

export interface LearningResource {
  id: string;
  user_id: string;
  subject_id?: string | null;
  topic_id?: string | null;
  title: string;
  type: "article" | "video" | "documentation" | "pdf" | "book" | "course" | "other";
  url?: string | null;
  notes?: string | null;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  subject_id?: string | null;
  subject_name?: string | null;
  title: string;
  description?: string | null;
  due_date: string;
  priority: PriorityLevel;
  status: "pending" | "completed";
  completed_at?: string | null;
  is_recurring: boolean;
  recurring_rule?: string | null;
  created_at: string;
  updated_at: string;
}

export interface TimetableEntry {
  id: string;
  user_id: string;
  subject_id?: string | null;
  subject_name?: string | null;
  day_of_week: number; // 0 = Sun, 1 = Mon ... 6 = Sat
  start_time: string; // HH:MM
  end_time: string;   // HH:MM
  title: string;
  activity_type: "study" | "practice" | "revision" | "break" | "interview_prep" | "other";
  notes?: string | null;
  color?: string;
  created_at: string;
  updated_at: string;
}

export interface StudySession {
  id: string;
  user_id: string;
  subject_id?: string | null;
  topic_id?: string | null;
  duration_minutes: number;
  session_date: string;
  notes?: string | null;
  created_at: string;
}

export interface ProgressLog {
  id: string;
  user_id: string;
  log_date: string;
  tasks_completed: number;
  study_minutes: number;
  roadmap_day_completed: boolean;
  notes?: string | null;
}

export interface CareerGoal {
  id: string;
  user_id: string;
  title: string;
  target_role?: string | null;
  target_date?: string | null;
  status: "in_progress" | "achieved" | "paused";
  metrics?: string | null;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserSkill {
  id: string;
  user_id: string;
  name: string;
  category: string;
  proficiency_level: "beginner" | "intermediate" | "advanced" | "expert";
  target_level: "intermediate" | "advanced" | "expert";
  is_focus_area: boolean;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface ResumeRecord {
  id: string;
  user_id: string;
  version_name: string;
  target_role: string;
  file_url?: string | null;
  notes?: string | null;
  key_highlights: string[];
  last_reviewed_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface InterviewPreparation {
  id: string;
  user_id: string;
  topic: string;
  category: "system_design" | "data_structures" | "behavioral" | "frontend" | "backend" | "devops" | "other";
  key_questions: string[];
  notes?: string | null;
  confidence_score: number; // 1 to 5
  last_practiced_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface JobApplication {
  id: string;
  user_id: string;
  company: string;
  role: string;
  job_description_url?: string | null;
  application_date: string;
  status: JobStatus;
  salary_range?: string | null;
  location?: string | null;
  interview_date?: string | null;
  interview_rounds: number;
  follow_up_date?: string | null;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface AppNotification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "reminder";
  is_read: boolean;
  link?: string | null;
  created_at: string;
}
