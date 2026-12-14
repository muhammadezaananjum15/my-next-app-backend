import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET: Fetch users
export async function GET() {
  const users = await prisma.user.findMany();

  return NextResponse.json(users);
}

// POST: Create a user
export async function POST(request: Request) {
  const body = await request.json();

  const user = await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
    },
  });

  return NextResponse.json(user);
}