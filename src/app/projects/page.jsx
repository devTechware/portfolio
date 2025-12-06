import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Projects(){
  return (
    <section className="section w-11/12 mx-auto">
      <h2 className="text-3xl font-bold text-primary mb-6">Projects</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {PROJECTS.map(p=> <ProjectCard key={p.slug} p={p} />)}
      </div>
    </section>
  );
}
