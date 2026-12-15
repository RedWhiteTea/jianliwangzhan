<script setup>
import { ArrowUp } from '@element-plus/icons-vue'

import SiteHeader from '../components/SiteHeader.vue'
import SiteFooter from '../components/SiteFooter.vue'
import HeroSection from '../components/sections/HeroSection.vue'
import AboutSection from '../components/sections/AboutSection.vue'
import ExperienceSection from '../components/sections/ExperienceSection.vue'
import ProjectsSection from '../components/sections/ProjectsSection.vue'
import SkillsSection from '../components/sections/SkillsSection.vue'
import EducationSection from '../components/sections/EducationSection.vue'
import ContactSection from '../components/sections/ContactSection.vue'
</script>

<template>
  <div id="top" class="home">
    <a class="skip-link" href="#main-content">跳到主要内容</a>

    <SiteHeader />

    <main id="main-content" class="home__main" tabindex="-1">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </main>

    <SiteFooter />

    <ElBacktop :right="24" :bottom="24">
      <button type="button" class="backtop-button" aria-label="回到顶部">
        <ArrowUp />
      </button>
    </ElBacktop>
  </div>
</template>

<style scoped>
.home {
  position: relative;
  min-height: 100vh;
}

.home__main {
  padding-top: var(--header-height);
}

.home__main:focus {
  outline: none;
}

.backtop-button {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: inherit;
  border-radius: 50%;
}

.backtop-button svg {
  width: 1.05rem;
  height: 1.05rem;
}

.backtop-button:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 3px;
}
</style>
