import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { NewApplicationForm } from "@/components/applications/NewApplicatiosForm";

export default async function NewApplicationPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Add New Application</h1>
        <p className="text-muted-foreground">Track a new job opportunity</p>
      </div>
      <NewApplicationForm userId={session.user.id} />
    </div>
  );
}