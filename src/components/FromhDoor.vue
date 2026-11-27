<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <section class="door">
    <div class="inner">
      <span class="rule" data-reveal></span>
      <blockquote data-reveal style="--d: 0.15s">The most personal is the most creative.</blockquote>
      <p class="by" data-reveal style="--d: 0.3s">Martin Scorsese, as quoted by Bong Joon-ho</p>
      <p class="note" data-reveal style="--d: 0.45s">FroMH is where I build the things I want to exist.</p>
      <RouterLink to="/fromh" class="cta" data-reveal style="--d: 0.55s">Visit FroMH</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.door { background: var(--card); border-top: 1px solid var(--rule); padding: 100px 0; text-align: center; }
.inner { max-width: 1080px; margin: 0 auto; padding: 0 32px; }
/* A short rule draws itself in before the quote. */
.rule[data-reveal] { display: block; width: 56px; height: 1px; background: var(--rose); margin: 0 auto 36px; opacity: 1; transform: scaleX(0); transition: transform 1s var(--ease); }
.rule[data-reveal].is-in { transform: scaleX(1); }
blockquote { font-family: var(--font-display); font-style: italic; font-weight: 300; font-size: clamp(28px, 4vw, 48px); line-height: 1.25; max-width: 760px; margin: 0 auto; }
.by { margin-top: 20px; font-size: 12px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }
.note { margin-top: 36px; color: #5e4d47; }
.cta { display: inline-block; margin-top: 24px; background: var(--ink); color: var(--bg); padding: 13px 24px; border-radius: 999px; font-size: 13px; font-weight: 500; text-decoration: none; }
.cta:hover { background: var(--rose-deep); }
@media (max-width: 760px) { .door { padding: 64px 0; } .inner { padding: 0 20px; } }
</style>
