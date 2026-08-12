import { client } from "@/sanity/lib/client";
import { blogBySlugQuery } from "@/sanity/queries";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const post = await client.fetch(blogBySlugQuery, { slug });

  if (!post) return { title: 'Post Not Found' };

  return {
    title: `${post.title} | Blog`,
  };
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const post = await client.fetch(blogBySlugQuery, { slug });

  if (!post) {
    notFound();
  }

  return (
    <article className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <Link href="/blog" className="text-primary hover:underline text-sm font-medium mb-8 inline-block">
        &larr; Back to Blog
      </Link>
      
      <header className="mb-10 text-center">
        <time className="text-sm text-primary font-medium uppercase tracking-wider mb-4 block">
          {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </time>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">{post.title}</h1>
      </header>

      {post.coverImageUrl && (
        <div className="relative h-[300px] md:h-[450px] w-full rounded-2xl overflow-hidden mb-12 shadow-2xl shadow-black/50 border border-white/10">
          <Image src={post.coverImageUrl} alt={post.title} fill className="object-cover" priority />
        </div>
      )}
      
      <div className="prose prose-invert prose-lg md:prose-xl max-w-none">
        {/* Simple rendering of block content */}
        {post.content?.map((block: any, i: number) => {
           if (block._type === 'block') {
             return <p key={i} className="mb-6">{block.children?.map((c: any) => c.text).join('')}</p>
           }
           return null;
        })}
      </div>
    </article>
  );
}
