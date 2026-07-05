import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { status, notes } = await request.json();

    if (!status) {
      return NextResponse.json(
        { error: "Status is required" },
        { status: 400 }
      );
    }

    // Update the application status
    const application = await prisma.application.update({
      where: { id: params.id },
      data: {
        currentStatus: status,
        updatedAt: new Date(),
      },
    });

    // Create a status history entry
    await prisma.statusHistory.create({
      data: {
        applicationId: params.id,
        status,
        notes: notes || undefined,
        trigger: "MANUAL",
      },
    });

    return NextResponse.json(application);
  } catch (error) {
    console.error("Status update error:", error);
    return NextResponse.json(
      { error: "Failed to update status" },
      { status: 500 }
    );
  }
}