import { nextTick } from 'vue';

export function installViewTransitions(router) {
  if (!document.startViewTransition) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  router.onAfterPageLoad = (href) => {
    const target = new URL(href, location.href);
    if (reduced.matches || document.hidden || target.pathname === router.route.path) return;

    // VitePress has loaded the module but hasn't replaced the current page yet.
    return new Promise((resume) => {
      document.startViewTransition(async () => {
        resume();
        // Let the router queue Vue's render before waiting for the DOM update.
        await Promise.resolve();
        await nextTick();
      });
    });
  };

  return () => { router.onAfterPageLoad = undefined; };
}
