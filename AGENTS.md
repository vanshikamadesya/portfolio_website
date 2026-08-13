<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Portfolio Website - Agent Guidelines

This document provides guidelines for AI agents working on this Next.js portfolio website with Sanity CMS integration.

## Project Overview

**Tech Stack:**
- **Framework:** Next.js 16.3.0 (App Router)
- **React:** 19.2.8
- **CMS:** Sanity CMS 5.31.1
- **Styling:** Tailwind CSS 4
- **TypeScript:** 5.x
- **Analytics:** Google Tag Manager + Google Analytics 4

**Project Type:** Professional portfolio website with blog, projects, experience, and skills sections.

---

## Architecture Guidelines

### 1. File Structure

```
app/                          # Next.js App Router pages
├── (routes)/                 # Route groups
│   ├── about/
│   ├── blog/
│   ├── contact/
│   ├── experience/
│   ├── projects/
│   └── skills/
├── studio/[[...tool]]/      # Sanity Studio route
├── layout.tsx               # Root layout with GTM/GA4
└── page.tsx                 # Home page

components/                   # React components
├── ContactForm.tsx
├── Footer.tsx
├── Navbar.tsx
├── ResumeButton.tsx
├── SocialLinks.tsx
├── TrackedBlogLink.tsx
└── TrackedProjectLink.tsx

lib/                         # Utilities
├── analytics.ts            # GTM/GA4 event tracking

sanity/                      # Sanity CMS configuration
├── schemaTypes/            # Content schemas
│   ├── blogType.ts
│   ├── projectType.ts
│   ├── experienceType.ts
│   ├── skillType.ts
│   ├── profileType.ts
│   ├── socialType.ts
│   └── blockContentType.ts
├── lib/
│   ├── client.ts           # Sanity client
│   ├── image.ts            # Image URL builder
│   └── live.ts             # Live preview
└── queries.ts              # GROQ queries
```

### 2. Next.js App Router Conventions

**Always use:**
- `"use client"` directive for client components (forms, interactive elements, analytics)
- Server components by default for data fetching
- Dynamic routes with `[slug]` folders
- `metadata` export for SEO
- `loading.tsx` and `error.tsx` for better UX

**Route organization:**
```
app/
├── page.tsx                 # /
├── about/page.tsx          # /about
├── blog/
│   ├── page.tsx            # /blog
│   └── [slug]/page.tsx     # /blog/my-post
└── projects/
    ├── page.tsx            # /projects
    └── [slug]/page.tsx     # /projects/my-project
```

### 3. Sanity CMS Integration

**Fetching Data:**
```typescript
import { client } from "@/sanity/lib/client";
import { POSTS_QUERY } from "@/sanity/queries";

// Server component
export default async function BlogPage() {
  const posts = await client.fetch(POSTS_QUERY);
  return <div>{/* render posts */}</div>;
}
```

**GROQ Query Pattern:**
```typescript
// In sanity/queries.ts
export const POSTS_QUERY = `*[_type == "blog"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  "imageUrl": mainImage.asset->url
}`;
```

**Schema Types:**
- Always define schemas in `sanity/schemaTypes/`
- Export from `sanity/schemaTypes/index.ts`
- Use TypeScript interfaces matching schema structure

---

## Development Guidelines

### 1. Component Patterns

**Client Components (with "use client"):**
- Forms with user input
- Components using hooks (useState, useEffect)
- Event handlers (onClick, onChange)
- Analytics tracking components
- Interactive UI elements

**Server Components (default):**
- Data fetching from Sanity
- Static content rendering
- SEO metadata generation
- Layout components without interactivity

**Example Client Component:**
```typescript
"use client";

import { trackContactSubmit } from "@/lib/analytics";

export function ContactForm({ email }: { email: string }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackContactSubmit();
    // ... form logic
  };
  
  return <form onSubmit={handleSubmit}>{/* ... */}</form>;
}
```

### 2. Analytics Implementation

**All analytics events are centralized in `lib/analytics.ts`**

**Available tracking functions:**
```typescript
trackContactSubmit()              // Contact form submission
trackSocialClick(platform)        // Social link clicks
trackViewBlog(blogTitle)         // Blog post views
trackViewProject(projectName)    // Project views
trackDownloadResume()            // Resume downloads
trackEvent(name, data)           // Custom events
```

**Usage pattern:**
```typescript
"use client";
import { trackViewProject } from "@/lib/analytics";

<Link href={`/projects/${slug}`} onClick={() => trackViewProject(title)}>
  {title}
</Link>
```

**⚠️ Rules:**
- Always import from `@/lib/analytics` (NOT `@/lib/events`)
- Use tracking functions in client components only
- Pass descriptive names/titles to tracking functions
- Don't create duplicate tracking functions

### 3. Styling Guidelines

**Tailwind CSS 4 conventions:**
- Use utility classes for styling
- Create component classes in `globals.css` for repeated patterns
- Use CSS variables for theming (already set up)
- Responsive design: `sm:`, `md:`, `lg:`, `xl:` prefixes

**Dark mode (if implemented):**
```css
.dark .my-class {
  /* dark mode styles */
}
```

### 4. TypeScript Best Practices

**Always define types for:**
- Component props
- Sanity query results
- API responses
- Event handlers

**Example:**
```typescript
interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  publishedAt: string;
  imageUrl?: string;
}

interface BlogPageProps {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}
```

### 5. Image Optimization

**Use Sanity Image URL builder:**
```typescript
import imageUrlBuilder from "@sanity/image-url";
import { client } from "@/sanity/lib/client";

const builder = imageUrlBuilder(client);

function urlFor(source: any) {
  return builder.image(source);
}

// Usage
<img src={urlFor(post.mainImage).width(800).height(600).url()} alt={post.title} />
```

