import { client } from "@/sanity/lib/client";
import { socialsQuery } from "@/sanity/queries";
import { SocialLinks } from "@/components/SocialLinks";

export default async function Footer() {
  const socials = await client.fetch(socialsQuery);

  return (
    <footer className="w-full py-8 mt-auto border-t border-white/10 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-foreground/60">
          &copy; {new Date().getFullYear()} My Portfolio. All rights reserved.
        </p>
        <SocialLinks socials={socials} />
      </div>
    </footer>
  );
}
