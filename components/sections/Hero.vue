<script setup lang="ts">
import { useVisitorLocation } from '../../composables/useVisitorLocation'

const stats = [{ n: '50k+', l: 'Registered members' }, { n: '3,200+', l: 'Happy marriages' }, { n: '100%', l: 'Manually screened' }, { n: '🔒', l: 'Privacy-first photos' }]
const visitorLocation = useVisitorLocation()
</script>
<template>
  <section id="home">
    <div class="hero" :style="{ backgroundImage: `url('images/heroImage.jpg')` }">
      <div class="container inner">
        <p class="eyebrow">24×7 Independent • College Escorts • High Profile Girls</p>
        <h1>Find your <span class="gold">perfect call</span>,<br />girls match</h1>
        <p class="lead">Premium Coco Call Girls in {{ visitorLocation.continent }}</p>
        <p class="supporting-text">Explore verified independent companions, premium profiles, and discreet 24×7 support across {{ visitorLocation.continent }}.</p>
        <!-- <SearchBox class="search" /> -->
      </div>
    </div>
    <!-- <div class="container stats">
      <div v-for="s in stats" :key="s.l" v-reveal><strong class="gold">{{ s.n }}</strong><span class="muted">{{ s.l }}</span></div>
    </div> -->
  </section>
</template>
<style scoped>
.hero{min-height:100vh;background-size:cover;background-position:center;position:relative;display:flex;align-items:center;padding:120px 0 100px}
.hero::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,10,14,.95) 15%,rgba(20,10,14,.55)),linear-gradient(to top,var(--bg),transparent 40%)}
.inner{position:relative}
h1{font-size:clamp(2.4rem,6vw,4.4rem);margin:.6rem 0 1rem;animation:up 1s both}
.lead{max-width:540px;color:var(--muted);font-size:1.1rem;animation:up 1s .15s both}
.supporting-text{max-width:560px;margin:3.5rem auto 0;color:var(--text);font-size:1rem;line-height:1.7;text-align:center;animation:up 1s .25s both}
.search{margin-top:2.2rem;animation:up 1s .3s both;max-width:1000px}
@keyframes up{from{opacity:0;transform:translateY(30px)}}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:-50px;position:relative}
.stats div{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:24px;text-align:center;display:flex;flex-direction:column}
.stats strong{font-family:'Playfair Display';font-size:1.9rem}
@media(max-width:820px){.stats{grid-template-columns:repeat(2,1fr)}}
</style>
