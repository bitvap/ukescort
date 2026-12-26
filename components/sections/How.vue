<script setup lang="ts">
const steps = [
  { i: '📝', t: 'College Girls', d: 'Young, Fresh and educated college call girls.' },
  { i: '🔍', t: 'Models Girls', d: 'Fashion models & celebrity lookalikes.' },
  { i: '💌', t: 'VIP Outcall', d: 'Hotel and home service anywhere.' },
  { i: '💍', t: 'Housewife Escorts', d: 'Mature and Housewife escorts.' },
  { i: '💍', t: 'High profile girl Escorts', d: 'Hi-fi girls.' },
  { i: '💍', t: 'Incall service', d: 'Free in call at Premium hotels.' },
]
</script>
<template>
  <section id="how" class="sec alt">
    <div class="head" v-reveal><h2 class="title">Our Premium Services</h2></div>
    <div class="container steps">
      <div v-for="(s, i) in steps" :key="s.t" class="step" v-reveal><span class="n gold">0{{ i + 1 }}</span><h3>{{ s.t }}</h3><p class="muted">{{ s.d }}</p></div>
    </div>
  </section>
</template>
<style scoped>
.steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.step{position:relative;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:28px}
.n{position:absolute;top:18px;right:22px;font-family:'Playfair Display';font-size:1.6rem;opacity:.6}
.ico{font-size:2rem}.step h3{margin:.6rem 0 .3rem}
@media(max-width:820px){.steps{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.steps{grid-template-columns:1fr}}
</style>
