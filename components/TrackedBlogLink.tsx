"use client";

import Link from "next/link";
import { trackViewBlog } from "@/lib/analytics";

export function TrackedBlogLink({
  href,
  blogTitle,
  children,
}: {
  href: string;
  blogTitle: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group"
      onClick={() => trackViewBlog(blogTitle)}
    >
      {children}
    </Link>
  );
}
