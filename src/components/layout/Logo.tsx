// Both theme variants are rendered and toggled with CSS, so the right logo shows on the very
// first paint (including prerendered HTML) without waiting for React to read the theme.
const LOGOS = {
  header: {
    light: { src: '/websoul_logo/header-light.webp', w: 480, h: 96 },
    dark: { src: '/websoul_logo/header-dark.webp', w: 480, h: 100 },
  },
  footer: {
    light: { src: '/websoul_logo/footer-light.webp', w: 284, h: 207 },
    dark: { src: '/websoul_logo/footer-dark.webp', w: 360, h: 258 },
  },
} as const;

function ThemedLogo({ kind, className, eager }: { kind: keyof typeof LOGOS; className: string; eager?: boolean }) {
  const { light, dark } = LOGOS[kind];
  const common = { alt: 'Websoul', decoding: 'async' as const, loading: eager ? ('eager' as const) : ('lazy' as const) };
  return (
    <div className="flex items-center shrink-0">
      <img {...common} src={light.src} width={light.w} height={light.h} className={`${className} w-auto object-contain dark:hidden`} />
      <img {...common} src={dark.src} width={dark.w} height={dark.h} className={`${className} w-auto object-contain hidden dark:block`} />
    </div>
  );
}

export function HeaderLogo(_: { darkMode?: boolean }) {
  return <ThemedLogo kind="header" eager className="h-6 sm:h-7 md:h-8 max-w-[170px] sm:max-w-[200px]" />;
}

export function MobileHeaderLogo(_: { darkMode?: boolean }) {
  return <ThemedLogo kind="header" eager className="h-7 max-w-[180px]" />;
}

export function FooterLogo(_: { darkMode?: boolean }) {
  return <ThemedLogo kind="footer" className="h-9 sm:h-10 md:h-12 max-w-[220px] sm:max-w-[260px]" />;
}

export function IntroLogo(_: { darkMode?: boolean }) {
  return <ThemedLogo kind="header" eager className="h-12 sm:h-16 md:h-20 max-w-[420px]" />;
}
