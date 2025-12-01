import { Job } from "@/types/jobs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Briefcase, Clock } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getJobTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      internship: "Internship",
      full_time: "Full Time",
      part_time: "Part Time",
      contract: "Contract",
    };
    return labels[type] || type;
  };

  const getLocationLabel = (location: string) => {
    const labels: Record<string, string> = {
      remote: "Remote",
      hybrid: "Hybrid",
      onsite: "On-site",
    };
    return labels[location] || location;
  };

  // Strip HTML tags from description for preview
  const getPlainTextPreview = (html: string, maxLength: number = 150) => {
    const text = html.replace(/<[^>]*>/g, "");
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 border-gray-200">
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <CardTitle className="text-xl font-bold text-gray-900 line-clamp-2">
            {job.title}
          </CardTitle>
          {job.is_featured && (
            <Badge className="bg-pink-100 text-pink-600 hover:bg-pink-200 shrink-0">
              Featured
            </Badge>
          )}
        </div>
        <p className="text-sm font-medium text-gray-700">{job.group.name}</p>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
          {getPlainTextPreview(job.description)}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-pink-600" />
            <span>{job.address}</span>
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <Briefcase className="h-4 w-4 mr-2 text-pink-600" />
            <span>{getJobTypeLabel(job.job_type)}</span>
            <span className="mx-2">•</span>
            <span>{getLocationLabel(job.job_location)}</span>
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2 text-pink-600" />
            <span>Apply by {formatDate(job.application_close_date)}</span>
          </div>
        </div>

        {job.skills_detailed && job.skills_detailed.length > 0 && (
          <div className="mb-4">
            <p className="text-xs font-semibold text-gray-700 mb-2">
              Required Skills:
            </p>
            <div className="flex flex-wrap gap-2">
              {job.skills_detailed.slice(0, 3).map((skill) => (
                <Badge
                  key={skill.id}
                  variant="outline"
                  className="text-xs border-pink-300 text-gray-700"
                >
                  {skill.name}
                </Badge>
              ))}
              {job.skills_detailed.length > 3 && (
                <Badge
                  variant="outline"
                  className="text-xs border-gray-300 text-gray-600"
                >
                  +{job.skills_detailed.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        )}

        <div className="mt-auto pt-4">
          <Link href={`/careers/${job.slug}`} className="block">
            <Button className="w-full bg-pink-600 hover:bg-pink-700 text-white">
              View Details & Apply
            </Button>
          </Link>
        </div>

        <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
          <div className="flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            <span>Posted {formatDate(job.created_at)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
