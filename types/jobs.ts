export interface Skill {
  id: number;
  created_at: string;
  modified_at: string;
  is_active: boolean;
  name: string;
  description: string | null;
  topic_type: string;
  professional_field: null;
  level: number;
  is_verified: boolean;
  root: null;
  parent: null;
  group: number;
  topic_area: null;
}

export interface Group {
  id: number;
  name: string;
  country: string;
  image: string | null;
  name_slug: string;
}

export interface Question {
  id: string;
  type: "text" | "textarea" | "file" | "radio" | "checkbox";
  label: string;
  options: string[];
  required: boolean;
  max?: number;
  min?: number;
  step?: number;
}

export interface Job {
  id: number;
  skills_detailed: Skill[];
  group: Group;
  is_administrator: boolean;
  is_bookmarked: boolean;
  status: string | null;
  pending_members_count: number;
  accepted_members_count: number | null;
  rejected_members_count: number | null;
  shortlisted_members_count: number | null;
  created_at: string;
  modified_at: string;
  is_active: boolean;
  title: string;
  description: string;
  requirements: string;
  career_stages: number[];
  countries: string[];
  application_open_date: string;
  application_close_date: string;
  job_type: "internship" | "full_time" | "part_time" | "contract";
  job_location: "remote" | "hybrid" | "onsite";
  address: string;
  last_indexed_at: string;
  slug: string;
  is_featured: boolean;
  job_status: "approved" | "pending" | "rejected";
  extra_info: {
    questions: Question[];
  };
  skills: number[];
}

export interface JobsResponse {
  success: boolean;
  data: Job[];
  error: null | string;
  message: null | string;
  pagination: {
    count: number;
    next: string | null;
    previous: string | null;
  };
}
