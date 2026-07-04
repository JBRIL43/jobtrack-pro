import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { ApplicationsList } from "@/components/applications/applications-list";

async function getApplications(userId: string) {
  return prisma.application.findMany({
    where: { userId },
    include: {
      company: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export default async function ApplicationsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const applications = await getApplications(session.user.id);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Applications</h1>
          <p className="text-muted-foreground">
            {applications.length} applications tracked
          </p>
        </div>
        <Button asChild>
          <Link href="/applications/new" className="gap-2">
            <PlusCircle className="h-4 w-4" />
            Add Application
          </Link>
        </Button>
      </div>

      <ApplicationsList applications={applications} />
    </div>
  );
}