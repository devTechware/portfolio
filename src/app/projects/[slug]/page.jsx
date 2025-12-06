import { PROJECTS } from "@/data/projects";
import Link from "next/link";

export default function ProjectDetail({ params }) {
  const slug = params.slug;
  const project = PROJECTS.find(p => p.slug === slug);
  if (!project) return <div className="w-11/12 mx-auto py-20">Project not found</div>;

  return (
    <section className="w-11/12 mx-auto py-16">
      <div className="grid md:grid-cols-2 gap-8">
        <img src={project.image} alt={project.name} className="w-full rounded-xl object-cover" />
        <div>
          <h1 className="text-3xl font-bold">{project.name}</h1>
          <p className="mt-3 text-gray-700">{project.description}</p>

          <div className="mt-4">
            <h4 className="font-semibold">Main Stack</h4>
            <div className="flex gap-2 mt-2">
              {project.stack.map(s => <span key={s} className="badge badge-outline">{s}</span>)}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold">Links</h4>
            <div className="flex gap-4 mt-2">
              {project.live && <a href={project.live} className="btn btn-primary btn-sm" target="_blank">Live</a>}
              {project.client && <a href={project.client} className="btn btn-ghost btn-sm" target="_blank">Client Code</a>}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold">Challenges</h4>
            <p className="text-gray-700 mt-2">{project.challenges}</p>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold">Potential Improvements</h4>
            <p className="text-gray-700 mt-2">{project.improvements}</p>
          </div>

          <div className="mt-8">
            <Link href="/projects" className="link">← Back to projects</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
