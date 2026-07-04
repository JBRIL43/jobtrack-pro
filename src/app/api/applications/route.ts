import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const {
      userId,
      companyId,
      jobTitle,
      jobUrl,
      location,
      salaryRangeMin,
      salaryRangeMax,
      remoteStatus,
      sourcePlatform,
      notes,
    } = await request.json();

    if (!userId || !companyId || !jobTitle) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const application = await prisma.application.create({
      data: {
        userId,
        companyId,
        jobTitle,
        jobUrl,
        location,
        salaryRangeMin,
        salaryRangeMax,
        remoteStatus,
        sourcePlatform,
        notes,
        currentStatus: "APPLIED",
        applicationDate: new Date(),
      },
    });

    // Also create a status history entry
    await prisma.statusHistory.create({
      data: {
        applicationId: application.id,
        status: "APPLIED",
        trigger: "MANUAL",
      },
    });

    return NextResponse.json(application, { status: 201 });
  } catch (error) {
    console.error("Application creation error:", error);
    return NextResponse.json(
      { error: "Failed to create application" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const userId = url.searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    const applications = await prisma.application.findMany({
      where: { userId },
      include: {
        company: true,
        statusHistory: {
          orderBy: { changedAt: "desc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(applications);
  } catch (error) {
    console.error("Error fetching applications:", error);
    return NextResponse.json(
      { error: "Failed to fetch applications" },
      { status: 500 }
    );
  }
}