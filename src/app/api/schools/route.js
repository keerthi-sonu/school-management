import { promises as fs } from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "schools.json");

export async function GET() {
  const data = await fs.readFile(filePath, "utf8");
  return new Response(data, { status: 200 });
}

export async function POST(req) {
  const body = await req.json();
  const data = JSON.parse(await fs.readFile(filePath, "utf8"));
  const newSchool = { id: Date.now(), ...body }; // give unique id
  data.push(newSchool);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  return new Response(JSON.stringify(newSchool), { status: 201 });
}

export async function DELETE(req) {
  const { id } = await req.json();
  let data = JSON.parse(await fs.readFile(filePath, "utf8"));
  data = data.filter((school) => school.id !== id);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  return new Response(JSON.stringify({ message: "Deleted successfully" }), { status: 200 });
}

export async function PUT(req) {
  const { id, updatedData } = await req.json();
  let data = JSON.parse(await fs.readFile(filePath, "utf8"));

  data = data.map((school) =>
    school.id === id ? { ...school, ...updatedData } : school
  );

  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  return new Response(JSON.stringify({ message: "Updated successfully" }), {
    status: 200,
  });
}
