import { ref, onMounted, onBeforeUnmount } from 'vue';

// Returns the id of the section currently crossing the middle of the viewport.
export function useScrollSpy(ids) {
  const active = ref('');
  let observer = null;

  onMounted(() => {
    if (!('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) active.value = entry.target.id;
          else if (active.value === entry.target.id) active.value = '';
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  });

  onBeforeUnmount(() => observer && observer.disconnect());
  return active;
}
