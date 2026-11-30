// Route-level code splitting that never flashes a loading state.
// A lazyPage behaves like React.lazy, but once its chunk has been preloaded (on link hover, before a
// navigation, before the first render, or at build time for prerendering) it renders synchronously.
import React, { lazy } from 'react';

export type LazyPage<P> = React.FC<P> & { preload: () => Promise<void> };

export function lazyPage<P extends object>(load: () => Promise<React.ComponentType<P>>): LazyPage<P> {
  let Loaded: React.ComponentType<P> | null = null;
  let pending: Promise<void> | null = null;
  const preload = () =>
    (pending ??= load().then((component) => {
      Loaded = component;
    }));
  const Fallback = lazy(() => preload().then(() => ({ default: Loaded as React.ComponentType<P> })));
  const Page = ((props: P) => (Loaded ? <Loaded {...props} /> : <Fallback {...props} />)) as LazyPage<P>;
  Page.preload = preload;
  return Page;
}
