import { client } from "@/sanity/lib/client";
import { projectsQuery } from "@/sanity/queries";
import Image from "next/image";
import Link from "next/link";
import { TrackedProjectLink } from "@/components/TrackedProjectLink";

export const revalidate = 60;
export const metadata = {
  title: 'Projects | Portfolio',
  description: 'A showcase of my recent work and side projects.',
};

export default async function Projects() {
  const projects = await client.fetch(projectsQuery);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient inline-block">My Projects</h1>
      <p className="text-foreground/70 mb-12 max-w-2xl text-lg">
        Here are some of the projects I've worked on recently. They range from web applications to landing pages and tools.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project: any) => (
          <TrackedProjectLink href={`/projects/${project.slug.current}`} projectName={project.title} key={project._id}>
            <div className="glass-card overflow-hidden h-full flex flex-col hover:-translate-y-2 transition-transform duration-300">
              <div className="relative h-56 w-full bg-secondary/50 overflow-hidden">
                {project.imageUrls?.[0] && (
                  <Image src={project.imageUrls[0]} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-foreground/70 text-sm line-clamp-3 mb-4 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.technologies?.map((tech: string) => (
                    <span key={tech} className="text-xs px-2 py-1 rounded-md bg-white/5 text-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TrackedProjectLink>
        ))}
        {projects.length === 0 && (
          <div className="col-span-full text-center text-foreground/50 py-20 glass-card">
            No projects found. Add some in Sanity!
          </div>
        )}
      </div>
    </div>
  );
}
