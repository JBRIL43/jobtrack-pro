import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.statusHistory.deleteMany({
      where: { applicationId: params.id },
    });

    await prisma.event.deleteMany({
      where: { applicationId: params.id },
    });

    await prisma.interaction.deleteMany({
      where: { applicationId: params.id },
    });

    await prisma.application.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete application" },
      { status: 500 }
    );
  }
}