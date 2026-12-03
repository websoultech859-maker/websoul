// Lets `node --test` load the API's TypeScript sources, which import siblings as "./x.js"
// (the form Vercel's bundler needs). If "./x.js" doesn't exist, retry as "./x.ts".
import { registerHooks } from 'node:module';

registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context);
    } catch (err) {
      if (/^\.{1,2}\/.*\.js$/.test(specifier)) return next(specifier.replace(/\.js$/, '.ts'), context);
      throw err;
    }
  },
});
