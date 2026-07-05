import { getServerSession } from "next-auth";
import { redirect, notFound } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ApplicationDetail } from "@/components/applications/ApplicationsDetail";

async function getApplication(id: string, userId: string) {
  return prisma.application.findFirst({
    where: {
      id,
      userId,
    },
    include: {
      company: true,
      statusHistory: {
        orderBy: { changedAt: "desc" },
      },
      events: {
        orderBy: { scheduledDate: "asc" },
      },
      interactions: {
        orderBy: { date: "desc" },
      },
      resumeVersion: true,
      coverLetterVersion: true,
    },
  });
}

export default async function ApplicationDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const userId = (session.user as { id: string }).id;
  const application = await getApplication(params.id, userId);

  if (!application) {
    notFound();
  }

  return (
    <div>
      <ApplicationDetail application={application} />
    </div>
  );
}