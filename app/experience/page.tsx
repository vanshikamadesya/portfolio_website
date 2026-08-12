import { client } from "@/sanity/lib/client";
import { experiencesQuery } from "@/sanity/queries";

export const revalidate = 60;
export const metadata = {
  title: 'Experience | Portfolio',
  description: 'My professional work experience and career history.',
};

export default async function Experience() {
  const experiences = await client.fetch(experiencesQuery);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl md:text-5xl font-bold mb-12 text-gradient inline-block">Experience</h1>
      
      <div className="relative border-l-2 border-primary/20 ml-4 md:ml-6 space-y-12">
        {experiences.map((exp: any, index: number) => (
          <div key={exp._id} className="relative pl-8 md:pl-12">
            {/* Timeline dot */}
            <div className="absolute left-[-9px] top-8 w-4 h-4 rounded-full bg-primary ring-4 ring-background shadow-lg shadow-primary/50"></div>
            
            <div className="glass-card p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300 w-full group">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{exp.role}</h3>
                  <h4 className="text-xl text-foreground/80 mt-1">{exp.company}</h4>
                </div>
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm border border-primary/20 whitespace-nowrap self-start">
                  {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} 
                  {' — '} 
                  {exp.endDate ? new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present'}
                </div>
              </div>
              
              <div className="prose prose-invert prose-sm max-w-none mb-6">
                {exp.description?.map((block: any, i: number) => (
                  <p key={i} className="text-foreground/70 mb-2 leading-relaxed">
                    {block.children?.map((c: any) => c.text).join('')}
                  </p>
                ))}
              </div>
              
              {exp.technologies && exp.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                  {exp.technologies.map((tech: string) => (
                    <span key={tech} className="text-xs px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 transition-colors text-foreground/80 font-medium tracking-wide">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {experiences.length === 0 && (
          <div className="text-center text-foreground/50 py-10 glass-card ml-8 md:ml-12">
            No experience records found. Add some in Sanity!
          </div>
        )}
      </div>
    </div>
  );
}
