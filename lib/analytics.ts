"use client";

/**
 * Track a custom event in both GTM dataLayer and GA4.
 * @param eventName - The name of the event (e.g. 'view_project')
 * @param eventData - Additional data to send with the event
 */
export function trackEvent(eventName: string, eventData?: Record<string, any>) {
  if (typeof window === "undefined") return;

  // Push to GTM dataLayer
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...eventData,
  });

  // Also fire via gtag if available (GA4)
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, eventData);
  }
}

// ─── Named event helpers ───────────────────────────────────────────────────

/** Fired when the contact form is submitted */
export const trackContactSubmit = () =>
  trackEvent("contact_submit", { form: "contact_page" });

/** Fired when a social link is clicked */
export const trackSocialClick = (platform: string) =>
  trackEvent("social_click", { platform });

/** Fired when a blog post link is clicked */
export const trackViewBlog = (blogTitle: string) =>
  trackEvent("view_blog", { blog_title: blogTitle });

/** Fired when a project link is clicked */
export const trackViewProject = (projectName: string) =>
  trackEvent("view_project", { project_name: projectName });

/** Fired when the resume button is clicked */
export const trackDownloadResume = () =>
  trackEvent("download_resume", { method: "button_click" });

/** Track a page view (useful for single-page apps or custom tracking) */
export const trackPageView = (url: string, title: string) =>
  trackEvent("page_view", { page_path: url, page_title: title });
