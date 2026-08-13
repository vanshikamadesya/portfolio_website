import { client } from "@/sanity/lib/client";
import { blogsQuery } from "@/sanity/queries";
import Image from "next/image";
import Link from "next/link";
import { TrackedBlogLink } from "@/components/TrackedBlogLink";

export const revalidate = 60;
export const metadata = {
  title: 'Blog | Portfolio',
  description: 'My thoughts, tutorials, and insights on web development.',
};

export default async function Blog() {
  const blogs = await client.fetch(blogsQuery);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient inline-block">Blog</h1>
      <p className="text-foreground/70 mb-12 max-w-2xl text-lg">
        Writing about web development, design patterns, and my journey as a developer.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {blogs.map((post: any) => (
          <TrackedBlogLink href={`/blog/${post.slug.current}`} blogTitle={post.title} key={post._id}>
            <div className="glass-card overflow-hidden h-full flex flex-col hover:-translate-y-2 transition-transform duration-300">
              <div className="relative h-60 w-full bg-secondary/50 overflow-hidden">
                {post.coverImageUrl && (
                  <Image src={post.coverImageUrl} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <time className="text-xs text-primary font-medium uppercase tracking-wider mb-3 block">
                  {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </time>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight">{post.title}</h3>
                <p className="text-foreground/70 text-base line-clamp-3 mb-6 flex-grow">{post.excerpt}</p>
                <div className="mt-auto flex items-center text-primary text-sm font-medium">
                  Read Article
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </div>
              </div>
            </div>
          </TrackedBlogLink>
        ))}
        {blogs.length === 0 && (
          <div className="col-span-full text-center text-foreground/50 py-20 glass-card">
            No blog posts found. Add some in Sanity!
          </div>
        )}
      </div>
    </div>
  );
}
