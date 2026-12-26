<script setup lang="ts">
import { useSeoMeta } from 'nuxt/app'

useSeoMeta({
  title: 'ShubhBandhan — Trusted Matrimony for Families',
  description: 'Find your life partner with verified profiles, privacy-first photos and family-friendly matchmaking.'
})
</script>
<template>
  <div>
    <SectionsHero />
    <SectionsProfiles />
    <SectionsHow />
    <SectionsStories />
    <!-- <SectionsMembership /> -->
    <!-- <SectionsAbout /> -->
    <!-- <SectionsSafety /> -->
    <!-- <SectionsRegister /> -->
    <SectionsContact />
  </div>
</template>
