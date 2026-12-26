<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps<{ photos: string[], name: string }>()
const baseURL = useRuntimeConfig().app.baseURL
const activeIndex = ref(0)
const failedPhotos = ref<string[]>([])
const carouselElement = ref<HTMLDivElement | null>(null)
let timer: ReturnType<typeof setInterval> | undefined

const images = computed(() => [...new Set(props.photos.filter(photo => photo && !failedPhotos.value.includes(photo)))])
const photoUrl = (photo: string) => /^(?:https?:)?\/\//.test(photo)
  ? photo
  : `${baseURL.endsWith('/') ? baseURL : `${baseURL}/`}${photo.replace(/^\/+/, '')}`
const handleImageError = (photo: string) => {
  failedPhotos.value = [...failedPhotos.value, photo]
}
const checkFailedImages = () => {
  const failed = [...(carouselElement.value?.querySelectorAll<HTMLImageElement>('img') || [])]
    .filter(image => image.complete && image.naturalWidth === 0)
    .map(image => image.dataset.carouselPhoto)
    .filter((photo): photo is string => Boolean(photo))
  if (failed.length) failedPhotos.value = [...new Set([...failedPhotos.value, ...failed])]
}
const showSlide = (index: number) => {
  if (!images.value.length) return
  activeIndex.value = (index + images.value.length) % images.value.length
}
const next = () => showSlide(activeIndex.value + 1)
const previous = () => showSlide(activeIndex.value - 1)
const stop = () => {
  if (timer) clearInterval(timer)
  timer = undefined
}
const start = () => {
  stop()
  if (images.value.length > 1) timer = setInterval(next, 5000)
}
const goTo = (index: number) => {
  showSlide(index)
  start()
}

watch(images, () => {
  activeIndex.value = 0
  start()
})
watch(() => props.photos, () => {
  failedPhotos.value = []
  activeIndex.value = 0
  start()
}, { deep: true })
onMounted(async () => {
  start()
  await nextTick()
  checkFailedImages()
})
onUnmounted(stop)
</script>

<template>
  <div ref="carouselElement" class="profile-carousel" aria-label="Profile image carousel" @mouseenter="stop" @mouseleave="start">
    <div v-if="!images.length" class="profile-image-fallback" role="img" :aria-label="`${name} photos unavailable`">
      {{ name.slice(0, 1) }}
    </div>
    <img
      v-for="(photo, index) in images"
      v-show="activeIndex === index"
      :key="photo"
      :src="photoUrl(photo)"
      :data-carousel-photo="photo"
      :alt="`${name} photo ${index + 1}`"
      loading="eager"
      :fetchpriority="index === 0 ? 'high' : 'auto'"
      decoding="async"
      @error="handleImageError(photo)"
    />
    <template v-if="images.length > 1">
      <button type="button" class="carousel-nav previous" aria-label="Previous profile image" @click="previous">‹</button>
      <button type="button" class="carousel-nav next" aria-label="Next profile image" @click="next">›</button>
      <div class="carousel-dots" aria-label="Choose profile image">
        <button
          v-for="(_, index) in images"
          :key="index"
          type="button"
          :class="{ active: activeIndex === index }"
          :aria-label="`Show profile image ${index + 1}`"
          :aria-current="activeIndex === index ? 'true' : undefined"
          @click="goTo(index)"
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.profile-carousel{position:relative;width:100%;aspect-ratio:21/18;overflow:hidden;border-radius:18px;background:#140a0e}
.profile-carousel img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:contain}
.profile-image-fallback{display:grid;place-items:center;min-height:320px;background:radial-gradient(circle at 30% 20%,#65394d,#140a0e);color:#fff;font-size:6rem;font-weight:700}
.carousel-nav{position:absolute;top:50%;transform:translateY(-50%);width:42px;height:42px;border:1px solid rgba(255,255,255,.45);border-radius:50%;background:rgba(20,10,14,.72);color:#fff;font-size:2rem;line-height:1;cursor:pointer}
.previous{left:12px}.next{right:12px}
.carousel-dots{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;gap:7px;padding:7px 10px;border-radius:999px;background:rgba(20,10,14,.72)}
.carousel-dots button{width:8px;height:8px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.55);cursor:pointer}
.carousel-dots button.active{width:24px;border-radius:999px;background:var(--gold)}
</style>
