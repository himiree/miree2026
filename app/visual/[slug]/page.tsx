import { notFound } from "next/navigation";
import VisualProjectPage from "../../components/visual-project";
import { VISUAL_PROJECTS, getVisualProject } from "../../data/visual";

export function generateStaticParams() {
  return VISUAL_PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function VisualDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getVisualProject(slug);
  if (!project) notFound();
  return <VisualProjectPage project={project} />;
}
