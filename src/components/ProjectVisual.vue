<script setup>
defineProps({ kind: { type: String, required: true } });
</script>

<template>
  <div class="vis" :class="`v-${kind}`" aria-hidden="true">
    <div v-if="kind === 'ctrld'" class="def">
      <b>ctrld<i class="caret"></i></b>
      a wallet that <em>actually</em><br />helps you stick to your budget.
      <small>Type · Define · Commit</small>
    </div>

    <template v-else-if="kind === 'strings'">
      <span v-for="(top, i) in [28, 36, 44, 52, 60, 68]" :key="top" class="ln" :style="{ top: top + '%', '--i': i }"></span>
      <div class="xii">XII</div>
    </template>

    <template v-else-if="kind === 'seri'">
      <span v-for="n in 3" :key="n" class="ring" :style="{ '--n': n - 1 }"></span>
      <div class="t">find the<br />fair price</div>
    </template>
  </div>
</template>

<style scoped>
.vis {
  min-height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}
.v-ctrld { background: #eef2fb; }
.def {
  font-family: var(--font-display);
  font-weight: 300;
  font-size: 20px;
  line-height: 1.4;
  color: #1d2b52;
  text-align: center;
  padding: 0 40px;
}
.def b { display: block; font: 900 54px/1 var(--font-sans); letter-spacing: -0.04em; margin-bottom: 14px; color: #1754eb; }
.def em { font-style: normal; color: #1754eb; }
.def small { display: block; margin-top: 16px; font: 500 11px var(--font-sans); letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.6; }
.v-strings { background: #efe4d4; }
.ln { position: absolute; left: 0; right: 0; height: 1px; background: rgba(91, 58, 34, 0.28); animation: pluck 7s ease-in-out infinite; animation-delay: calc(var(--i) * 0.6s); }
/* A string being plucked: quick, small vibrations that settle. */
@keyframes pluck {
  0% { transform: none; }
  1.5% { transform: translateY(-2.5px); }
  3% { transform: translateY(2.2px); }
  4.5% { transform: translateY(-1.6px); }
  6% { transform: translateY(1.1px); }
  7.5% { transform: translateY(-0.5px); }
  9%, 100% { transform: none; }
}
.xii { position: relative; font-family: var(--font-display); font-weight: 300; font-size: 96px; line-height: 1; color: #5b3a22; }
.v-seri { background: #e8efe8; }
.ring { position: absolute; width: 380px; height: 380px; border: 1px solid rgba(60, 90, 70, 0.32); border-radius: 50%; opacity: 0; animation: converge 6s var(--ease) infinite; animation-delay: calc(var(--n) * 1.8s); }
/* Bids narrow in on one point: price discovery settling on a fair price. */
@keyframes converge {
  0% { transform: scale(1.1); opacity: 0; }
  25% { opacity: 1; }
  80% { transform: scale(0.3); opacity: 0.6; }
  100% { transform: scale(0.28); opacity: 0; }
}
.t { position: relative; font-family: var(--font-display); font-style: italic; font-weight: 300; font-size: 26px; line-height: 1.3; color: #2f4a3a; text-align: center; }
</style>
