<script setup>
import { RouterLink } from 'vue-router';
import { featured } from '../data/site';
import ProjectVisual from './ProjectVisual.vue';
</script>

<template>
  <section id="work" class="work">
    <div class="head" data-reveal>
      <h2>Selected work</h2>
      <p>Three of the things I'm proudest of</p>
    </div>
    <div class="list">
      <article v-for="(project, i) in featured" :key="project.id" class="proj" data-reveal :style="{ '--d': i === 0 ? '0s' : '0.08s' }">
        <ProjectVisual :kind="project.kind" />
        <div class="copy">
          <div>
            <span class="no">{{ project.no }}</span>
            <h3>{{ project.title }}</h3>
            <p class="blurb">{{ project.blurb }}</p>
            <p class="why">{{ project.why }}</p>
          </div>
          <div>
            <div class="tags">
              <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
            </div>
            <div class="links">
              <template v-for="link in project.links" :key="link.label">
                <a v-if="link.external" :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }} ↗</a>
                <RouterLink v-else :to="link.href">{{ link.label }}</RouterLink>
              </template>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; padding: 100px 0 40px; }
h2 { font-family: var(--font-display); font-weight: 400; font-size: clamp(34px, 4.5vw, 52px); line-height: 1.1; letter-spacing: -0.01em; }
.head p { font-size: 12px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }
.list { display: grid; gap: 28px; padding-bottom: 110px; }
.proj {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  background: var(--card);
  border: 1px solid var(--rule);
  border-radius: 16px;
  overflow: hidden;
  transition: opacity 0.9s var(--ease), transform 0.6s var(--ease), box-shadow 0.6s var(--ease);
}
.proj:hover { transform: translateY(-4px); box-shadow: 0 22px 44px -26px rgba(58, 46, 43, 0.4); }
.proj:not(.is-in) :deep(.vis *) { animation-play-state: paused; }
.proj:nth-child(even) { grid-template-columns: 1fr 1.1fr; }
.proj:nth-child(even) .vis { order: 2; }
.copy { padding: 44px 44px 40px; display: flex; flex-direction: column; justify-content: space-between; gap: 28px; }
.no { font-size: 12px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }
h3 { font-family: var(--font-display); font-weight: 600; font-size: 38px; line-height: 1.1; margin: 8px 0 14px; letter-spacing: -0.01em; }
.blurb { color: #5e4d47; max-width: 440px; }
.why { font-family: var(--font-display); font-style: italic; font-weight: 300; font-size: 18px; line-height: 1.5; margin-top: 16px; }
.tags { display: flex; gap: 8px; flex-wrap: wrap; }
.tags span { font-size: 11px; font-weight: 500; letter-spacing: 0.06em; padding: 5px 11px; border: 1px solid var(--rule); border-radius: 999px; color: var(--muted); }
.links { display: flex; gap: 22px; flex-wrap: wrap; margin-top: 20px; font-size: 13px; font-weight: 500; }
.links a { color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--rose); transition: border-color 0.25s, color 0.25s; }
.links a:hover { border-color: var(--rose-deep); color: var(--rose-deep); }
@media (max-width: 760px) {
  .head { padding: 64px 0 28px; }
  .proj, .proj:nth-child(even) { grid-template-columns: 1fr; }
  .proj:nth-child(even) .vis { order: 0; }
  .copy { padding: 28px 24px; }
  h3 { font-size: 32px; }
}
</style>
