<script setup>
import { more, contributions } from '../data/site';
</script>

<template>
  <section id="more" class="more">
    <h2 data-reveal>More work</h2>
    <div class="grid">
      <article v-for="(item, i) in more" :key="item.id" class="item" data-reveal :style="{ '--d': (i % 2) * 0.08 + 's' }">
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
        <p v-if="item.badge" class="badge">{{ item.badge }}</p>
        <p v-if="item.tech.length" class="tech">{{ item.tech.join(' · ') }}</p>
        <a v-if="item.github" :href="item.github" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <details v-if="item.contracts">
          <summary>Deployed contracts</summary>
          <ul>
            <li v-for="c in item.contracts" :key="c.name">
              {{ c.name }} · {{ c.network }}<br />
              <a :href="c.explorer + c.address" target="_blank" rel="noopener noreferrer" class="addr">{{ c.address }}</a>
            </li>
          </ul>
        </details>
      </article>
    </div>

    <h4 data-reveal>Contributions</h4>
    <div class="grid">
      <article v-for="(item, i) in contributions" :key="item.id" class="item" data-reveal :style="{ '--d': (i % 2) * 0.08 + 's' }">
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
        <p class="tech">{{ item.tech.join(' · ') }}</p>
        <a :href="item.github" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </article>
    </div>
  </section>
</template>

<style scoped>
.more { padding-bottom: 110px; }
h2 { font-family: var(--font-display); font-weight: 400; font-size: clamp(34px, 4.5vw, 52px); line-height: 1.1; letter-spacing: -0.01em; margin-bottom: 40px; }
h4 { margin: 56px 0 24px; font-size: 12px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0 48px; border-top: 1px solid var(--rule); }
.item { padding: 24px 0; border-bottom: 1px solid var(--rule); }
h3 { font-family: var(--font-display); font-weight: 400; font-size: 24px; margin-bottom: 6px; transition: transform 0.5s var(--ease), color 0.3s; }
.item:hover h3 { transform: translateX(6px); color: var(--rose-deep); }
.item p { color: #5e4d47; font-size: 15px; }
.badge { display: inline-block; margin-top: 10px; padding: 4px 11px; border-radius: 999px; background: var(--card); border: 1px solid var(--rose); color: var(--rose-deep) !important; font-size: 12px !important; font-weight: 500; }
.tech { color: var(--muted) !important; font-size: 12px !important; letter-spacing: 0.04em; margin: 8px 0 12px; }
.item > a { font-size: 13px; font-weight: 500; color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--rose); transition: border-color 0.25s, color 0.25s; }
.item > a:hover { border-color: var(--rose-deep); color: var(--rose-deep); }
details { margin-top: 14px; font-size: 13px; color: var(--muted); }
summary { cursor: pointer; }
details ul { list-style: none; margin-top: 10px; display: grid; gap: 10px; }
.addr { word-break: break-all; color: var(--ink); font-size: 12px; }
@media (max-width: 760px) { .grid { grid-template-columns: 1fr; } }
</style>