**Or use Next.js Image component:**
```typescript
import Image from "next/image";

<Image
  src={imageUrl}
  alt={title}
  width={800}
  height={600}
  className="rounded-lg"
/>
```

---

## Commands Reference

```bash
# Development
npm run dev              # Start Next.js dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Sanity Studio
# Access at http://localhost:3000/studio when dev server is running
```

---

## Common Tasks

### Adding a New Page

1. Create route folder: `app/new-page/`
2. Add `page.tsx`:
```typescript
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Page | Portfolio",
  description: "Page description",
};

export default function NewPage() {
  return <div>{/* content */}</div>;
}
```
3. Add navigation link in `components/Navbar.tsx`

### Adding a New Sanity Schema

1. Create schema: `sanity/schemaTypes/myType.ts`
```typescript
import { defineField, defineType } from "sanity";

export const myType = defineType({
  name: "myType",
  title: "My Type",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
  ],
});
```
2. Export from `sanity/schemaTypes/index.ts`
3. Add GROQ query in `sanity/queries.ts`
4. Create TypeScript interface in the component/page

### Adding Analytics Tracking

1. Open `lib/analytics.ts`
2. Add new tracking function:
```typescript
export const trackMyEvent = (param: string) =>
  trackEvent("my_event", { my_param: param });
```
3. Use in component:
```typescript
"use client";
import { trackMyEvent } from "@/lib/analytics";

<button onClick={() => trackMyEvent("value")}>
  Track Me
</button>
```
4. Configure in GTM (see `ANALYTICS_SETUP.md`)

---

## Environment Variables

Required in `.env.local`:
```bash
# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_TOKEN=your_token

# Analytics
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## Testing Checklist

Before submitting changes:

- [ ] TypeScript compiles without errors (`npm run build`)
- [ ] ESLint passes (`npm run lint`)
- [ ] All pages load without console errors
- [ ] Analytics events fire correctly (check browser console)
- [ ] Responsive design works (mobile, tablet, desktop)
- [ ] Images are optimized
- [ ] Metadata/SEO is properly set
- [ ] Sanity Studio is accessible at `/studio`

---

## Code Style

**Naming conventions:**
- Components: `PascalCase` (e.g., `ContactForm.tsx`)
- Utilities: `camelCase` (e.g., `analytics.ts`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `POSTS_QUERY`)
- CSS classes: `kebab-case` or Tailwind utilities

**Import order:**
```typescript
// 1. React/Next.js
import { useState } from "react";
import Link from "next/link";

// 2. Third-party
import { client } from "@/sanity/lib/client";

// 3. Local components
import Navbar from "@/components/Navbar";

// 4. Local utilities
import { trackEvent } from "@/lib/analytics";

// 5. Types
import type { BlogPost } from "@/types";

// 6. Styles
import "./styles.css";
```

**Component structure:**
```typescript
"use client"; // if needed

// Imports

// Types/Interfaces
interface Props {
  title: string;
}

// Component
export default function MyComponent({ title }: Props) {
  // Hooks
  // Event handlers
  // Render
  return <div>{title}</div>;
}

// Exports (if multiple)
export { MyComponent };
```

---

## Sanity Studio Access

- **Local:** http://localhost:3000/studio
- **Production:** https://yourdomain.com/studio

**Content Types:**
- **Profile:** Personal information, bio, resume
- **Blog:** Blog posts with rich text content
- **Projects:** Portfolio projects with images
- **Experience:** Work experience entries
- **Skills:** Technical skills with proficiency levels
- **Social:** Social media links

---

## Documentation

- **Analytics Setup:** See `ANALYTICS_SETUP.md`
- **Next.js Docs:** Check `node_modules/next/dist/docs/`
- **Sanity Docs:** https://www.sanity.io/docs
- **Tailwind Docs:** https://tailwindcss.com/docs

---

## Troubleshooting

### "use client" directive issues
- Add at the TOP of file (first line)
- Required for any component using hooks or event handlers
- Check if parent component needs it too

### Sanity client errors
- Verify environment variables in `.env.local`
- Check Sanity project ID and dataset name
- Ensure API token has correct permissions

### Analytics not tracking
- Check GTM container is loaded (view source)
- Open browser console and look for `dataLayer`
- Use GTM Preview mode for debugging
- Verify events are imported from `@/lib/analytics`

### Build errors
- Run `npm run build` to see detailed errors
- Check TypeScript types are correct
- Verify all imports resolve correctly
- Clear `.next` folder and rebuild

---

## Best Practices Summary

✅ **DO:**
- Use server components for data fetching
- Add "use client" only when necessary
- Centralize analytics in `lib/analytics.ts`
- Define TypeScript types for all data structures
- Use Tailwind utilities for styling
- Optimize images with Sanity image builder
- Add metadata to all pages
- Test responsive design
- Follow existing code patterns

❌ **DON'T:**
- Use "use client" unnecessarily
- Create duplicate tracking functions
- Import from `@/lib/events` (deprecated)
- Hardcode environment variables
- Skip TypeScript type definitions
- Mix styling approaches (stick to Tailwind)
- Forget to export new schemas from `schemaTypes/index.ts`
- Push `.env.local` to repository

---

## Questions?

When uncertain about implementation details:
1. Check existing similar components/pages
2. Read the relevant Next.js documentation
3. Review Sanity schema examples in `sanity/schemaTypes/`
4. Look at `ANALYTICS_SETUP.md` for tracking setup
5. Test in development environment first
