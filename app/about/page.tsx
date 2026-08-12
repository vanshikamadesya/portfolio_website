import { client } from "@/sanity/lib/client";
import { profileQuery } from "@/sanity/queries";

export const metadata = {
  title: 'About Me | Portfolio',
  description: 'Learn more about my background, professional summary, and career objectives.',
};

export const revalidate = 60;

export default async function About() {
  const profile = await client.fetch(profileQuery);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl md:text-5xl font-bold mb-10 text-gradient inline-block">About Me</h1>
      
      <div className="glass-card p-8 md:p-10">
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Professional Summary</h2>
          <p className="text-foreground/80 leading-relaxed">
           Frontend Developer with experience in building responsive, scalable, and user-centric web applications using React.js, Vue.js, TypeScript, Next.js, and modern frontend technologies. Skilled in developing reusable components, integrating APIs, optimizing application performance, and creating seamless user experiences. Passionate about writing clean, maintainable code and continuously learning new technologies to deliver high-quality digital solutions.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Career Objectives</h2>
          <p className="text-foreground/80 leading-relaxed">
            To leverage my frontend development expertise in creating innovative and impactful web applications while continuously enhancing my technical skills. I aim to contribute to challenging projects, collaborate with talented teams, and grow as a software professional by delivering efficient, scalable, and user-focused solutions.
          </p>
        </section>

        {profile?.resumeUrl && (
          <section>
            <a 
              href={profile.resumeUrl} 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
              View Resume
            </a>
          </section>
        )}
      </div>
    </div>
  );
}
