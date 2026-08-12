import { client } from "@/sanity/lib/client";
import { skillsQuery } from "@/sanity/queries";

export const revalidate = 60;
export const metadata = {
  title: 'Skills | Portfolio',
  description: 'Technical skills and tools I work with.',
};

export default async function Skills() {
  const skills = await client.fetch(skillsQuery);
  
  // Group skills by category
  const groupedSkills = skills.reduce((acc: any, skill: any) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  const categories = Object.keys(groupedSkills);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient inline-block">Skills & Expertise</h1>
        <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
          Technologies and tools I use on a daily basis to bring ideas to life.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.length > 0 ? (
          categories.map((category) => (
            <div key={category} className="glass-card p-8 hover:border-primary/30 transition-colors duration-500">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                  <div className="w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_rgba(var(--primary),0.5)]"></div>
                </div>
                <h2 className="text-2xl font-bold capitalize text-white">{category.replace('-', ' ')}</h2>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {groupedSkills[category].map((skill: any) => (
                  <div 
                    key={skill._id} 
                    className="px-4 py-2 rounded-lg bg-secondary/50 border border-white/5 hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all duration-300 cursor-default group shadow-sm hover:shadow-md hover:shadow-primary/10 hover:-translate-y-0.5"
                  >
                    <span className="font-medium text-foreground/90 group-hover:text-primary transition-colors text-sm">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-foreground/50 py-20 glass-card">
            No skills found. Add some in Sanity!
          </div>
        )}
      </div>
    </div>
  );
}
