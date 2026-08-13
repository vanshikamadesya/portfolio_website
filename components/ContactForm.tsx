"use client";

import { trackContactSubmit } from "@/lib/analytics";

export function ContactForm({ email }: { email: string }) {
  return (
    <form
      action={`mailto:${email}`}
      method="POST"
      encType="text/plain"
      className="space-y-6"
      onSubmit={trackContactSubmit}
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground/80 mb-2">Name</label>
        <input
          type="text" id="name" name="name" required
          className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
          placeholder="John Doe"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">Email</label>
        <input
          type="email" id="email" name="email" required
          className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
          placeholder="john@example.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-2">Message</label>
        <textarea
          id="message" name="message" rows={5} required
          className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
          placeholder="Your message here..."
        />
      </div>
      <button
        type="submit"
        className="w-full py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
      >
        Send Message
      </button>
    </form>
  );
}
