<script setup lang="ts">
import { replaceEurope, useVisitorLocation } from '../composables/useVisitorLocation'
import { scrollToId } from '../composables/useMatch'
import { navigateTo } from 'nuxt/app'

const visitorLocation = useVisitorLocation()
const links = [
  { id: 'home', label: 'Home' },
  { id: 'profiles', label: 'Our Girls' },
  { id: 'how', label: 'Services' },
  { id: 'stories', label: 'Gallery' },
  { id: 'contact', label: 'Contact Us' }
]
const go = async (id: string) => {
  if (document.getElementById(id)) {
    scrollToId(id)
    return
  }
  await navigateTo({ path: '/', hash: `#${id}` })
}
</script>
<template>
  <footer>
    <div class="container cols">
      <div>
        <div class="logo">Coco<span class="gold"> Girls</span></div>
        <p class="muted">{{ replaceEurope('Premium call girls in Europe with discreet 24×7 support.', visitorLocation.continent) }}</p>
      </div>
      <div><h4>Explore</h4>
        <a v-for="link in links.slice(0, 3)" :key="link.id" :href="`#${link.id}`" @click.prevent="go(link.id)">{{ link.label }}</a>
      </div>
      <div><h4>More</h4>
        <a v-for="link in links.slice(3)" :key="link.id" :href="`#${link.id}`" @click.prevent="go(link.id)">{{ link.label }}</a>
        <NuxtLink to="/about-us">About Us</NuxtLink>
      </div>
    </div>
    <p class="copy muted container">© {{ new Date().getFullYear() }} Coco Girls — 100% genuine, safe and confidential.</p>
  </footer>
</template>
<style scoped>
footer{border-top:1px solid var(--line);background:var(--bg2);padding:60px 0 24px;margin-top:40px}
.cols{display:grid;grid-template-columns:2fr 1fr 1fr;gap:40px}
.logo{font-family:'Playfair Display',serif;font-size:1.4rem;font-weight:700;margin-bottom:.6rem}
h4{margin-bottom:.8rem;color:var(--gold);font-size:.85rem;letter-spacing:.15em;text-transform:uppercase}
a{display:block;color:var(--muted);margin:.3rem 0}a:hover{color:var(--text)}
.copy{margin-top:40px;font-size:.8rem;border-top:1px solid var(--line);padding-top:20px}
@media(max-width:700px){.cols{grid-template-columns:1fr}}
</style>
