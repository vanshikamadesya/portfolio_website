import { client } from "@/sanity/lib/client";
import { profileQuery } from "@/sanity/queries";
import { ResumeButton } from "@/components/ResumeButton";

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
            <ResumeButton href={profile.resumeUrl} />
          </section>
        )}
      </div>
    </div>
  );
}
