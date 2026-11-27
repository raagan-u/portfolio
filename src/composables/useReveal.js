import { onMounted, onBeforeUnmount } from 'vue';

export function useReveal(rootRef) {
  let observer = null;

  onMounted(() => {
    const root = rootRef.value;
    if (!root) return;
    const targets = root.querySelectorAll('[data-reveal]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'));
      return;
    }
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => observer.observe(el));
  });

  onBeforeUnmount(() => observer && observer.disconnect());
}
