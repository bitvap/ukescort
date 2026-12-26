<script setup lang="ts">
import { computed, ref } from 'vue'
import { profileCatalog } from '../../data/profileCatalog'
import { useInterests } from '../../composables/useInterests'
import { useFilters } from '../../composables/useMatch'
import { useVisitorLocation } from '../../composables/useVisitorLocation'

const f = useFilters()
const q = ref('')
const verifiedOnly = ref(false)
const showShort = ref(false)
const { shortlist } = useInterests()
const visitorLocation = useVisitorLocation()
const locationLabel = computed(() => {
  const city = visitorLocation.value?.city?.trim()
  const country = visitorLocation.value?.country?.trim()
  return [city, country].filter(Boolean).join(', ') || visitorLocation.value.continent
})
const visitorCity = computed(() => visitorLocation.value?.city?.trim() || '')
const results = computed(() => profileCatalog.filter(p =>
  p.gender === f.value.look && p.age >= f.value.min && p.age <= f.value.max &&
  (!f.value.religion || p.religion === f.value.religion) && (!f.value.city || p.city === f.value.city) &&
  (!verifiedOnly.value || p.verified) && (!showShort.value || shortlist.value.includes(p.id)) &&
  (p.name + p.profession + p.community + p.id).toLowerCase().includes(q.value.toLowerCase())))
const reset = () => { f.value = { look: f.value.look, min: 18, max: 57, religion: '', city: '' }; q.value = ''; verifiedOnly.value = false; showShort.value = false }
</script>
<template>
  <section id="profiles" class="sec">
    <div class="head" v-reveal><h2 class="title">Coco's Premium Call Girl in {{ locationLabel }}</h2></div>
    <div class="container">
      <!-- <SearchBox /> -->
      <!-- <div class="tools">
        <input v-model="q" placeholder="Search by name, ID, profession, community…" class="search" />
        <label class="tg"><input v-model="verifiedOnly" type="checkbox" /> Verified only</label>
        <label class="tg"><input v-model="showShort" type="checkbox" /> My shortlist ({{ shortlist.length }})</label>
        <span class="muted count">{{ results.length }} {{ f.look === 'Bride' ? 'bride' : 'groom' }}{{ results.length === 1 ? '' : 's' }}</span>
      </div> -->
      <ProfileGrid :items="results" :visitor-city="visitorCity" />
      <div class="center">
        <button v-if="!results.length" class="btn btn-ghost" @click="reset">Clear filters</button>
      </div>
    </div>
  </section>
</template>
<style scoped>
.head{text-align:center}
.head .title{font-size:clamp(3rem,7vw,5rem)}
.tools{display:flex;flex-wrap:wrap;gap:18px;align-items:center;margin:28px 0}
.search{flex:1;min-width:240px;background:var(--bg2);border:1px solid var(--line);color:var(--text);border-radius:999px;padding:.65rem 1.2rem;outline:none}
.search:focus{border-color:var(--gold)}
.tg{display:flex;gap:6px;align-items:center;color:var(--muted);cursor:pointer}
.count{margin-left:auto}
.center{text-align:center;margin-top:36px}
</style>
