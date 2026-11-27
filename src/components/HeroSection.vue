<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { languages, DEFAULT_LANG, preloadLanguageFonts, splitGraphemes } from '../data/languages';

// The name arrives letter by letter, then a soft wave passes through it every WAVE_EVERY_MS.
// Hovering a language glyph re-renders the name in that language.
const WAVE_EVERY_MS = 8000;
const STEP = 0.07;

const current = ref(DEFAULT_LANG);
const language = computed(() => languages[current.value]);
const letters = computed(() => splitGraphemes(language.value.text, language.value.code));
const maskStyle = computed(() => (language.value.font ? { fontFamily: `"${language.value.font}", var(--font-sans)` } : {}));

const entered = ref(false);
const waving = ref(false);
const fresh = ref(false);
let timers = [];
let interval = 0;

const wave = () => {
  if (!entered.value || document.hidden) return;
  waving.value = true;
  timers.push(setTimeout(() => { waving.value = false; }, 900 + letters.value.length * STEP * 1000));
};

const setLang = (i) => {
  if (i === current.value) return;
  current.value = i;
  if (!entered.value) return;
  fresh.value = true;
  timers.push(setTimeout(() => { fresh.value = false; }, 1100 + letters.value.length * STEP * 1000));
};

const resetLang = () => setLang(DEFAULT_LANG);
// Touch keeps the chosen language until another glyph (or English) is tapped; only a mouse leaving resets it.
const onPointerLeave = (e) => {
  if (e.pointerType === 'mouse') resetLang();
};
const onFocusOut = (e) => {
  if (!e.currentTarget.contains(e.relatedTarget)) resetLang();
};

onMounted(() => {
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
  idle(preloadLanguageFonts);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    entered.value = true;
    return;
  }
  // The first wave follows the entrance straight away; after that it repeats every WAVE_EVERY_MS.
  timers.push(setTimeout(() => { entered.value = true; wave(); }, 700 + letters.value.length * STEP * 1000));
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
      <span
        class="mask"
        :class="{ entered, waving, fresh }"
        :lang="language.code"
        :style="maskStyle"
        aria-hidden="true"
      ><span
        v-for="(ch, i) in letters"
        :key="language.code + i"
        class="l"
        :class="{ u: i === letters.length - 1 }"
        :style="{ '--i': i }"
      >{{ ch }}</span></span>
    </h1>

    <ul class="langs a" style="--d: 0.9s" aria-label="Show my name in another language" @pointerleave="onPointerLeave" @focusout="onFocusOut">
      <li v-for="(lang, i) in languages" :key="lang.code">
        <button
          type="button"
          class="lang"
          :class="{ on: current === i }"
          :lang="lang.code"
          :aria-label="`Show my name in ${lang.name}`"
          :aria-pressed="current === i"
          :style="lang.font ? { fontFamily: `'${lang.font}', var(--font-sans)` } : {}"
          @pointerenter="setLang(i)"
          @focus="setLang(i)"
          @click="setLang(i)"
        >{{ lang.glyph }}</button>
      </li>
    </ul>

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
.mask { display: block; overflow: hidden; padding: 0.18em 0 0.28em; margin: -0.18em 0 -0.28em; }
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
/* A new language rises in letter by letter. Must come after the wave rules. */
.mask.entered.fresh .l { animation: rise 1s var(--ease) both; animation-delay: calc(var(--i) * 0.07s); }
@keyframes wave-u {
  0%, 100% { transform: none; }
  40% { transform: translateY(-0.06em); }
}
.langs { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
.lang {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid var(--rule);
  border-radius: 50%;
  background: transparent;
  color: var(--muted);
  font: 500 14px/1 var(--font-sans);
  cursor: pointer;
  transition: color 0.25s, border-color 0.25s, background 0.25s, transform 0.4s var(--ease);
}
.lang:hover, .lang:focus-visible { color: var(--ink); border-color: var(--rose); transform: translateY(-2px); }
.lang.on { color: var(--bg); background: var(--rose-deep); border-color: var(--rose-deep); }
.statement {
  font-family: var(--font-display);
  font-weight: 300;
  font-size: clamp(22px, 2.6vw, 30px);
  line-height: 1.4;
  max-width: 640px;
  margin-top: 36px;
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
