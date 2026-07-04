import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Briefcase, 
  CalendarCheck, 
  CheckCircle2, 
  XCircle,
  TrendingUp,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

async function getStats(userId: string) {
  const total = await prisma.application.count({
    where: { userId },
  });

  const active = await prisma.application.count({
    where: { 
      userId,
      isActive: true,
      isArchived: false,
      currentStatus: {
        notIn: ["REJECTED", "WITHDRAWN", "GHOSTED", "EXPIRED", "HIRED"]
      }
    },
  });

  const interviews = await prisma.application.count({
    where: {
      userId,
      currentStatus: {
        in: ["HR_INTERVIEW", "TECHNICAL_INTERVIEW", "FINAL_INTERVIEW"]
      }
    },
  });

  const offers = await prisma.application.count({
    where: {
      userId,
      currentStatus: {
        in: ["OFFER_RECEIVED", "OFFER_ACCEPTED", "HIRED"]
      }
    },
  });

  const rejected = await prisma.application.count({
    where: {
      userId,
      currentStatus: "REJECTED",
    },
  });

  return { total, active, interviews, offers, rejected };
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const stats = await getStats(session.user.id);

  const metrics = [
    {
      title: "Total Applications",
      value: stats.total,
      description: "All time",
      icon: Briefcase,
      color: "text-blue-500",
    },
    {
      title: "Active Applications",
      value: stats.active,
      description: "In progress",
      icon: Clock,
      color: "text-yellow-500",
    },
    {
      title: "Interviews",
      value: stats.interviews,
      description: "Scheduled",
      icon: CalendarCheck,
      color: "text-purple-500",
    },
    {
      title: "Offers",
      value: stats.offers,
      description: "Received",
      icon: CheckCircle2,
      color: "text-green-500",
    },
    {
      title: "Rejections",
      value: stats.rejected,
      description: "Not selected",
      icon: XCircle,
      color: "text-red-500",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {session.user.name}!
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
        {metrics.map((metric) => (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.title}
              </CardTitle>
              <metric.icon className={cn("h-4 w-4", metric.color)} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">
                {metric.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}