<script setup lang="ts">
import { useRuntimeConfig, useSeoMeta } from 'nuxt/app'
import { replaceEurope, useVisitorLocation } from '../composables/useVisitorLocation'

const baseURL = useRuntimeConfig().app.baseURL
const heroImage = `${baseURL}images/heroImage.jpg`
const visitorLocation = useVisitorLocation()

const values = [
  { icon: '🛡️', title: 'Safety', text: 'We put wellbeing first with clear standards, discreet support and responsible advertising.' },
  { icon: '🤝', title: 'Respect', text: 'Every person deserves a professional, welcoming and judgement-free experience.' },
  { icon: '💬', title: 'Customers', text: 'Our community shapes our direction through feedback, trust and everyday experiences.' }
]

const history = [
  { year: '2015', text: 'Coco Girls begins as a local, personal companionship service.' },
  { year: '2018', text: 'We launch verified online profiles with privacy-first presentation.' },
  { year: '2022', text: 'Discreet booking, support and profile checks become available around the clock.' },
  { year: '2025', text: 'Our community continues to grow across Europe.' }
]

const promises = [
  { title: 'Safety', text: 'Clear standards and privacy-conscious tools.' },
  { title: 'Support', text: 'Friendly help whenever you need it.' },
  { title: 'Customer service', text: 'A first-class, respectful experience.' },
  { title: 'Local care', text: 'Personal support with a local understanding.' },
  { title: 'Growth', text: 'Tools that help independent profiles succeed.' }
]

const testimonials = [
  { quote: 'The profiles are clear, professional and easy to browse. I felt supported throughout the whole process.', name: 'Alexandra', role: 'Independent profile' },
  { quote: 'A straightforward service with friendly communication and a strong focus on privacy.', name: 'Daniel', role: 'Customer' }
]

useSeoMeta({
  title: 'About Us — Coco Girls',
  description: 'Learn about Coco Girls, our mission, values, history and commitment to safety and respect.'
})
</script>

