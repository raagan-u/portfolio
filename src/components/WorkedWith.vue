<script setup>
import { toolbox } from '../data/site';
</script>

<template>
  <section id="worked-with" class="tools">
    <h2 data-reveal>What I've worked with</h2>
    <div class="groups">
      <div v-for="group in toolbox" :key="group.title" class="group" data-reveal>
        <div class="meta">
          <h3>{{ group.title }}</h3>
          <p>{{ group.note }}</p>
        </div>
        <ul class="chips">
          <li v-for="(item, i) in group.items" :key="item.name" class="chip" :style="{ '--i': i }">
            <img v-if="item.icon" :src="item.icon" alt="" width="20" height="20" />
            <span>{{ item.name }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tools { padding-bottom: 110px; }
h2 { font-family: var(--font-display); font-weight: 400; font-size: clamp(34px, 4.5vw, 52px); line-height: 1.1; letter-spacing: -0.01em; margin-bottom: 40px; }
.groups { border-top: 1px solid var(--rule); }
.group { display: grid; grid-template-columns: 280px 1fr; gap: 24px; padding: 28px 0; border-bottom: 1px solid var(--rule); }
h3 { font-family: var(--font-display); font-weight: 400; font-size: 24px; line-height: 1.2; }
.meta p { margin-top: 4px; font-size: 13px; color: var(--muted); }
.chips { list-style: none; display: flex; flex-wrap: wrap; gap: 10px; align-content: center; }
.chip { opacity: 0; transform: translateY(10px); transition: opacity 0.7s var(--ease) calc(0.15s + var(--i) * 0.06s), transform 0.7s var(--ease) calc(0.15s + var(--i) * 0.06s), border-color 0.25s, box-shadow 0.3s; display: inline-flex; align-items: center; gap: 9px; padding: 8px 15px 8px 12px; border: 1px solid var(--rule); border-radius: 999px; background: var(--card); font-size: 14px; font-weight: 500; }
.is-in .chip { opacity: 1; transform: none; }
.is-in .chip:hover { transform: translateY(-2px); border-color: var(--rose); box-shadow: 0 8px 18px -12px rgba(58, 46, 43, 0.45); transition-delay: 0s; }
.chip:not(:has(img)) { padding-left: 15px; }
.chip img { width: 20px; height: 20px; object-fit: contain; }
@media (max-width: 760px) { .group { grid-template-columns: 1fr; gap: 14px; } }
</style>
