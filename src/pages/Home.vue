<script setup>
import { ref } from 'vue';
import { useReveal } from '../composables/useReveal';
import SiteNav from '../components/SiteNav.vue';
import ScrollProgress from '../components/ScrollProgress.vue';
import HeroSection from '../components/HeroSection.vue';
import LearningSection from '../components/LearningSection.vue';
import FeaturedWork from '../components/FeaturedWork.vue';
import WorkedWith from '../components/WorkedWith.vue';
import MoreWork from '../components/MoreWork.vue';
import AboutSection from '../components/AboutSection.vue';
import FromhDoor from '../components/FromhDoor.vue';

const root = ref(null);
useReveal(root);
</script>

<template>
  <div ref="root" class="page">
    <ScrollProgress />
    <SiteNav />
    <div class="wrap"><HeroSection /></div>
    <LearningSection />
    <div class="wrap">
      <FeaturedWork />
      <WorkedWith />
      <MoreWork />
      <AboutSection />
    </div>
    <FromhDoor />
  </div>
</template>

<style scoped>
.page { width: 100%; }
.wrap { max-width: 1080px; margin: 0 auto; padding: 0 32px; }
@media (max-width: 760px) { .wrap { padding: 0 20px; } }
</style>
