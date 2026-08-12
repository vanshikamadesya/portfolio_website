import { client } from "@/sanity/lib/client";
import { profileQuery } from "@/sanity/queries";

export const metadata = {
  title: 'Contact | Portfolio',
  description: 'Get in touch with me for opportunities or just to say hi.',
};

export const revalidate = 60;

export default async function Contact() {
  const profile = await client.fetch(profileQuery);
  const email = profile?.email || "hello@example.com";
  const location = profile?.location || "Your Location";

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient inline-block">Get in Touch</h1>
      <p className="text-foreground/70 mb-12 max-w-2xl text-lg">
        I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="glass-card p-8">
          <form action={`mailto:${email}`} method="POST" encType="text/plain" className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground/80 mb-2">Name</label>
              <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">Email</label>
              <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" placeholder="john@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-2">Message</label>
              <textarea id="message" name="message" rows={5} required className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none" placeholder="Your message here..."></textarea>
            </div>
            <button type="submit" className="w-full py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">
              Send Message
            </button>
          </form>
        </div>

        <div className="flex flex-col space-y-8">
          <div className="glass-card p-8 flex-grow">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <ul className="space-y-4">
              <li className="flex items-center text-foreground/80">
                <svg className="w-6 h-6 mr-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <a href={`mailto:${email}`} className="hover:text-primary transition-colors">{email}</a>
              </li>
              {profile?.location && (
                <li className="flex items-center text-foreground/80">
                  <svg className="w-6 h-6 mr-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  <span>{location}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
