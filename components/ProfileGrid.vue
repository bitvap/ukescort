<script setup lang="ts">
import type { Profile } from '~/data/site'
defineProps<{ items: Profile[], visitorCity: string }>()
</script>
<template>
  <div>
    <TransitionGroup name="fade" tag="div" class="grid pgrid"><ProfileCard v-for="p in items" :key="p.id" :p="p" :visitor-city="visitorCity" /></TransitionGroup>
    <p v-if="!items.length" class="muted empty">No profiles match — try widening your search.</p>
  </div>
</template>
<style scoped>
.pgrid{grid-template-columns:minmax(0,1fr);max-width:1140px;margin-inline:auto;gap:20px}
@media(max-width:640px){.pgrid{gap:14px}}
.empty{text-align:center;padding:40px}
.fade-enter-active,.fade-leave-active{transition:.3s}.fade-enter-from,.fade-leave-to{opacity:0;transform:scale(.96)}
</style>
