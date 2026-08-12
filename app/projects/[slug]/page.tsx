import { client } from "@/sanity/lib/client";
import { projectBySlugQuery } from "@/sanity/queries";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const project = await client.fetch(projectBySlugQuery, { slug });

  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} | Projects`,
    description: project.description,
  };
}

export default async function ProjectDetails({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const project = await client.fetch(projectBySlugQuery, { slug });

  if (!project) {
    notFound();
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <Link href="/projects" className="text-primary hover:underline text-sm font-medium mb-8 inline-block">
        &larr; Back to Projects
      </Link>
      
      <div className="glass-card overflow-hidden">
        {project.imageUrl && (
          <div className="relative h-64 md:h-[400px] w-full bg-secondary/50">
            <Image src={project.imageUrl} alt={project.title} fill className="object-cover" priority />
          </div>
        )}
        
        <div className="p-8 md:p-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{project.title}</h1>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {project.technologies?.map((tech: string) => (
              <span key={tech} className="text-sm px-3 py-1 rounded-md bg-white/5 text-primary">
                {tech}
              </span>
            ))}
          </div>
          
          <div className="prose prose-invert prose-lg max-w-none mb-10">
            <p className="text-foreground/80 leading-relaxed whitespace-pre-line">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
            {project.liveUrl && (
              <a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
              >
                View Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full glass font-medium hover:bg-white/10 transition-colors"
              >
                View Source Code
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
