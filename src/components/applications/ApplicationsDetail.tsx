"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Application, Company, StatusHistory, Event, Interaction, ResumeVersion, CoverLetterVersion } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Edit, Trash2, Calendar, MapPin, DollarSign, Link as LinkIcon, FileText } from "lucide-react";
import { format } from "date-fns";
import { StatusUpdate } from "./StatusUpdate";

interface ApplicationWithRelations extends Application {
  company: Company;
  statusHistory: StatusHistory[];
  events: Event[];
  interactions: Interaction[];
  resumeVersion: ResumeVersion | null;
  coverLetterVersion: CoverLetterVersion | null;
}

const statusColors: Record<string, string> = {
  WISHLIST: "bg-gray-200 text-gray-700",
  SAVED: "bg-gray-200 text-gray-700",
  PREPARING_APPLICATION: "bg-blue-100 text-blue-700",
  READY_TO_APPLY: "bg-blue-100 text-blue-700",
  APPLIED: "bg-blue-500 text-white",
  APPLICATION_RECEIVED: "bg-blue-500 text-white",
  UNDER_REVIEW: "bg-yellow-500 text-white",
  RESUME_VIEWED: "bg-yellow-500 text-white",
  SHORTLISTED: "bg-green-500 text-white",
  RECRUITER_CONTACTED: "bg-purple-500 text-white",
  ONLINE_ASSESSMENT: "bg-purple-500 text-white",
  TECHNICAL_ASSESSMENT: "bg-purple-500 text-white",
  HR_INTERVIEW: "bg-pink-500 text-white",
  TECHNICAL_INTERVIEW: "bg-pink-500 text-white",
  FINAL_INTERVIEW: "bg-pink-500 text-white",
  WAITING_FOR_DECISION: "bg-orange-500 text-white",
  OFFER_RECEIVED: "bg-green-600 text-white",
  OFFER_ACCEPTED: "bg-green-700 text-white",
  OFFER_DECLINED: "bg-gray-500 text-white",
  HIRED: "bg-green-700 text-white",
  REJECTED: "bg-red-500 text-white",
  WITHDRAWN: "bg-gray-500 text-white",
  GHOSTED: "bg-gray-400 text-white",
  EXPIRED: "bg-gray-400 text-white",
};

const statusLabels: Record<string, string> = {
  WISHLIST: "Wishlist",
  SAVED: "Saved",
  PREPARING_APPLICATION: "Preparing",
  READY_TO_APPLY: "Ready",
  APPLIED: "Applied",
  APPLICATION_RECEIVED: "Received",
  UNDER_REVIEW: "Under Review",
  RESUME_VIEWED: "Resume Viewed",
  SHORTLISTED: "Shortlisted",
  RECRUITER_CONTACTED: "Recruiter Contact",
  ONLINE_ASSESSMENT: "Online Assessment",
  TECHNICAL_ASSESSMENT: "Tech Assessment",
  HR_INTERVIEW: "HR Interview",
  TECHNICAL_INTERVIEW: "Tech Interview",
  FINAL_INTERVIEW: "Final Interview",
  WAITING_FOR_DECISION: "Waiting",
  OFFER_RECEIVED: "Offer Received",
  OFFER_ACCEPTED: "Offer Accepted",
  OFFER_DECLINED: "Offer Declined",
  HIRED: "Hired! 🎉",
  REJECTED: "Rejected",
  WITHDRAWN: "Withdrawn",
  GHOSTED: "Ghosted",
  EXPIRED: "Expired",
};

export function ApplicationDetail({ application }: { application: ApplicationWithRelations }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this application?")) return;

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/applications/${application.id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete");

      router.push("/applications");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to delete application");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/applications">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">{application.jobTitle}</h1>
            <p className="text-muted-foreground">{application.company.name}</p>
          </div>
          <Badge className={statusColors[application.currentStatus]}>
            {statusLabels[application.currentStatus] || application.currentStatus}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Link href={`/applications/${application.id}/edit`}>
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </Link>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>

      {/* Status Update */}
      <StatusUpdate applicationId={application.id} currentStatus={application.currentStatus} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Details Card */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Application Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Applied Date</p>
                <p className="font-medium">
                  {format(new Date(application.applicationDate), "MMMM d, yyyy")}
                </p>
              </div>
              {application.location && (
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {application.location}
                  </p>
                </div>
              )}
              {application.salaryRangeMin && application.salaryRangeMax && (
                <div>
                  <p className="text-sm text-muted-foreground">Salary Range</p>
                  <p className="font-medium flex items-center gap-1">
                    <DollarSign className="h-3 w-3" />
                    ${application.salaryRangeMin.toLocaleString()} - ${application.salaryRangeMax.toLocaleString()}
                  </p>
                </div>
              )}
              {application.remoteStatus && (
                <div>
                  <p className="text-sm text-muted-foreground">Remote Status</p>
                  <p className="font-medium capitalize">
                    {application.remoteStatus.toLowerCase()}
                  </p>
                </div>
              )}
              {application.sourcePlatform && (
                <div>
                  <p className="text-sm text-muted-foreground">Source</p>
                  <p className="font-medium">{application.sourcePlatform}</p>
                </div>
              )}
              {application.jobUrl && (
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground">Job Posting</p>
                  <a
                    href={application.jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary hover:underline flex items-center gap-1"
                  >
                    <LinkIcon className="h-3 w-3" />
                    View Original Posting
                  </a>
                </div>
              )}
            </div>

            {application.notes && (
              <div>
                <p className="text-sm text-muted-foreground">Notes</p>
                <p className="whitespace-pre-wrap">{application.notes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Status History Card */}
        <Card>
          <CardHeader>
            <CardTitle>Status History</CardTitle>
            <CardDescription>Timeline of your application progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {application.statusHistory.length === 0 ? (
                <p className="text-sm text-muted-foreground">No status history yet</p>
              ) : (
                application.statusHistory.map((history) => (
                  <div key={history.id} className="flex items-start gap-3">
                    <div className="mt-1">
                      <Badge className={statusColors[history.status]}>
                        {statusLabels[history.status] || history.status}
                      </Badge>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(history.changedAt), "MMM d, yyyy h:mm a")}
                      </p>
                      {history.notes && (
                        <p className="text-sm text-muted-foreground">{history.notes}</p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}