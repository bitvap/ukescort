<script setup lang="ts">
import type { Profile } from '~/data/site'
const props = defineProps<{ p: Profile; size?: 'sm' | 'lg' }>()
const initials = computed(() => props.p.name.split(' ').map(w => w[0]).join('').slice(0, 2))
const hue = computed(() => [...props.p.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) * 137 % 360)
const baseURL = useRuntimeConfig().app.baseURL
const photoUrl = computed(() => {
  if (!props.p.photo) return ''
  if (/^(?:https?:)?\/\//.test(props.p.photo)) return props.p.photo
  return `${baseURL}${props.p.photo.replace(/^\/+/, '')}`
})
</script>
<template>
  <div :class="['av', size]" :style="{ '--h': hue }">
    <img v-if="p.photo" :src="photoUrl" :alt="p.name" :loading="size === 'lg' ? 'eager' : 'lazy'" :fetchpriority="size === 'lg' ? 'high' : 'auto'" decoding="async" />
    <template v-else>
      <span class="ini">{{ initials }}</span>
      <span class="lock">🔒 Photo visible after interest is accepted</span>
    </template>
  </div>
</template>
<style scoped>
.av{position:relative;aspect-ratio:4/5;display:grid;place-items:center;overflow:hidden;
  background:radial-gradient(circle at 30% 20%,hsl(var(--h) 55% 40%),hsl(calc(var(--h) + 40) 50% 18%))}
.av img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center}
.ini{font-family:'Playfair Display',serif;font-size:3.4rem;font-weight:700;color:rgba(255,255,255,.9)}
.lg .ini{font-size:6rem}
@media(max-width:640px){.av:not(.lg) .ini{font-size:2.4rem}.av:not(.lg) .lock{font-size:.58rem;padding:5px}}
.lock{position:absolute;bottom:0;left:0;right:0;padding:8px;font-size:.7rem;text-align:center;background:rgba(0,0,0,.4);color:#ddd}
</style>
