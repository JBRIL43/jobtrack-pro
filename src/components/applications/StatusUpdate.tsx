"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ApplicationStatus } from "@prisma/client";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const statusOptions: { value: ApplicationStatus; label: string }[] = [
  { value: "WISHLIST", label: "Wishlist" },
  { value: "SAVED", label: "Saved" },
  { value: "PREPARING_APPLICATION", label: "Preparing Application" },
  { value: "READY_TO_APPLY", label: "Ready to Apply" },
  { value: "APPLIED", label: "Applied" },
  { value: "APPLICATION_RECEIVED", label: "Application Received" },
  { value: "UNDER_REVIEW", label: "Under Review" },
  { value: "RESUME_VIEWED", label: "Resume Viewed" },
  { value: "SHORTLISTED", label: "Shortlisted" },
  { value: "RECRUITER_CONTACTED", label: "Recruiter Contacted" },
  { value: "ONLINE_ASSESSMENT", label: "Online Assessment" },
  { value: "TECHNICAL_ASSESSMENT", label: "Technical Assessment" },
  { value: "HR_INTERVIEW", label: "HR Interview" },
  { value: "TECHNICAL_INTERVIEW", label: "Technical Interview" },
  { value: "FINAL_INTERVIEW", label: "Final Interview" },
  { value: "WAITING_FOR_DECISION", label: "Waiting for Decision" },
  { value: "OFFER_RECEIVED", label: "Offer Received" },
  { value: "OFFER_ACCEPTED", label: "Offer Accepted" },
  { value: "OFFER_DECLINED", label: "Offer Declined" },
  { value: "HIRED", label: "Hired" },
  { value: "REJECTED", label: "Rejected" },
  { value: "WITHDRAWN", label: "Withdrawn" },
  { value: "GHOSTED", label: "Ghosted" },
  { value: "EXPIRED", label: "Expired" },
];

export function StatusUpdate({
  applicationId,
  currentStatus,
}: {
  applicationId: string;
  currentStatus: ApplicationStatus;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<ApplicationStatus>(currentStatus);
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch(`/api/applications/${applicationId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to update status");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Update Status</CardTitle>
        <CardDescription>Track your application progress</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Select
            value={status}
            onValueChange={(value) => setStatus(value as ApplicationStatus)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Textarea
            placeholder="Add notes about this status change (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Updating..." : "Update Status"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}