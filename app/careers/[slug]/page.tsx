import { fetchJobBySlug } from "@/services/api/jobs";
import { notFound } from "next/navigation";
import {
  MapPin,
  Calendar,
  Briefcase,
  Clock,
  Building2,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COMMUNITY_URL } from "@/consts";

interface JobDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function JobDetailsPage({ params }: JobDetailsPageProps) {
  const { slug } = await params;
  const job = await fetchJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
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

  const isApplicationOpen = () => {
    const now = new Date();
    const openDate = new Date(job.application_open_date);
    const closeDate = new Date(job.application_close_date);
    return now >= openDate && now <= closeDate;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <Link
            href="/careers"
            className="inline-flex items-center text-pink-600 hover:text-pink-700 font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Careers
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Job Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
                        {job.title}
                      </CardTitle>
                      <div className="flex items-center text-gray-600 mb-2">
                        <Building2 className="h-5 w-5 mr-2 text-pink-600" />
                        <span className="text-lg font-medium">
                          {job.group.name}
                        </span>
                      </div>
                    </div>
                    {job.is_featured && (
                      <Badge className="bg-pink-100 text-pink-600 hover:bg-pink-200">
                        Featured
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-pink-600" />
                      <span>{job.address}</span>
                    </div>
                    <div className="flex items-center">
                      <Briefcase className="h-4 w-4 mr-2 text-pink-600" />
                      <span>{getJobTypeLabel(job.job_type)}</span>
                      <span className="mx-2">•</span>
                      <span>{getLocationLabel(job.job_location)}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-pink-600" />
                      <span>Posted {formatDate(job.created_at)}</span>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Job Description */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    Job Description
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className="prose prose-pink max-w-none"
                    dangerouslySetInnerHTML={{ __html: job.description }}
                  />
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className="prose prose-pink max-w-none"
                    dangerouslySetInnerHTML={{ __html: job.requirements }}
                  />
                </CardContent>
              </Card>

              {/* Skills */}
              {job.skills_detailed && job.skills_detailed.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-gray-900">
                      Required Skills
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {job.skills_detailed.map((skill) => (
                        <Badge
                          key={skill.id}
                          variant="outline"
                          className="border-pink-300 text-gray-700 px-3 py-1"
                        >
                          {skill.name}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                {/* Application Status Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-gray-900">
                      Application Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        Application Deadline
                      </p>
                      <div className="flex items-center text-gray-900 font-medium">
                        <Calendar className="h-4 w-4 mr-2 text-pink-600" />
                        {formatDate(job.application_close_date)}
                      </div>
                    </div>

                    {isApplicationOpen() ? (
                      <div className="pt-4">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                          <p className="text-sm text-green-800 font-medium">
                            ✓ Applications are open
                          </p>
                        </div>
                        <Link href={`${COMMUNITY_URL}/job/${job.slug}`} target="_blank">
                          <Button className="w-full bg-pink-600 hover:bg-pink-700 text-white">
                            Apply Now
                          </Button>
                        </Link>
                      </div>
                    ) : (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="text-sm text-red-800 font-medium">
                          Applications closed
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Company Info Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-gray-900">
                      About the Organization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="font-medium text-gray-900">
                      {job.group.name}
                    </p>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {job.group.country}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
