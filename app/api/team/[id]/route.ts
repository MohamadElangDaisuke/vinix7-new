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
  req: Request,
  { params }: { params: { id: string } }
) {
  const member = team.find((t) => t.id === params.id);

  if (!member) {
    return Response.json(
      { message: "Not found" },
      { status: 404 }
    );
  }

  return Response.json(member);
}
