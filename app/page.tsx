import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { featuredProjectsQuery, profileQuery } from "@/sanity/queries";
import Image from "next/image";

export const revalidate = 60;

export default async function Home() {
  const [projects, profile] = await Promise.all([
    client.fetch(featuredProjectsQuery),
    client.fetch(profileQuery),
  ]);

  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
        
        {/* Text Content */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            Hi, I&apos;m{" "}
            <span className="text-gradient block mt-2">
              {profile?.name ?? "a Developer"}
            </span>
          </h1>

          {profile?.designation && (
            <p className="text-2xl md:text-3xl font-medium text-foreground/60 mb-6">
              {profile.designation}
            </p>
          )}

          <p className="text-xl md:text-2xl text-foreground/70 max-w-2xl mb-10">
            {profile?.bio ?? "I build beautiful, fast, and scalable web applications using modern technologies."}
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <Link
              href="/projects"
              className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 rounded-full glass font-medium hover:bg-white/10 transition-colors"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Profile Image (Right Side) */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden border-4 border-primary/30 relative shadow-2xl shadow-primary/20 hover:scale-105 transition-transform duration-500">
            {profile?.profileImageUrl ? (
              <Image
                src={profile.profileImageUrl}
                alt={profile.name ?? "Profile"}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-8xl font-bold">
                {profile?.name?.[0] ?? "P"}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-bold">Featured Projects</h2>
          <Link href="/projects" className="text-primary hover:underline text-sm font-medium">
            View All &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project: any) => (
            <Link href={`/projects/${project.slug.current}`} key={project._id} className="group">
              <div className="glass-card overflow-hidden h-full flex flex-col hover:-translate-y-2 transition-transform duration-300">
                <div className="relative h-48 w-full bg-secondary/50 overflow-hidden">
                  {project.imageUrls?.[0] && (
                    <Image
                      src={project.imageUrls[0]}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-foreground/70 text-sm line-clamp-3 mb-4 flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies?.slice(0, 3).map((tech: string) => (
                      <span key={tech} className="text-xs px-2 py-1 rounded-md bg-white/5 text-foreground/80">
                        {tech}
                      </span>
                    ))}
                    {project.technologies?.length > 3 && (
                      <span className="text-xs px-2 py-1 rounded-md bg-white/5 text-foreground/80">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {projects.length === 0 && (
            <div className="col-span-full text-center text-foreground/50 py-10 glass-card">
              No featured projects found. Add some in Sanity!
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
