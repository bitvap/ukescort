<script setup lang="ts">
import { scenic } from '../../data/site'
import { replaceEurope, useVisitorLocation } from '../../composables/useVisitorLocation'
const visitorLocation = useVisitorLocation()
const values = [
  { icon: '🛡️', t: 'Verified & safe', d: 'Every profile is screened, and verified members show a government-ID badge.' },
  { icon: '🔒', t: 'Privacy first', d: 'Photos and phone numbers are shared only after mutual interest.' },
  { icon: '👨‍👩‍👧', t: 'Family friendly', d: 'Parents and siblings can manage profiles — always with the member’s consent.' },
  { icon: '🤝', t: 'Respect for all', d: 'Every religion, community and background is welcome.' }
]
const timeline = [
  { y: '2015', t: 'Started as a local matchmaking bureau in Europe' },
  { y: '2018', t: 'Launched online profiles with ID verification' },
  { y: '2022', t: 'Introduced privacy-first photo sharing' },
  { y: '2025', t: '3,200+ marriages and counting' }
]
</script>
<template>
  <section id="about" class="sec">
    <div class="head" v-reveal><p class="eyebrow">About us</p><h2 class="title">Bringing families together, respectfully</h2><p class="muted">We believe a good match starts with trust, honesty and consent.</p></div>
    <div class="container two">
      <div v-reveal>
        <p class="eyebrow">Our story</p>
        <h2 class="title">From a local bureau to a trusted platform</h2>
        <p class="muted">ShubhBandhan began as a small family matchmaking bureau. Today we help thousands of families across
          {{ replaceEurope('Europe find compatible partners — while keeping the same personal care and the same strict checks.', visitorLocation.continent) }}</p>
        <ul class="tl"><li v-for="s in timeline" :key="s.y"><b class="gold">{{ s.y }}</b><span>{{ replaceEurope(s.t, visitorLocation.continent) }}</span></li></ul>
      </div>
      <img v-reveal :src="scenic('about-story', 800, 900)" alt="" class="pic" loading="lazy" />
    </div>
    <div class="alt2">
      <div class="container">
        <div class="head sub2" v-reveal><p class="eyebrow">What we stand for</p><h2 class="title">Our values</h2></div>
        <div class="grid"><div v-for="v in values" :key="v.t" class="val" v-reveal><span class="ico">{{ v.icon }}</span><h3>{{ v.t }}</h3><p class="muted">{{ v.d }}</p></div></div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.two{display:grid;grid-template-columns:1.1fr 1fr;gap:60px;align-items:center}
.pic{width:100%;border-radius:var(--radius);aspect-ratio:8/9;object-fit:cover}
.tl{list-style:none;margin-top:28px}
.tl li{display:flex;gap:18px;padding:12px 0 12px 18px;border-left:2px solid var(--line)}.tl li:hover{border-color:var(--gold)}
.alt2{margin-top:80px}.head{text-align:center;margin-bottom:40px}
.val{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:28px;transition:.3s}
.val:hover{border-color:var(--gold);transform:translateY(-4px)}
.ico{font-size:2rem}.val h3{margin:.6rem 0 .3rem;font-size:1.2rem}
@media(max-width:820px){.two{grid-template-columns:1fr}}
</style>
