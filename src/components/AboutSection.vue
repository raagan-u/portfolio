<script setup>
import { socials } from '../data/site';
</script>

<template>
  <section id="about" class="about">
    <h2 data-reveal>About</h2>
    <!-- DRAFT: Raagan to review -->
    <p class="bio" data-reveal style="--d: 0.1s">
      I'm Raagan. I research, design and build products, and backend is where I'm strongest. If
      you're hiring, or backing early products, I'd like to talk.
    </p>
    <ul class="social" data-reveal style="--d: 0.2s">
      <li v-for="s in socials" :key="s.label">
        <a :href="s.href" :target="s.href.startsWith('mailto:') ? undefined : '_blank'" rel="noopener noreferrer">{{ s.label }}</a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.about { padding-bottom: 110px; }
h2 { font-family: var(--font-display); font-weight: 400; font-size: clamp(34px, 4.5vw, 52px); line-height: 1.1; letter-spacing: -0.01em; margin-bottom: 28px; }
.bio { font-family: var(--font-display); font-weight: 300; font-size: clamp(22px, 2.6vw, 30px); line-height: 1.4; max-width: 640px; }
.social { list-style: none; display: flex; gap: 28px; flex-wrap: wrap; margin-top: 36px; font-size: 13px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; }
.social a { color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--rose); transition: border-color 0.25s, color 0.25s; }
.social a:hover { border-color: var(--rose-deep); color: var(--rose-deep); }
</style>
