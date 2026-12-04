import React, { useEffect, useRef, useState } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import { BlogPost } from '../../types/blog';
import { BlogStorageService } from '../../services/blogStorage';
import { trackPageView } from '../../lib/analytics';
import { applyHead, blogMeta, NOT_FOUND_META } from '../../seo/head';
import { BlogArticle } from '../../components/blog/BlogArticle';

interface BlogDetailPageProps {
  slug: string;
  onNavigate: (page: string, param?: string | number) => void;
}

/** The post for `slug` plus its prev/next neighbours among published posts. */
function deriveView(allBlogs: BlogPost[], slug: string) {
  const normalized = slug.trim().toLowerCase();
  const published = allBlogs.filter((b) => b.isPublished);
  const blog = allBlogs.find((b) => b.slug.toLowerCase() === normalized) || null;
  if (!blog) return { blog: null, prevPost: null, nextPost: null };
  const i = published.findIndex((b) => b.id === blog.id);
  return {
    blog,
    prevPost: i > 0 ? published[i - 1] : null,
    nextPost: i >= 0 && i < published.length - 1 ? published[i + 1] : null,
  };
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ slug, onNavigate }) => {
  const [view, setView] = useState(() => deriveView(BlogStorageService.getCachedBlogs(), slug));
  // Embedded seeds carry summaries (no body) for other posts; those still need the full fetch.
  const [isLoading, setIsLoading] = useState(() => !view.blog?.content);
  const trackedSlug = useRef<string | null>(null);
  const { blog, prevPost, nextPost } = view;

  useEffect(() => {
    const cached = deriveView(BlogStorageService.getCachedBlogs(), slug);
    setView(cached);
    setIsLoading(!cached.blog?.content);
    // The full article is already here (embedded at build time or fetched earlier): no request needed.
    if (cached.blog?.content) return;
    let cancelled = false;
    BlogStorageService.getPublishedBlogs().then((allBlogs) => {
      if (cancelled) return;
      setView(deriveView(allBlogs, slug));
      setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Per-article <head>: same blogMeta() the prerenderer bakes into /blog/<slug>.html
  useEffect(() => {
    if (!blog) {
      if (!isLoading) applyHead(NOT_FOUND_META);
      return;
    }
    const meta = blogMeta(blog);
    applyHead(meta);
    if (trackedSlug.current !== blog.slug) {
      trackedSlug.current = blog.slug; // the seeded render and the refreshed post are one view
      trackPageView(meta.canonical, meta.title);
    }
  }, [blog, isLoading]);

  if (isLoading) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <span className="text-4xl mb-4 animate-spin inline-block">⏳</span>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-mono-tech">Loading article...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <span className="text-4xl font-mono-tech font-bold text-slate-400 mb-4">404</span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Article Not Found
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-md">
          The blog article you requested does not exist or may have been unpublished.
        </p>
        <a
          href={pathFor('blog')}
          onClick={linkClick(() => onNavigate('blog'))}
          className="px-6 py-3 rounded-xl bg-[#0B192C] dark:bg-blue-600 text-white font-mono-tech font-semibold text-xs sm:text-sm shadow-md hover:bg-[#1E3A8A] cursor-pointer"
        >
          ← Return to All Articles
        </a>
      </div>
    );
  }


  return <BlogArticle blog={blog} prevPost={prevPost} nextPost={nextPost} onNavigate={onNavigate} />;
};
