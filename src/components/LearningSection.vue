<script setup>
const words = 'Ownership gets a product built. Purpose and care take it a step further.'.split(' ');
</script>

<template>
  <section class="learning">
    <div class="wrap">
      <p class="label" data-reveal>What the last two years taught me</p>
      <p class="line" data-reveal="words" aria-label="Ownership gets a product built. Purpose and care take it a step further.">
        <span v-for="(word, i) in words" :key="i" class="w" aria-hidden="true" :style="{ '--d': 0.25 + i * 0.07 + 's' }">{{ word }}</span>
      </p>
    </div>
  </section>
</template>

<style scoped>
.learning {
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
  padding: 90px 0;
  text-align: center;
}
.wrap { max-width: 1080px; margin: 0 auto; padding: 0 32px; }
.label {
  margin-bottom: 28px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}
.line {
  font-family: var(--font-display);
  font-weight: 300;
  font-size: clamp(26px, 3.4vw, 42px);
  line-height: 1.3;
  max-width: 760px;
  margin: 0 auto;
}
.w { display: inline-block; margin-right: 0.26em; opacity: 0; transform: translateY(0.5em); transition: opacity 0.8s var(--ease) var(--d), transform 0.8s var(--ease) var(--d); }
.is-in .w { opacity: 1; transform: none; }
@media (max-width: 760px) { .learning { padding: 64px 0; } .wrap { padding: 0 20px; } }
</style>
