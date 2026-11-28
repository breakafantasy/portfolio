<script setup lang="ts">
import NavBar from './components/layout/NavBar.vue'
import Footer from './components/layout/Footer.vue'
import HeroSection from './components/sections/HeroSection.vue'
import ExperienceSection from './components/sections/ExperienceSection.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import SkillsSection from './components/sections/SkillsSection.vue'
import VideosSection from './components/sections/VideosSection.vue'
import InterestsSection from './components/sections/InterestsSection.vue'
import JobMatcherSection from './components/sections/JobMatcherSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
</script>

<template>
  <NavBar />
  <main>
    <HeroSection />
    <ExperienceSection />
    <ProjectsSection />
    <SkillsSection />
    <VideosSection />
    <InterestsSection />
    <JobMatcherSection />
    <ContactSection />
  </main>
  <Footer />
</template>
