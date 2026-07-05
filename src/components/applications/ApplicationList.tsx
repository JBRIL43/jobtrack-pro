"use client";

import { Application, Company } from "@prisma/client";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface ApplicationWithCompany extends Application {
  company: Company;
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

export function ApplicationsList({ applications }: { applications: ApplicationWithCompany[] }) {
  if (applications.length === 0) {
    return (
      <div className="text-center py-12 border rounded-lg bg-muted/20">
        <p className="text-muted-foreground">No applications yet</p>
        <p className="text-sm text-muted-foreground mt-1">
          Start tracking your job search by adding your first application
        </p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Job Title</TableHead>
          <TableHead>Company</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Applied Date</TableHead>
          <TableHead>Location</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {applications.map((app) => (
          <Link href={`/applications/${app.id}`} key={app.id}>
            <TableRow className="cursor-pointer hover:bg-muted/50">
              <TableCell className="font-medium">{app.jobTitle}</TableCell>
              <TableCell>{app.company.name}</TableCell>
              <TableCell>
                <Badge className={statusColors[app.currentStatus] || "bg-gray-500"}>
                  {statusLabels[app.currentStatus] || app.currentStatus}
                </Badge>
              </TableCell>
              <TableCell>
                {format(new Date(app.applicationDate), "MMM d, yyyy")}
              </TableCell>
              <TableCell>{app.location || "-"}</TableCell>
            </TableRow>
          </Link>
        ))}
      </TableBody>
    </Table>
  );
}