import React, { useEffect, useRef, useState } from 'react';
import { pathFor, linkClick } from '../../lib/links';
import { BlogPost, BlogFormData } from '../../types/blog';
import { BlogStorageService, formatBlogAuthor } from '../../services/blogStorage';
import { trackPageView } from '../../lib/analytics';
import { applyHead, blogMeta, NOT_FOUND_META } from '../../seo/head';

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

/** The article as visitors see it. The admin preview and the writer's page check render this too. */
export const BlogArticle: React.FC<{
  blog: BlogFormData & Partial<Pick<BlogPost, 'authorRole' | 'readingTimeMinutes'>>;
  onNavigate: (page: string, param?: string | number) => void;
  prevPost?: BlogPost | null;
  nextPost?: BlogPost | null;
}> = ({ blog, onNavigate, prevPost = null, nextPost = null }) => {
  // Format date
  const formattedDate = !blog.publishDate ? 'Draft preview' : new Date(blog.publishDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <article className="pt-24 sm:pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0F172A] transition-colors duration-300">
      {/* Top Breadcrumb & Back Link */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8 text-xs font-mono-tech">
        <a
          href={pathFor('blog')}
          onClick={linkClick(() => onNavigate('blog'))}
          className="inline-flex items-center gap-1.5 text-[#0B192C] dark:text-blue-400 font-semibold hover:underline cursor-pointer"
        >
          ← Back to All Articles
        </a>

        <nav aria-label="Breadcrumb" className="text-slate-400 flex items-center gap-2">
          <span
            onClick={() => onNavigate('home')}
            className="hover:text-[#0B192C] dark:hover:text-white cursor-pointer"
          >
            Home
          </span>
          <span>/</span>
          <span
            onClick={() => onNavigate('blog')}
            className="hover:text-[#0B192C] dark:hover:text-white cursor-pointer"
          >
            Blog
          </span>
          <span>/</span>
          <span className="text-slate-600 dark:text-slate-300 truncate max-w-[180px] sm:max-w-xs font-medium">
            {blog.category}
          </span>
        </nav>
      </div>

      {/* Article Header */}
      <header className="mb-8 sm:mb-12">
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-mono-tech font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-500/30">
            {blog.category}
          </span>
          {blog.isFeatured && (
            <span className="px-2.5 py-1 rounded-full text-xs font-mono-tech font-bold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
              ★ Featured Post
            </span>
          )}
          <span className="text-xs font-mono-tech text-slate-500 dark:text-slate-400">
            {blog.readingTimeMinutes || 5} min read
          </span>
        </div>

        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B192C] dark:text-white leading-tight mb-6"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {blog.title}
        </h1>

        <p className="text-base sm:text-xl text-[#475569] dark:text-slate-300 leading-relaxed mb-6 font-normal">
          {blog.excerpt}
        </p>

        {/* Author Details & Date */}
        <div className="flex items-center gap-4 py-4 border-y border-slate-200 dark:border-slate-800">
          <div className="w-12 h-12 rounded-full bg-[#0B192C] dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 p-1 flex items-center justify-center shrink-0">
            <img
              src="/websoul_logo/mark.webp"
              alt="Websoul Tech"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="text-sm font-bold text-[#0B192C] dark:text-white font-mono-tech">
              {formatBlogAuthor(blog.author)}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tech flex items-center gap-2">
              <span>{blog.authorRole || 'Senior Full-Stack Engineer'}</span>
              <span>•</span>
              <time dateTime={blog.publishDate}>{formattedDate}</time>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Banner Image with SEO Alt Text */}
      {blog.featuredImage && (
        <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 mb-10 sm:mb-14 shadow-lg bg-slate-100 dark:bg-slate-900">
          <img
            src={blog.featuredImage}
            alt={blog.imageAlt || blog.title}
            width="1200"
            height="675"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Main Blog Content Body */}
      <div className="blog-prose space-y-6 text-[#334155] dark:text-slate-300 text-base sm:text-lg leading-relaxed">
        {renderRichContent(blog.content, onNavigate)}
      </div>

      {/* Tags Section */}
      {blog.tags && blog.tags.length > 0 && (
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
          <h4 className="text-xs uppercase tracking-widest font-mono-tech text-slate-500 dark:text-slate-400 font-semibold mb-3">
            Article Tags
          </h4>
          <div className="flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-lg text-xs font-mono-tech bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-slate-200 border border-slate-200 dark:border-slate-700"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Related / Internal Links Box */}
      {blog.internalLinks && blog.internalLinks.length > 0 && (
        <section className="mt-10 p-6 sm:p-8 rounded-2xl border border-blue-200 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/20 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">🔗</span>
            <h4 className="text-sm sm:text-base font-bold text-[#0B192C] dark:text-blue-300 font-mono-tech uppercase tracking-wide">
              Related Websoul Pages & Services
            </h4>
          </div>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 mb-4">
            Explore relevant services and case studies mentioned in this guide:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {blog.internalLinks.map((link, idx) => {
              const safeUrl = sanitizeUrl(link.url);
              if (!safeUrl) return null;
              const isInternal = safeUrl.startsWith('/');

              return (
                <a
                  key={idx}
                  href={safeUrl}
                  onClick={(e) => {
                    if (isInternal) {
                      e.preventDefault();
                      const route = safeUrl.replace(/^\//, '') || 'home';
                      if (route.startsWith('blog/')) {
                        onNavigate('blog-detail', route.replace('blog/', ''));
                      } else {
                        onNavigate(route);
                      }
                    }
                  }}
                  target={isInternal ? undefined : '_blank'}
                  rel={isInternal ? undefined : 'noopener noreferrer'}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-md transition-all flex items-center justify-between group cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-semibold text-[#0B192C] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 font-mono-tech">
                    {link.label}
                  </span>
                  <span className="text-slate-400 group-hover:translate-x-1 transition-transform text-xs">
                    →
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Author Bio Box */}
      <div className="mt-10 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/60 flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
        <div className="w-16 h-16 rounded-full bg-[#0B192C] dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 p-1.5 flex items-center justify-center shrink-0">
          <img
            src="/websoul_logo/mark.webp"
            alt="Websoul Tech"
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <h4 className="text-base font-bold text-[#0B192C] dark:text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Written by {formatBlogAuthor(blog.author)}
          </h4>
          <p className="text-xs font-mono-tech text-blue-600 dark:text-blue-400 mb-2">
            {blog.authorRole || 'Founder & Full-Stack Architect at Websoul'}
          </p>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
            Engineering high-performance web products, React applications, and custom digital platforms with sub-second speeds and bulletproof technical SEO.
          </p>
        </div>
      </div>

      {/* Next / Previous Article Navigation */}
      <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prevPost ? (
          <div
            onClick={() => onNavigate('blog-detail', prevPost.slug)}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 bg-white dark:bg-slate-800/60 transition-all cursor-pointer group"
          >
            <span className="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400 block mb-1">
              ← Previous Article
            </span>
            <h5 className="text-sm font-bold text-[#0B192C] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-1">
              {prevPost.title}
            </h5>
          </div>
        ) : <div />}

        {nextPost ? (
          <div
            onClick={() => onNavigate('blog-detail', nextPost.slug)}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 bg-white dark:bg-slate-800/60 transition-all cursor-pointer group sm:text-right"
          >
            <span className="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400 block mb-1">
              Next Article →
            </span>
            <h5 className="text-sm font-bold text-[#0B192C] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-1">
              {nextPost.title}
            </h5>
          </div>
        ) : <div />}
      </div>
    </article>
  );
};

// Rich Content Renderer Helper
function renderRichContent(content: string, onNavigate: (page: string, param?: string | number) => void) {
  if (!content) return null;

  const sections = content.split('\n\n');

  return sections.map((sec, idx) => {
    const trimmed = sec.trim();
    if (!trimmed) return null;

    // Horizontal Rule
    if (trimmed === '---' || trimmed === '***') {
      return <hr key={idx} className="my-8 border-slate-200 dark:border-slate-800" />;
    }

    // Headings
    if (trimmed.startsWith('## ')) {
      return (
        <h2
          key={idx}
          className="text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white mt-10 mb-4 pt-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {trimmed.replace('## ', '')}
        </h2>
      );
    }
    if (trimmed.startsWith('### ')) {
      return (
        <h3
          key={idx}
          className="text-xl sm:text-2xl font-bold text-[#0B192C] dark:text-slate-100 mt-8 mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {trimmed.replace('### ', '')}
        </h3>
      );
    }
    if (trimmed.startsWith('#### ')) {
      return (
        <h4
          key={idx}
          className="text-lg sm:text-xl font-bold text-[#0B192C] dark:text-slate-100 mt-6 mb-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {trimmed.replace('#### ', '')}
        </h4>
      );
    }

    // Blockquote
    if (trimmed.startsWith('> ')) {
      return (
        <blockquote
          key={idx}
          className="p-5 my-6 border-l-4 border-blue-600 dark:border-blue-400 bg-blue-50/50 dark:bg-slate-800/80 rounded-r-xl italic text-slate-700 dark:text-slate-200 text-base sm:text-lg"
        >
          {renderFormattedInlineText(trimmed.replace(/^>\s*/, ''), onNavigate)}
        </blockquote>
      );
    }

    // Code Block
    if (trimmed.startsWith('```')) {
      const codeLines = trimmed.replace(/^```[a-z]*\n?/, '').replace(/\n?```$/, '');
      return (
        <div key={idx} className="my-6 rounded-2xl overflow-hidden border border-slate-800 bg-[#0B192C] text-slate-200 p-5 font-mono-tech text-xs sm:text-sm overflow-x-auto shadow-lg">
          <pre>
            <code>{codeLines}</code>
          </pre>
        </div>
      );
    }

    // Table
    if (trimmed.startsWith('|') && trimmed.includes('\n|')) {
      const rows = trimmed.split('\n').filter((r) => r.trim().startsWith('|'));
      const headerRow = rows[0]?.split('|').map((c) => c.trim()).filter(Boolean);
      const dataRows = rows.slice(2); // Skip separator row

      const cells = (rowStr: string) => rowStr.split('|').map((c) => c.trim()).filter(Boolean);
      return (
        <React.Fragment key={idx}>
        {/* Phones: one card per row, so no column is cut off */}
        <div className="sm:hidden my-6 space-y-3">
          {dataRows.map((rowStr, rIdx) => (
            <dl key={rIdx} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2 text-sm">
              {cells(rowStr).map((col, cIdx) => (
                <div key={cIdx}>
                  <dt className="text-xs font-mono-tech font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">{headerRow?.[cIdx]}</dt>
                  <dd className={cIdx === 0 ? 'font-bold text-[#0B192C] dark:text-white' : 'text-slate-700 dark:text-slate-300'}>
                    {renderFormattedInlineText(col, onNavigate)}
                  </dd>
                </div>
              ))}
            </dl>
          ))}
        </div>
        <div className="hidden sm:block my-8 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-white font-mono-tech border-b border-slate-200 dark:border-slate-700">
              <tr>
                {headerRow?.map((h, i) => (
                  <th key={i} className="p-3.5 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {dataRows.map((rowStr, rIdx) => {
                const cols = rowStr.split('|').map((c) => c.trim()).filter(Boolean);
                return (
                  <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    {cols.map((col, cIdx) => (
                      <td key={cIdx} className="p-3.5 text-slate-700 dark:text-slate-300">
                        {renderFormattedInlineText(col, onNavigate)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        </React.Fragment>
      );
    }

    // Unordered List
    if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      const items = trimmed.split('\n').filter((l) => l.trim().startsWith('* ') || l.trim().startsWith('- '));
      return (
        <ul key={idx} className="my-4 space-y-2 list-none pl-2">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2.5 shrink-0" />
              <span>{renderFormattedInlineText(item.replace(/^[*|-]\s*/, ''), onNavigate)}</span>
            </li>
          ))}
        </ul>
      );
    }

    // Ordered List
    if (/^\d+\.\s/.test(trimmed)) {
      const items = trimmed.split('\n').filter((l) => /^\d+\.\s/.test(l.trim()));
      return (
        <ol key={idx} className="my-4 space-y-2.5 pl-2">
          {items.map((item, i) => {
            const numMatch = item.match(/^(\d+)\.\s/);
            const num = numMatch ? numMatch[1] : `${i + 1}`;
            const text = item.replace(/^\d+\.\s/, '');
            return (
              <li key={i} className="flex items-start gap-3">
                <span className="font-mono-tech font-bold text-xs px-2 py-0.5 rounded bg-[#0B192C]/10 dark:bg-blue-900/50 text-[#0B192C] dark:text-blue-300 shrink-0 mt-0.5">
                  {num}
                </span>
                <span>{renderFormattedInlineText(text, onNavigate)}</span>
              </li>
            );
          })}
        </ol>
      );
    }

    // Regular Paragraph
    return (
      <p key={idx} className="leading-relaxed">
        {renderFormattedInlineText(trimmed, onNavigate)}
      </p>
    );
  });
}

/**
 * Validate and sanitize URLs to prevent Stored XSS attacks via javascript:, data:, vbscript: protocols.
 */
function sanitizeUrl(rawUrl: string): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();

  // Allow internal relative paths starting with single '/' (disallow '//' protocol-relative)
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  // Allow safe absolute protocols: https:, http:, mailto:, tel:
  try {
    const parsed = new URL(trimmed);
    if (['https:', 'http:', 'mailto:', 'tel:'].includes(parsed.protocol)) {
      return trimmed;
    }
  } catch {
    return null;
  }

  return null;
}

function renderFormattedInlineText(text: string, onNavigate: (page: string, param?: string | number) => void): React.ReactNode {
  // Replace links [label](url), bold **text**, inline `code`
  const linkRegex = /\[(.*?)\]\((.*?)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    const matchIndex = match.index;
    if (matchIndex > lastIndex) {
      parts.push(parseBoldAndCode(text.substring(lastIndex, matchIndex)));
    }

    const label = match[1];
    const rawUrl = match[2];
    const safeUrl = sanitizeUrl(rawUrl);

    if (!safeUrl) {
      // Disarm dangerous schemes (e.g. javascript:, data:, vbscript:) by rendering label safely without anchor
      parts.push(parseBoldAndCode(label));
    } else if (safeUrl.startsWith('/')) {
      parts.push(
        <button
          key={`link-${matchIndex}`}
          type="button"
          onClick={() => {
            const route = safeUrl.replace(/^\//, '') || 'home';
            if (route.startsWith('blog/')) {
              onNavigate('blog-detail', route.replace('blog/', ''));
            } else {
              onNavigate(route);
            }
          }}
          className="font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer inline"
        >
          {parseBoldAndCode(label)}
        </button>
      );
    } else {
      parts.push(
        <a
          key={`ext-${matchIndex}`}
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue-600 dark:text-blue-400 hover:underline inline"
        >
          {parseBoldAndCode(label)}
        </a>
      );
    }

    lastIndex = linkRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(parseBoldAndCode(text.substring(lastIndex)));
  }

  return parts.length > 0 ? parts : parseBoldAndCode(text);
}

function parseBoldAndCode(text: string): React.ReactNode {
  // Process bold (**...**) and inline code (`...`)
  const segments = text.split(/(\*\*.*?\*\*|`.*?`)/g);

  return segments.map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-[#0B192C] dark:text-white">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    if (seg.startsWith('`') && seg.endsWith('`')) {
      return (
        <code
          key={i}
          className="font-mono-tech text-xs sm:text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[#0B192C] dark:text-sky-300 border border-slate-200 dark:border-slate-700"
        >
          {seg.slice(1, -1)}
        </code>
      );
    }
    return seg;
  });
}
