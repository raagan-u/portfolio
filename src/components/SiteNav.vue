<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { RouterLink } from 'vue-router';
import { useScrollSpy } from '../composables/useScrollSpy';

const active = useScrollSpy(['work', 'worked-with', 'about']);
const scrolled = ref(false);
const onScroll = () => { scrolled.value = window.scrollY > 8; };

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>

<template>
  <nav class="nav" :class="{ scrolled }">
    <div class="inner">
      <p class="brand">Currently at <a href="https://garden.finance" target="_blank" rel="noopener noreferrer">Garden Finance ↗</a></p>
      <div class="links">
        <a href="#work" :class="{ on: active === 'work' }">Work</a>
        <a href="#worked-with" :class="{ on: active === 'worked-with' }">Worked with</a>
        <a href="#about" :class="{ on: active === 'about' }">About</a>
        <RouterLink to="/fromh">FroMH ↗</RouterLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.4s ease;
}
.nav.scrolled { border-bottom-color: var(--rule); }
.inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: 22px 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 24px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.brand { color: var(--muted); }
.brand a { color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--rose); transition: border-color 0.25s, color 0.25s; }
.brand a:hover { border-color: var(--rose-deep); color: var(--rose-deep); }
.links { display: flex; gap: 28px; flex-wrap: wrap; }
.links a { position: relative; color: var(--muted); text-decoration: none; transition: color 0.25s; padding-bottom: 4px; }
.links a::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: var(--rose-deep);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s var(--ease);
}
.links a:hover, .links a.on { color: var(--ink); }
.links a:hover::after, .links a.on::after { transform: scaleX(1); }
@media (max-width: 760px) {
  .inner { padding: 14px 20px; }
  .links { gap: 16px; }
}
</style>
