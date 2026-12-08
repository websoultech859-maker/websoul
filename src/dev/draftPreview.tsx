// Renders public/draft-preview.json with the live article component, then writes a layout report
// into <pre id="render-check"> for the blog writer (see blog-autopilot/WRITER.md, step 7b.4).
// Query: ?theme=dark; ?at=<css selector> scrolls that element to the top for a screenshot;
// ?w=375 renders inside a frame of that width (headless Edge windows can't go below ~500px, and
// headless screenshots only honour ?at inside the frame). The writer always passes w.
import ReactDOM from 'react-dom/client';
// @ts-ignore: Allow side-effect CSS import without module declarations
import '../index.css';
import { BlogArticle } from '../components/blog/BlogArticle';
import { pathFor } from '../lib/links';
import { categoryIdFromHash } from '../lib/serviceNav';

// Every onNavigate call, so the report can click each internal link and see where it goes.
const navs: Array<[string, (string | number)?]> = [];
const record = (page: string, param?: string | number) => void navs.push([page, param]);

const q = new URLSearchParams(location.search);
document.documentElement.classList.toggle('dark', q.get('theme') === 'dark');

function report() {
  const vw = document.documentElement.clientWidth;
  const problems: string[] = [];
  const say = (el: Element) => `<${el.tagName.toLowerCase()}> "${(el.textContent || '').trim().slice(0, 60)}"`;
  if (document.documentElement.scrollWidth > vw + 1)
    problems.push(`page scrolls sideways: ${document.documentElement.scrollWidth}px wide on a ${vw}px screen`);
  document.querySelectorAll('article *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width || el.parentElement?.closest('.overflow-x-auto')) return;
    if (r.right > vw + 1 || r.left < -1) problems.push(`sticks out of the screen: ${say(el)}`);
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
    if (hasText && el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) problems.push(`text spills out of its box: ${say(el)}`);
  });
  document.querySelectorAll('article .overflow-x-auto').forEach((el) => {
    if (el.scrollWidth > el.clientWidth + 1)
      problems.push(`table needs sideways scrolling on this screen (${el.scrollWidth}px in ${el.clientWidth}px): ${say(el)}`);
  });
  const img = document.querySelector<HTMLImageElement>('article img[width="1200"]');
  if (img && !img.naturalWidth) problems.push('hero image did not load');
  if (img?.naturalWidth) {
    const nat = img.naturalWidth / img.naturalHeight, box = img.clientWidth / img.clientHeight;
    const crop = Math.round((1 - Math.min(nat / box, box / nat)) * 100);
    if (crop > 2) problems.push(`hero image is cropped by ${crop}% (image ${img.naturalWidth}x${img.naturalHeight}, the page shows 16:9: make it 1200x675)`);
  }
  // Click every internal link: it must open the page its address names.
  document.querySelectorAll<HTMLAnchorElement>('article a[href^="/"]').forEach((a) => {
    const [path, hash = ''] = a.getAttribute('href')!.split('#');
    const href = path.replace(/\/$/, '') || '/';
    navs.length = 0;
    a.click();
    const [page, param] = navs[0] || [];
    if (!page) problems.push(`link does nothing when clicked: ${say(a)} -> ${href}`);
    else if (page === '404' || pathFor(page, param) !== href)
      problems.push(`link opens the wrong page: ${say(a)} -> ${href} opened "${page}"`);
    else if (hash && (page !== 'services' || !categoryIdFromHash(hash)))
      problems.push(`link points at a section that doesn't exist: ${say(a)} -> ${href}#${hash}`);
  });
  const out = document.createElement('pre');
  out.id = 'render-check';
  out.hidden = true;
  out.textContent = JSON.stringify({ width: vw, pass: problems.length === 0, problems: [...new Set(problems)].slice(0, 20) });
  document.body.appendChild(out);
  const at = q.get('at');
  if (at && window === window.parent) document.querySelector(at)?.scrollIntoView();
}

const w = q.get('w');
if (w) {
  // Phone width: load this page in a frame of that width and copy its report out.
  q.delete('w');
  document.body.style.margin = '0';
  const frame = document.createElement('iframe');
  frame.src = `${location.pathname}?${q}`;
  frame.style.cssText = `width:${w}px;height:${q.get('h') || 812}px;border:0;display:block`;
  frame.onload = () => {
    const wait = setInterval(() => {
      const done = frame.contentDocument?.getElementById('render-check');
      if (!done) return;
      clearInterval(wait);
      document.body.appendChild(done.cloneNode(true));
      // Headless screenshots ignore scrolling inside a frame, so show the ?at element by moving the frame up.
      const doc = frame.contentDocument!;
      const target = q.get('at') && doc.querySelector(q.get('at')!);
      if (target) {
        const top = target.getBoundingClientRect().top + frame.contentWindow!.scrollY;
        frame.style.height = `${doc.documentElement.scrollHeight}px`;
        frame.style.marginTop = `${-top}px`;
        document.documentElement.style.overflow = 'hidden';
      }
    }, 100);
  };
  document.getElementById('root')!.replaceWith(frame);
} else fetch('/draft-preview.json')
  .then((r) => r.json())
  .then(async (blog) => {
    ReactDOM.createRoot(document.getElementById('root')!).render(<BlogArticle blog={blog} onNavigate={record} />);
    await new Promise((r) => setTimeout(r, 300));
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
    report();
  });
