"use client";

import Link from "next/link";
import { trackViewProject } from "@/lib/analytics";

interface ProjectCardProps {
  project: {
    _id: string;
    title: string;
    slug: { current: string };
    description: string;
    imageUrl?: string;
    technologies?: string[];
  };
  children: React.ReactNode;
}

export function TrackedProjectLink({
  href,
  projectName,
  children,
}: {
  href: string;
  projectName: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group"
      onClick={() => trackViewProject(projectName)}
    >
      {children}
    </Link>
  );
}
