import { getDb } from "@/lib/mongodb";
import { notFound } from "next/navigation";

export const instant = false;

export default async function ProjectDetailsPage({ params }) {
  const { slug } = await params;

  const db = await getDb();

  const project = await db.collection("projects").findOne({
    slug,
    status: "published",
  });

  if (!project) {
    notFound();
  }

  return (
    <main className="section-container py-20">
      <h1 className="text-4xl font-bold">{project.title}</h1>

      <p className="mt-5 text-muted">
        {project.shortDescription}
      </p>
    </main>
  );
}