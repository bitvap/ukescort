<script setup lang="ts">
import { profileCatalog } from '~/data/profileCatalog'
import { replaceEurope, useVisitorLocation } from '../../composables/useVisitorLocation'
import { useCurrency } from '../../composables/useCurrency'

const route = useRoute()
const visitorLocation = useVisitorLocation()
const { format } = useCurrency()
const profile = computed(() => profileCatalog.find(p => p.id === String(route.params.id)))
const locationLabel = computed(() => {
  if (!profile.value) return ''
  const city = visitorLocation.value.city?.trim() || profile.value.city
  const country = visitorLocation.value.country?.trim() || profile.value.country || 'United Kingdom'
  return [city, country].filter(Boolean).join(', ')
})
const similarProfiles = computed(() => {
  if (!profile.value) return []
  return profileCatalog
    .filter(p => p.id !== profile.value?.id && p.gender === profile.value?.gender)
    .slice(0, 6)
})
const whatsappLink = computed(() => {
  if (!profile.value) return ''
  const phone = useRuntimeConfig().public.phone.replace(/\D/g, '')
  const message = `Hi, I am interested in ${profile.value.name}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
})
const selectedDuration = ref('1 hour')
const selectedService = ref<'Incall' | 'Outcall'>('Incall')
const paymentOpen = ref(false)
const paymentMethod = ref('UPI')
const rates = computed(() => {
  const sourceRates = profile.value?.rates
  if (sourceRates?.length) {
    return sourceRates.map(rate => ({
      duration: rate.duration,
      incall: rate.incall === undefined ? '-' : format(rate.incall),
      outcall: rate.outcall === undefined ? '-' : format(rate.outcall)
    }))
  }
  const incallOvernight = Number(profile.value?.price?.replace(/\D/g, '')) || 100
  const outcallOvernight = Number(profile.value?.outcallPrice?.replace(/\D/g, '')) || 150
  return [
    { duration: '30 minutes', incall: format(incallOvernight * .6), outcall: format(outcallOvernight * .6) },
    { duration: '1 hour', incall: format(incallOvernight), outcall: format(outcallOvernight) },
    { duration: '2 hours', incall: format(incallOvernight * 1.8), outcall: format(outcallOvernight * 1.8) }
  ]
})
const selectedPrice = computed(() => {
  const selected = rates.value.find(rate => rate.duration === selectedDuration.value)
  return selectedService.value === 'Outcall'
    ? selected?.outcall || '€750'
    : selected?.incall || profile.value?.price || format(100)
})
const basicServices = [
  'Dining', 'Escorting', 'Massage', 'Modelling', 'Phone',
  'Role play', 'Stress Relief', 'Tantric Massage', 'Travel', 'Webcam'
]
const premiumServices = [
  '"A" Levels', 'BDSM', 'DUO', 'Dining', 'Domination', 'Escorting',
  'Fetish', 'French Kiss', 'GFE', 'Massage', 'Modelling', 'OW',
  'OWO', 'PSE', 'Phone', 'Quickie', 'Role play', 'Stress Relief',
  'Strip-tease', 'Tantric Massage', 'Travel', 'WS'
]
const selectedServices = computed(() => {
  const duration = selectedDuration.value
  const service = selectedService.value
  const sourceRate = profile.value?.rates?.find(rate => rate.duration === duration)
  const amount = selectedService.value === 'Outcall'
    ? sourceRate?.outcall || 0
    : sourceRate?.incall || 0
  return {
    title: `${duration} · ${service}`,
    items: profile.value?.services || (amount >= 500 ? premiumServices : basicServices)
  }
})
const paymentLink = computed(() => {
  if (!profile.value) return ''
  const phone = useRuntimeConfig().public.phone.replace(/\D/g, '')
  const message = `Hi, I want to pay ${selectedPrice.value} for ${profile.value.name} (${selectedDuration.value}, ${selectedService.value}).`
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
})
const continuePayment = () => {
  window.open(paymentLink.value, '_blank', 'noopener')
  paymentOpen.value = false
}

useSeoMeta({
  title: computed(() => profile.value ? `${profile.value.name} — Profile` : 'Profile'),
  description: computed(() => profile.value?.about || 'View profile details.')
})
</script>

<template>
  <section class="profile-page">
    <div v-if="profile" class="container">
      <NuxtLink to="/#profiles" class="back">← Back to profiles</NuxtLink>

      <article class="profile-detail">
        <div class="photo-column">
          <ProfileCarousel
            :photos="profile.photos?.length ? profile.photos : profile.photo ? [profile.photo] : []"
            :name="profile.name"
          />
          <p class="about">{{ replaceEurope(profile.about, visitorLocation.continent) }}</p>
          <div class="profile-actions">
            <a :href="whatsappLink" target="_blank" rel="noopener" class="btn whatsapp">💬 WhatsApp</a>
            <button type="button" class="btn pay" @click="paymentOpen = true">💳 Pay {{ selectedPrice }} · {{ selectedService }}</button>
          </div>
        </div>
        <div class="details">
          <span v-if="profile.verified" class="badge">✔ Verified profile</span>
          <h1>{{ profile.name }}</h1>
          <p class="subtitle">
            {{ replaceEurope(profile.profession, visitorLocation.continent) }} ·
            {{ locationLabel }}
            <img v-if="visitorLocation.flagUrl" class="location-flag" :src="visitorLocation.flagUrl" :alt="visitorLocation.country" />
          </p>
          <ProfileDetails :p="profile" />
          <div class="rates">
            <h2>Rates</h2>
            <div class="rates-table">
              <div class="rates-row rates-head"><span>Rates</span><span>Incall</span><span>Outcall</span></div>
              <div v-for="rate in rates" :key="rate.duration" :class="['rates-row', { selected: selectedDuration === rate.duration }]">
                <span>{{ rate.duration }}</span>
                <button type="button" :class="['rate-value', { chosen: selectedDuration === rate.duration && selectedService === 'Incall' }]" @click.stop="selectedDuration = rate.duration; selectedService = 'Incall'">{{ rate.incall }}</button>
                <button type="button" :class="['rate-value', { chosen: selectedDuration === rate.duration && selectedService === 'Outcall' }]" @click.stop="selectedDuration = rate.duration; selectedService = 'Outcall'">{{ rate.outcall }}</button>
              </div>
            </div>
          </div>
          <div class="services">
            <h2>Services</h2>
            <p class="service-title">{{ selectedServices.title }}</p>
            <ul>
              <li v-for="service in selectedServices.items" :key="service">✓ {{ service }}</li>
            </ul>
          </div>
        </div>
      </article>

      <section class="similar">
        <h2>Similar profiles</h2>
        <div class="similar-grid">
          <NuxtLink v-for="item in similarProfiles" :key="item.id" :to="`/profile/${item.id}`" class="similar-card">
            <Avatar :p="item" />
            <div>
              <h3>{{ item.name }}</h3>
              <p>{{ item.profession }}</p>
            </div>
          </NuxtLink>
        </div>
      </section>
    </div>

    <div v-else class="container not-found">
      <h1>Profile not found</h1>
      <NuxtLink to="/#profiles" class="btn btn-gold">Browse profiles</NuxtLink>
    </div>
  </section>

  <Teleport to="body">
    <Transition name="payment">
      <div v-if="paymentOpen" class="payment-overlay" @click.self="paymentOpen = false">
        <div class="payment-dialog" role="dialog" aria-modal="true" aria-label="Payment">
          <button type="button" class="payment-close" aria-label="Close payment" @click="paymentOpen = false">✕</button>
          <p class="payment-label">Secure payment</p>
          <h2>Pay for {{ profile?.name }}</h2>
          <p class="payment-amount">{{ selectedPrice }} <span>{{ selectedDuration }} · {{ selectedService }} payment</span></p>
          <div class="payment-options">
            <button v-for="method in ['UPI', 'Card', 'Net banking']" :key="method" type="button" :class="{ active: paymentMethod === method }" @click="paymentMethod = method">{{ method }}</button>
          </div>
          <button type="button" class="btn btn-gold payment-continue" @click="continuePayment">Continue payment →</button>
          <p class="payment-note">You will be connected to WhatsApp to complete the payment.</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.profile-page{padding:96px 0 64px}
.container{width:min(1100px,calc(100% - 32px));margin-inline:auto}
.back{display:inline-flex;align-items:center;margin-bottom:16px;padding:.45rem .85rem;border:1px solid var(--line);border-radius:999px;color:var(--gold2);background:var(--card)}
.profile-detail{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:24px;align-items:start;padding:20px;background:var(--card);border:1px solid var(--line);border-radius:20px}
.photo-column{min-width:0}
.location-flag{width:22px;height:15px;object-fit:cover;border-radius:2px;margin-left:6px;vertical-align:-2px;box-shadow:0 0 0 1px rgba(255,255,255,.25)}
.details{min-width:0}
.badge{display:inline-block;padding:.35rem .7rem;border-radius:999px;background:#1f8f4e;color:#fff;font-size:.78rem}
h1{font-size:clamp(2.2rem,5vw,3.8rem);line-height:1.05;margin:.35rem 0}
.subtitle{color:var(--gold2);font-size:1.1rem}
.rates{margin-top:16px}
.rates h2{font-size:1.15rem;margin-bottom:8px;color:var(--gold2)}
.rates-table{overflow:hidden;border:1px solid var(--line);border-radius:12px;background:var(--bg2);color:var(--text)}
.rates-row{display:grid;grid-template-columns:1.35fr 1fr 1fr;min-height:34px;align-items:center;border-top:1px solid var(--line)}
.rates-row:first-child{border-top:0}
.rates-row{width:100%;border-left:0;border-right:0;border-bottom:0;background:transparent;color:inherit;font:inherit;cursor:pointer;text-align:left}
.rates-row:hover,.rates-row.selected{background:rgba(224,180,92,.1)}
.rates-row.selected{box-shadow:inset 3px 0 0 var(--gold)}
.rates-row span{padding:.35rem .55rem;text-align:center;font-size:.76rem}
.rates-row span:first-child{text-align:left}
.rate-value{border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;padding:.35rem .55rem;text-align:center;font-size:.76rem}
.rate-value:hover,.rate-value.chosen{color:var(--gold2);background:rgba(224,180,92,.12)}
.rates-head{background:rgba(224,180,92,.14);color:var(--gold2);font-weight:700}
.rates-row:not(.rates-head) span:nth-child(2){color:var(--gold2);font-weight:600}
.services{margin-top:16px;padding:12px;border:1px solid var(--line);border-radius:12px;background:rgba(224,180,92,.055)}
.services h2{font-size:1.15rem;color:var(--gold2)}
.service-title{margin-top:3px;color:var(--muted);font-size:.76rem}
.services ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 12px;margin-top:8px;list-style:none}
.services li{color:var(--text);font-size:.75rem}
.about{color:var(--muted);line-height:1.7;margin:14px 0 0}
.whatsapp{display:inline-flex;background:linear-gradient(135deg,#20b55a,#25d366);color:#fff;border-radius:999px}
.profile-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.pay{display:inline-flex;background:linear-gradient(135deg,var(--gold),var(--gold2));color:#1a1408;border-radius:999px}
.payment-overlay{position:fixed;inset:0;z-index:130;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.78);backdrop-filter:blur(6px)}
.payment-dialog{position:relative;width:min(460px,100%);padding:34px;background:var(--bg);border:1px solid var(--line);border-radius:24px}
.payment-close{position:absolute;top:16px;right:16px;width:38px;height:38px;border:1px solid var(--line);border-radius:50%;background:var(--card);color:var(--text);cursor:pointer}
.payment-label{color:var(--gold);font-size:.75rem;text-transform:uppercase;letter-spacing:.16em;font-weight:600}
.payment-dialog h2{font-size:2rem;margin:.35rem 0 18px}
.payment-amount{font-size:2.2rem;font-weight:700;color:var(--gold2)}
.payment-amount span{display:block;font-size:.78rem;font-weight:400;color:var(--muted)}
.payment-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:24px 0}
.payment-options button{padding:.75rem .5rem;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--text);cursor:pointer;font:inherit}
.payment-options button.active{border-color:var(--gold);background:rgba(224,180,92,.12);color:var(--gold2)}
.payment-continue{width:100%;justify-content:center}
.payment-note{margin-top:12px;color:var(--muted);font-size:.78rem;text-align:center}
.payment-enter-active,.payment-leave-active{transition:.25s}
.payment-enter-from,.payment-leave-to{opacity:0}
.payment-enter-from .payment-dialog,.payment-leave-to .payment-dialog{transform:translateY(18px) scale(.98)}
.similar{margin-top:36px}
.similar h2{font-size:2.2rem;margin-bottom:20px}
.similar-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.similar-card{display:grid;grid-template-columns:92px minmax(0,1fr);gap:14px;align-items:center;padding:10px;background:var(--card);border:1px solid var(--line);border-radius:14px;color:var(--text);text-decoration:none;transition:.2s}
.similar-card:hover{border-color:var(--gold);transform:translateY(-2px)}
.similar-card :deep(.av){width:92px;height:122px;border-radius:10px}
.similar-card h3{font-size:1.15rem}
.similar-card p{color:var(--muted);font-size:.76rem;line-height:1.4;margin-top:5px}
.not-found{text-align:center;padding:80px 0}
.not-found h1{margin-bottom:24px}
@media(max-width:820px){
  .profile-detail{grid-template-columns:1fr;padding:16px}
  .similar-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:560px){
  .profile-page{padding:88px 0 48px}
  .profile-detail{padding:14px}
  .rates-row span{padding:.35rem .25rem;font-size:.68rem}
  .services ul{grid-template-columns:1fr}
  .similar-grid{grid-template-columns:1fr}
  .similar-card{grid-template-columns:82px minmax(0,1fr)}
  .similar-card :deep(.av){width:82px;height:110px}
}
</style>
