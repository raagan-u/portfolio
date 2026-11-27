<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

// The name arrives letter by letter, then a soft wave passes through it every WAVE_EVERY_MS.
const LETTERS = Array.from('Raagan\u00a0U');
const WAVE_EVERY_MS = 8000;
const STEP = 0.07;

const entered = ref(false);
const waving = ref(false);
let timers = [];
let interval = 0;

const wave = () => {
  if (!entered.value || document.hidden) return;
  waving.value = true;
  timers.push(setTimeout(() => { waving.value = false; }, 900 + LETTERS.length * STEP * 1000));
};

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    entered.value = true;
    return;
  }
  // The first wave follows the entrance straight away; after that it repeats every WAVE_EVERY_MS.
  timers.push(setTimeout(() => { entered.value = true; wave(); }, 700 + LETTERS.length * STEP * 1000));
  interval = setInterval(wave, WAVE_EVERY_MS);
});

onBeforeUnmount(() => {
  clearInterval(interval);
  timers.forEach(clearTimeout);
});
</script>

<template>
  <header id="top" class="hero">
    <p class="eyebrow a" style="--d: 0.1s">Product builder</p>
    <h1 class="name" aria-label="Raagan U">
      <span class="mask" :class="{ entered, waving }" aria-hidden="true"><span
        v-for="(ch, i) in LETTERS" :key="i" class="l" :class="{ u: i === LETTERS.length - 1 }" :style="{ '--i': i }">{{ ch }}</span></span>
    </h1>
    <p class="statement a" style="--d: 0.55s">
      I build products that <em>mean</em> something to the people they're for, from the first
      question to the shipped app.
    </p>
    <div class="arc a" style="--d: 0.8s">
      Research <i style="--n: 0">→</i> Design <i style="--n: 1">→</i> Build <i style="--n: 2">→</i> Review
    </div>
    <a class="cta a" style="--d: 1s" href="#work">See the work <span class="arr">↓</span></a>
  </header>
</template>

<style scoped>
.hero { padding: 72px 0 110px; }
.a { animation: fade-up 0.95s var(--ease) both; animation-delay: var(--d, 0s); }
.eyebrow {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--rose-deep);
  margin-bottom: 26px;
}
.name {
  white-space: nowrap;
  font-family: var(--font-sans);
  font-weight: 700;
  font-size: clamp(48px, 11vw, 150px);
  line-height: 0.92;
  letter-spacing: -0.04em;
}
.mask { display: block; overflow: hidden; padding: 0.06em 0 0.14em; margin: -0.06em 0 -0.14em; }
.l { display: inline-block; animation: rise 1.1s var(--ease) both; animation-delay: calc(0.2s + var(--i) * 0.07s); }
.u { color: var(--rose); }
@keyframes rise { from { transform: translateY(108%); } to { transform: none; } }
/* After the entrance, a soft wave lifts each letter in turn. */
.mask.entered .l { animation: none; }
.mask.entered.waving .l { animation: wave 0.9s var(--ease) both; animation-delay: calc(var(--i) * 0.07s); }
@keyframes wave {
  0%, 100% { transform: none; color: inherit; }
  40% { transform: translateY(-0.06em); color: var(--rose); }
}
.mask.entered.waving .u { animation-name: wave-u; }
@keyframes wave-u {
  0%, 100% { transform: none; }
  40% { transform: translateY(-0.06em); }
}
.statement {
  font-family: var(--font-display);
  font-weight: 300;
  font-size: clamp(22px, 2.6vw, 30px);
  line-height: 1.4;
  max-width: 640px;
  margin-top: 44px;
}
.statement em { font-style: italic; color: var(--rose-deep); }
.arc {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 34px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}
/* The arrows nudge forward in turn: the work moves from one stage to the next. */
.arc i { font-style: normal; color: var(--rose); display: inline-block; animation: nudge 1.6s var(--ease) 2; animation-delay: calc(1.9s + var(--n) * 0.25s); }
@keyframes nudge { 0%, 100% { transform: none; } 40% { transform: translateX(5px); } }
.cta {
  display: inline-block;
  margin-top: 44px;
  background: var(--ink);
  color: var(--bg);
  padding: 13px 24px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.3s ease, transform 0.4s var(--ease);
}
.cta:hover { background: var(--rose-deep); transform: translateY(-2px); }
.arr { display: inline-block; transition: transform 0.4s var(--ease); }
.cta:hover .arr { transform: translateY(3px); }
@media (max-width: 760px) { .hero { padding: 48px 0 72px; } }
</style>
