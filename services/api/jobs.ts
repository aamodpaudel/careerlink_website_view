import { JobsResponse, Job } from "@/types/jobs";

const JOBS_URL = "https://gps.careerlink.ai/api/v1/jobs/?view_all=true&page=1&page_size=9&job_status=approved&current_org=1496";

export async function fetchJobs(): Promise<JobsResponse> {
  try {
    const response = await fetch(JOBS_URL, {
      cache: "no-store", // Always fetch fresh data
    });

    if (!response.ok) {
      throw new Error("Failed to fetch jobs");
    }

    const data: JobsResponse = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    throw error;
  }
}

export async function fetchJobBySlug(slug: string): Promise<Job | null> {
  try {
    const response = await fetchJobs();
    const job = response.data.find((job) => job.slug === slug);
    return job || null;
  } catch (error) {
    console.error("Error fetching job by slug:", error);
    return null;
  }
}
