<script setup lang="ts">
const links = [
  { id: 'home', t: 'Home' }, { id: 'profiles', t: 'Our Girls ' }, { id: 'how', t: 'Services' },
  { id: 'stories', t: 'Gallery' },
  // { id: 'membership', t: 'Rates' },
  { id: 'contact', t: 'Contact Us' }
]
const open = ref(false)
const scrolled = ref(false)
const route = useRoute()
const active = ref(route.path === '/' ? 'home' : '')
let scrollHandler: (() => void) | undefined
let observer: IntersectionObserver | undefined
onMounted(() => {
  const update = () => {
    scrolled.value = window.scrollY > 40
    if (route.path !== '/') {
      active.value = ''
      return
    }
    const marker = 140
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')]
      .filter(section => links.some(link => link.id === section.id))
    let current = 'home'
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= marker) current = section.id
    }
    active.value = current
  }
  scrollHandler = update
  window.addEventListener('scroll', update, { passive: true })
  update()
  observer = new IntersectionObserver(update, { rootMargin: '-20% 0px -70% 0px' })
  document.querySelectorAll('main section[id]').forEach(section => observer?.observe(section))
})
onBeforeUnmount(() => {
  if (scrollHandler) window.removeEventListener('scroll', scrollHandler)
  observer?.disconnect()
})
function go(id: string) {
  open.value = false
  active.value = id
  if (route.path !== '/') {
    navigateTo(`/#${id}`)
    return
  }
  scrollToId(id)
}
</script>

<template>
  <header :class="['hdr', { scrolled }]">
    <div class="container bar">
      <a href="#home" class="logo" @click.prevent="go('home')">Coco<span class="gold"> Girls</span></a>
      <nav :class="{ open }">
        <a v-for="l in links" :key="l.id" :href="`#${l.id}`" :class="{ on: active === l.id }" @click.prevent="go(l.id)">{{ l.t }}</a>
        <NuxtLink to="/about-us" :class="{ on: route.path === '/about-us' }">About Us</NuxtLink>
        <!-- <a href="#register" class="btn btn-gold" @click.prevent="go('register')">Register Free</a> -->
      </nav>
      <button class="burger" aria-label="Menu" @click="open = !open"><span /><span /><span /></button>
    </div>
  </header>
</template>

<style scoped>
.hdr{position:fixed;inset:0 0 auto;z-index:50;transition:.3s;padding:18px 0}
.hdr.scrolled{background:rgba(20,10,14,.85);backdrop-filter:blur(14px);border-bottom:1px solid var(--line);padding:10px 0}
.bar{display:flex;align-items:center;justify-content:space-between}
.logo{font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:700}
nav{display:flex;gap:24px;align-items:center}
nav a:not(.btn){color:var(--muted);font-weight:500;transition:.2s;position:relative}
nav a:not(.btn):hover,nav a.on{color:var(--gold)}
nav a.on::after{content:'';position:absolute;left:0;right:0;bottom:-6px;height:2px;background:var(--gold);border-radius:2px}
.burger{display:none;background:none;border:0;flex-direction:column;gap:5px;cursor:pointer}
.burger span{width:24px;height:2px;background:var(--text)}
@media(max-width:980px){
  .burger{display:flex}
  nav{position:fixed;inset:64px 0 auto;flex-direction:column;background:var(--bg2);padding:24px;border-bottom:1px solid var(--line);transform:translateY(-140%);transition:.35s}
  nav.open{transform:none}
  nav a.on::after{display:none}
}
</style>
