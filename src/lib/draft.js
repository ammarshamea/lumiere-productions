/* What the visitor has typed into the quote form. Some hosts reload an open page
   when a new version of it goes live and offer to hand back a little state
   (window.claude.hot); this keeps the half-filled form through that. On any
   other host the object is simply not there and nothing happens. */

const hot = typeof window !== 'undefined' && window.claude ? window.claude.hot : null;
let draft = {};

export const loadDraft = () => draft;

export function saveDraft(next) {
  draft = next;
  if (hot && hot.snapshot) hot.snapshot(() => ({ draft }));
}

// Calls start() once any kept state is in.
export function boot(start) {
  const go = data => {
    draft = (data && data.draft) || {};
    start();
  };
  if (hot && hot.ready) hot.ready(go);
  else go(hot ? hot.data : null);
}
