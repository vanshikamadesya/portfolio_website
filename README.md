# Modern Frontend Developer Portfolio

A sleek, premium, and fully responsive portfolio website built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Sanity CMS**. 

Designed to showcase projects, experience, skills, and blog posts with a dynamic and easily manageable backend.

## 🚀 Features

- **Next.js 15 App Router:** Fast, SEO-friendly, and leverages modern React server components.
- **Sanity CMS Integration:** Manage all your content (Profile, Projects, Experience, Skills, Social Links, Blogs) from a built-in customizable studio without touching the code.
- **Premium Dark UI:** Stunning aesthetic using Tailwind CSS v4, featuring glassmorphism cards, glowing gradients, and subtle micro-animations.
- **Fully Responsive:** Beautifully optimized for mobile, tablet, and desktop devices.
- **Dynamic Routing:** Individual detail pages for Projects and Blog posts.
- **TypeScript:** Fully typed codebase for reliability and easy maintenance.

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (React 19)
- **Styling:** Tailwind CSS v4
- **Content Management:** Sanity CMS (Embedded Studio)
- **Language:** TypeScript
- **Icons:** Custom SVG implementation for zero dependencies

## 📦 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) installed.

### 1. Clone the repository
```bash
git clone https://github.com/vanshikamadesya/portfolio_website.git
cd portfolio_website
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Environment Variables
Create a `.env.local` file in the root of your project and add your Sanity project ID, dataset, and a read token (to view drafts in development):
```env
NEXT_PUBLIC_SANITY_PROJECT_ID="your_project_id"
NEXT_PUBLIC_SANITY_DATASET="production"
SANITY_API_READ_TOKEN="your_read_token"
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the website.

---

## 🎨 Managing Content (Sanity Studio)

You don't need a separate deployment for your CMS. Sanity Studio is embedded directly into the app!

1. Start your dev server (`npm run dev`)
2. Navigate to [http://localhost:3000/studio](http://localhost:3000/studio)
3. Log in with your Sanity account
4. Create and publish your content (Profile, Projects, Skills, etc.)
5. Watch the website update automatically!

## 🤝 Customization

- **Theme Colors:** The primary and secondary colors are controlled via CSS variables in `app/globals.css`.
- **Layouts:** Easily adjust grid columns or spacing in the respective page files (`app/page.tsx`, `app/projects/page.tsx`, etc.).

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
