import { NextRequest } from "next/server";

const team = [
  {
    id: "1",
    name: "Elang",
    role: "Frontend Developer",
  },
  {
    id: "2",
    name: "Rafi",
    role: "Backend Developer",
  },
];

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const member = team.find((t) => t.id === id);

  if (!member) {
    return Response.json(
      { message: "Not found" },
      { status: 404 }
    );
  }

  return Response.json(member);
}
