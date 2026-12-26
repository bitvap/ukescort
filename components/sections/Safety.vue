<script setup lang="ts">
const faqs = [
  { q: 'Is registration free?', a: 'Yes. Creating a profile, searching and sending a limited number of interests is free. Paid plans add unlimited interests and contact views.' },
  { q: 'Who can see my photos?', a: 'Only members whose interest you have accepted. Your photo is never shown publicly.' },
  { q: 'How are profiles verified?', a: 'Our team checks a government ID and phone number before adding the Verified badge.' },
  { q: 'Can parents create a profile?', a: 'Yes — parents or siblings can create and manage a profile with the member’s consent.' }
]
</script>
<template>
  <section id="faq" class="sec alt">
    <div class="container two">
      <div v-reveal>
        <p class="eyebrow">Safety first</p>
        <h2 class="title">Built for trust & privacy</h2>
        <ul class="why">
          <li><b>ID-verified members</b><span class="muted">Every Verified badge means a checked government ID.</span></li>
          <li><b>Photos on consent</b><span class="muted">Photos unlock only after mutual interest.</span></li>
          <li><b>Report & block</b><span class="muted">One tap to report suspicious behaviour — reviewed within 24 hours.</span></li>
        </ul>
      </div>
      <div v-reveal><Faq :items="faqs" /></div>
    </div>
  </section>
</template>
<style scoped>
.two{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start}
.why{list-style:none;margin-top:20px}
.why li{display:flex;flex-direction:column;padding:14px 0 14px 20px;border-left:2px solid var(--gold);margin-bottom:12px}
@media(max-width:820px){.two{grid-template-columns:1fr}}
</style>
