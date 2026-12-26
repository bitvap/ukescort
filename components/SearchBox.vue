<script setup lang="ts">
import { religions, cities } from '~/data/site'
const f = useFilters()
const ages = Array.from({ length: 40 }, (_, i) => i + 18)
</script>
<template>
  <form class="sb" @submit.prevent="scrollToId('profiles')">
    <label>Looking for<select v-model="f.look"><option>Bride</option><option>Groom</option></select></label>
    <label>Age<span class="pair"><select v-model.number="f.min"><option v-for="a in ages" :key="a">{{ a }}</option></select>
      <em>to</em><select v-model.number="f.max"><option v-for="a in ages" :key="a">{{ a }}</option></select></span></label>
    <label>Religion<select v-model="f.religion"><option value="">Any</option><option v-for="r in religions" :key="r">{{ r }}</option></select></label>
    <label>City<select v-model="f.city"><option value="">Any</option><option v-for="c in cities" :key="c">{{ c }}</option></select></label>
    <button class="btn btn-gold">Search</button>
  </form>
</template>
<style scoped>
.sb{display:grid;grid-template-columns:1fr 1.4fr 1fr 1fr auto;gap:14px;align-items:end;background:rgba(29,16,21,.85);backdrop-filter:blur(12px);border:1px solid var(--line);border-radius:20px;padding:20px}
label{display:flex;flex-direction:column;gap:6px;font-size:.78rem;color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
select{background:var(--bg2);border:1px solid var(--line);color:var(--text);border-radius:10px;padding:.7rem .8rem;font:inherit;text-transform:none;letter-spacing:0;width:100%}
.pair{display:flex;align-items:center;gap:8px}.pair em{font-style:normal}
.btn{height:46px;justify-content:center}
@media(max-width:900px){.sb{grid-template-columns:1fr 1fr}.btn{grid-column:1/-1}}
</style>
