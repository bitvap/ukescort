<script setup lang="ts">
const plans = [
  { name: '1 Hour package', price: '₹4999', per: 'forever', items: ["Single Shot", "Sexy Talk", "Blowjob & Handjob"] },
  { name: '2 Hour package', price: '₹8,999', per: '3 months', items: [ "Double Shot","Sexy Talk", "Blowjob & Handjob","Lip Kiss", "Girlfriend Experience"], popular: true },
  { name: 'Full night', price: '₹14,999', per: '6 months', items: ["Multiple Shot", "Sexy Talk", "Blowjob & Handjob", "Lip Kiss", "Cum in Mouth", "Girlfriend Experience"] }
]
const compare: [string, string, string, string][] = [
  ['Create & edit profile', '✓', '✓', '✓'], ['Send interests', '5 / mo', 'Unlimited', 'Unlimited'], ['View contact details', '—', '40', '120'],
  ['Chat', '—', '✓', '✓'], ['Relationship manager', '—', '—', '✓'], ['Profile boost', '—', '1×', '4×']
]
const { phone } = useRuntimeConfig().public
const whatsappLink = (planName: string, price: string) => {
  const message = `Hi, I want to book the ${planName} package (${price}).`
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}
</script>
<template>
  <section id="membership" class="sec alt">
    <div class="head" v-reveal><h2 class="title">Our Rate Packages</h2><p class="muted">100% Genuine • Safe & Confidential • Aerocity Escort Services</p></div>
    <div class="container">
      <div class="plans">
        <div v-for="p in plans" :key="p.name" :class="['plan', { pop: p.popular }]" v-reveal>
          <span v-if="p.popular" class="tag">Most popular</span>
          <h3>{{ p.name }}</h3>
          <div class="price"><strong class="gold">{{ p.price }}</strong></div>
          <ul><li v-for="i in p.items" :key="i">✓ {{ i }}</li></ul>
          <a :href="whatsappLink(p.name, p.price)" target="_blank" rel="noopener" :class="['btn', p.popular ? 'btn-gold' : 'btn-ghost']">Choose {{ p.name }}</a>
        </div>
      </div>
      <!-- <h2 class="title sub">Compare plans</h2>
      <div class="cmp" v-reveal>
        <div class="r h"><span>Feature</span><span>Free</span><span>Gold</span><span>Platinum</span></div>
        <div v-for="r in compare" :key="r[0]" class="r"><span>{{ r[0] }}</span><span v-for="(c, i) in r.slice(1)" :key="i" class="c">{{ c }}</span></div>
      </div> -->
    </div>
  </section>
</template>
<style scoped>
.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:24px}
.plan{position:relative;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:34px 30px;display:flex;flex-direction:column}
.plan.pop{border-color:var(--gold);box-shadow:0 20px 50px -25px rgba(224,180,92,.5)}
.tag{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--gold);color:#1a1408;font-size:.75rem;font-weight:700;padding:.3rem .9rem;border-radius:999px}
.plan h3{font-size:1.5rem}
.price{display:flex;flex-direction:column;margin:12px 0 20px}.price strong{font-family:'Playfair Display';font-size:2.4rem}
.plan ul{list-style:none;margin-bottom:28px;display:flex;flex-direction:column;gap:10px;color:var(--muted)}
.plan .btn{margin-top:auto;justify-content:center}
.sub{margin-top:80px}
.cmp{border:1px solid var(--line);border-radius:var(--radius);overflow-x:auto}
.r{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;min-width:560px;padding:14px 22px;border-bottom:1px solid var(--line)}
.r:last-child{border:0}.r:nth-child(even){background:var(--card)}
.h{color:var(--gold);font-weight:600}.c{text-align:center}.h span:not(:first-child){text-align:center}
</style>