<template>
  <main class="about-page">
    <section class="hero">
      <div class="hero-image" :style="{ backgroundImage: `url('${heroImage}')` }" />
      <div class="hero-shade" />
      <div class="container hero-content" v-reveal>
        <p class="eyebrow">About us</p>
        <h1>Trusted companionship,<br />built around respect.</h1>
        <p>We help independent profiles and customers connect safely, professionally and discreetly.</p>
      </div>
    </section>

    <section class="section">
      <div class="container intro">
        <div v-reveal>
          <p class="eyebrow">Who we are</p>
          <h2>One community. One clear purpose.</h2>
        </div>
        <p v-reveal>We are Coco Girls, a UK-focused platform created to make advertising and discovery simple, professional and respectful. We combine personal support with privacy-conscious tools, giving every profile the confidence to present themselves clearly.</p>
      </div>
    </section>

    <section class="section mission">
      <div class="container mission-grid">
        <div v-reveal>
          <p class="eyebrow">Our mission</p>
          <h2>Safe, trusted advertising without stigma.</h2>
        </div>
        <p v-reveal>We give independent professionals the tools they need to succeed, while putting wellbeing, consent and customer care at the centre of everything we do.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal>
          <p class="eyebrow">Our brand values</p>
          <h2>What guides us</h2>
        </div>
        <div class="value-grid">
          <article v-for="value in values" :key="value.title" v-reveal>
            <span>{{ value.icon }}</span>
            <h3>{{ value.title }}</h3>
            <p>{{ value.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section history">
      <div class="container history-grid">
        <div v-reveal>
          <p class="eyebrow">Our history</p>
          <h2>Growing with our community</h2>
          <p>From a local service to a trusted UK platform, our journey has always been shaped by the people we serve.</p>
        </div>
        <ol v-reveal>
          <li v-for="item in history" :key="item.year">
            <strong>{{ item.year }}</strong>
            <span>{{ replaceEurope(item.text, visitorLocation.continent) }}</span>
          </li>
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal>
          <p class="eyebrow">Our promises</p>
          <h2>What you can expect from us</h2>
        </div>
        <div class="promise-grid">
          <article v-for="promise in promises" :key="promise.title" v-reveal>
            <h3>{{ promise.title }}</h3>
            <p>{{ promise.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section testimonials">
      <div class="container">
        <div class="section-head" v-reveal>
          <p class="eyebrow">Testimonials</p>
          <h2>Trusted by our community</h2>
        </div>
        <div class="testimonial-grid">
          <blockquote v-for="testimonial in testimonials" :key="testimonial.name" v-reveal>
            <p>“{{ testimonial.quote }}”</p>
            <footer><strong>{{ testimonial.name }}</strong><span>{{ testimonial.role }}</span></footer>
          </blockquote>
        </div>
      </div>
    </section>

    <section class="section cta">
      <div class="container cta-box" v-reveal>
        <div>
          <p class="eyebrow">Sounds good?</p>
          <h2>Explore Coco Girls today.</h2>
        </div>
        <div class="cta-actions">
          <NuxtLink to="/#profiles" class="btn btn-gold">Browse profiles</NuxtLink>
          <NuxtLink to="/#contact" class="btn btn-ghost">Contact us</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.about-page{overflow:hidden}
.hero{position:relative;min-height:520px;display:flex;align-items:end;padding:120px 0 72px;background:var(--bg)}
.hero-image{position:absolute;inset:0;background-size:cover;background-position:center 38%}
.hero-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,10,14,.96),rgba(20,10,14,.72) 55%,rgba(20,10,14,.32)),linear-gradient(0deg,var(--bg),transparent 55%)}
.hero-content{position:relative;z-index:1;max-width:760px}
.hero h1{font-size:clamp(3rem,7vw,6.2rem);line-height:.98;margin:.45rem 0 1.1rem}
.hero-content>p:last-child{max-width:620px;color:#ddd4dc;font-size:1.1rem}
.section{padding:76px 0}
.intro,.mission-grid,.history-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:start}
.intro h2,.mission h2,.history h2,.section-head h2,.cta h2{font-size:clamp(2rem,4vw,3.5rem);margin-top:.35rem}
.intro>p,.mission-grid>p,.history-grid>div>p{color:var(--muted);font-size:1.05rem;line-height:1.85}
.mission{background:var(--bg2)}
.section-head{text-align:center;max-width:720px;margin:0 auto 38px}
.value-grid,.promise-grid,.testimonial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.value-grid article,.promise-grid article,.testimonial-grid blockquote{padding:24px;background:var(--card);border:1px solid var(--line);border-radius:var(--radius)}
.value-grid article:hover,.promise-grid article:hover{border-color:var(--gold);transform:translateY(-3px);transition:.25s}
.value-grid span{font-size:2rem}
.value-grid h3,.promise-grid h3{margin:.55rem 0 .35rem;font-size:1.25rem}
.value-grid p,.promise-grid p{color:var(--muted);line-height:1.7}
.history{background:var(--card)}
.history ol{list-style:none;border-left:1px solid var(--line)}
.history li{display:grid;grid-template-columns:72px 1fr;gap:16px;padding:12px 0 12px 22px}
.history strong{color:var(--gold2);font-size:1.1rem}
.history span{color:var(--muted)}
.promise-grid{grid-template-columns:repeat(5,minmax(0,1fr))}
.testimonials{background:var(--bg2)}
.testimonial-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.testimonial-grid blockquote{margin:0}
.testimonial-grid blockquote>p{font-size:1.05rem;line-height:1.75;color:#ddd4dc}
.testimonial-grid footer{display:flex;flex-direction:column;margin-top:18px}
.testimonial-grid footer span{color:var(--muted);font-size:.82rem}
.cta-box{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:34px;background:linear-gradient(135deg,var(--card),var(--bg2));border:1px solid var(--line);border-radius:24px}
.cta-actions{display:flex;gap:12px;flex-wrap:wrap}
@media(max-width:900px){
  .intro,.mission-grid,.history-grid{grid-template-columns:1fr;gap:24px}
  .promise-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .value-grid{grid-template-columns:1fr}
  .cta-box{align-items:flex-start;flex-direction:column}
}
@media(max-width:560px){
  .hero{min-height:460px;padding:96px 0 52px}
  .section{padding:54px 0}
  .promise-grid,.testimonial-grid{grid-template-columns:1fr}
  .history li{grid-template-columns:62px 1fr;padding-left:14px}
  .cta-actions,.cta-actions .btn{width:100%}
  .cta-actions .btn{justify-content:center}
}
</style>
