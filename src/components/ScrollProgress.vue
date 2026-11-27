<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const progress = ref(0);
let frame = 0;

const update = () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const el = document.documentElement;
    const max = el.scrollHeight - el.clientHeight;
    progress.value = max > 0 ? Math.min(1, el.scrollTop / max) : 0;
  });
};

onMounted(() => {
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  window.removeEventListener('scroll', update);
  window.removeEventListener('resize', update);
});
</script>

<template>
  <div class="bar" aria-hidden="true" :style="{ transform: `scaleX(${progress})` }"></div>
</template>

<style scoped>
.bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--rose);
  transform-origin: left;
  z-index: 60;
  pointer-events: none;
}
</style>
