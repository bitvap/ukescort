<script setup lang="ts">
defineProps<{ items: { q: string; a: string }[] }>()
const open = ref(0)
</script>
<template>
  <div class="faq">
    <div v-for="(f, i) in items" :key="i" :class="['item', { on: open === i }]">
      <button @click="open = open === i ? -1 : i">{{ f.q }}<span>{{ open === i ? '−' : '+' }}</span></button>
      <div class="ans"><p class="muted">{{ f.a }}</p></div>
    </div>
  </div>
</template>
<style scoped>
.item{border-bottom:1px solid var(--line)}
button{width:100%;display:flex;justify-content:space-between;background:none;border:0;color:var(--text);font:600 1.05rem Inter;padding:20px 0;cursor:pointer;text-align:left}
button span{color:var(--gold);font-size:1.4rem}
.ans{display:grid;grid-template-rows:0fr;transition:.35s}.ans p{overflow:hidden}
.on .ans{grid-template-rows:1fr;padding-bottom:18px}
</style>
