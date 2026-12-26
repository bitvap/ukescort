<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { navigateTo, useRuntimeConfig } from 'nuxt/app'
import type { Profile } from '../data/site'
import { replaceEurope, useVisitorLocation } from '../composables/useVisitorLocation'
import { useInterests } from '../composables/useInterests'
import { useCurrency } from '../composables/useCurrency'
const props = defineProps<{ p: Profile, visitorCity: string }>()
const visitorLocation = useVisitorLocation()
const { format } = useCurrency()
const { shortlist, toggleShortlist } = useInterests()
const phone = String(useRuntimeConfig().public.phone || '')
const viewProfile = () => navigateTo(`/profile/${props.p.id}`)
const oneHourPrice = computed(() => {
  const oneHour = props.p.rates?.find(rate => rate.duration === '1 hour')
  const incall = oneHour?.incall ??
    (!oneHour?.outcall ? Number(props.p.price?.replace(/\D/g, '')) || undefined : undefined)
  const outcall = oneHour?.outcall ?? (Number(props.p.outcallPrice?.replace(/\D/g, '')) || undefined)
  if (incall) return { type: 'Incall', amount: format(incall) }
  if (outcall) return { type: 'Outcall', amount: format(outcall) }
  return { type: 'Incall', amount: format(100) }
})
const displayCity = computed(() => props.visitorCity || props.p.city)
const displayCountry = computed(() => visitorLocation.value.country || props.p.country || 'United Kingdom')
const displayLocation = computed(() => [displayCity.value, displayCountry.value].filter(Boolean).join(', '))
const paymentOpen = ref(false)
const paymentMethod = ref('UPI')
const whatsappLink = computed(() => {
  const message = `Hi, I am interested in ${props.p.name}.`
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
})
const paymentLink = computed(() => {
  const message = `Hi, I want to make a ₹999 payment for ${props.p.name} via ${paymentMethod.value}.`
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
})
const continuePayment = () => {
  window.open(paymentLink.value, '_blank', 'noopener')
  paymentOpen.value = false
}
watch(paymentOpen, value => {
  document.body.style.overflow = value ? 'hidden' : ''
})
onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>
<template>
  <div>
    <div class="card">
      <button class="media" :aria-label="'View ' + p.name" @click="viewProfile">
        <Avatar :p="p" />
        <span v-if="p.verified" class="badge">✔ Verified</span>
        <span class="recommended">Recommended</span>
      </button>
      <button class="heart" :class="{ on: shortlist.includes(p.id) }" :aria-label="'Shortlist ' + p.name" @click="toggleShortlist(p.id)">♥</button>
      <div class="body">
        <h3>{{ p.name }}</h3>
        <p class="subtitle">
          <span class="profession">{{ replaceEurope(p.profession, visitorLocation.continent) }}</span>
          <span class="city-location">
            ·
            {{ displayLocation }}
            <img v-if="visitorLocation.flagUrl" class="city-flag" :src="visitorLocation.flagUrl" :alt="visitorLocation.country" />
          </span>
        </p>
        <div class="profile-price" :aria-label="`1 hour ${oneHourPrice.type} price ${oneHourPrice.amount}`">
          <span>1 hour · {{ oneHourPrice.type }}</span>
          <strong>{{ oneHourPrice.amount }}</strong>
        </div>
        <div class="extra">
          <p class="about">{{ replaceEurope(p.about, visitorLocation.continent) }}</p>
          <div class="actions">
            <button class="btn btn-gold view" @click="viewProfile">View profile <span>→</span></button>
            <button type="button" class="btn pay" @click="paymentOpen = true"><span>💳</span> Pay</button>
            <a :href="whatsappLink" target="_blank" rel="noopener" class="btn whatsapp"><span>💬</span> WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
    <Teleport to="body">
      <Transition name="payment">
        <div v-if="paymentOpen" class="payment-overlay" @click.self="paymentOpen = false">
          <div class="payment-dialog" role="dialog" aria-modal="true" aria-label="Payment">
            <button type="button" class="payment-close" aria-label="Close payment" @click="paymentOpen = false">✕</button>
            <p class="payment-label">Secure payment</p>
            <h2>Pay for {{ p.name }}</h2>
            <p class="payment-amount">₹999 <span>one-time payment</span></p>
            <div class="payment-options">
              <button v-for="method in ['UPI', 'Card', 'Net banking']" :key="method" type="button" :class="{ active: paymentMethod === method }" @click="paymentMethod = method">
                {{ method }}
              </button>
            </div>
            <button type="button" class="btn btn-gold payment-continue" @click="continuePayment">Continue payment →</button>
            <p class="payment-note">You will be connected to WhatsApp to complete the payment.</p>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
<style scoped>
.card{position:relative;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;transition:.35s;
  display:grid;grid-template-columns:380px minmax(0,1fr)}
.card:hover{transform:translateY(-4px);border-color:var(--gold);box-shadow:0 20px 40px -20px rgba(224,180,92,.35)}
.media{position:relative;display:block;width:100%;background:none;border:0;padding:0;cursor:pointer}
.media :deep(.av){width:380px;height:500px;min-height:0;aspect-ratio:19/25}
.media :deep(.av img){object-fit:cover;object-position:center}
.media :deep(.ini){font-size:6rem}
.badge{position:absolute;top:12px;left:12px;background:#1f8f4e;color:#fff;font-size:.72rem;font-weight:600;padding:.25rem .65rem;border-radius:999px}
.recommended{position:absolute;right:12px;bottom:12px;padding:.32rem .65rem;border-radius:999px;background:linear-gradient(135deg,var(--gold),var(--gold2));color:#1a1408;font-size:.72rem;font-weight:700;box-shadow:0 8px 20px -10px rgba(224,180,92,.8)}
.heart{position:absolute;top:14px;right:14px;width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:rgba(0,0,0,.35);color:#fff;font-size:1.1rem;cursor:pointer;transition:.2s;z-index:1}
.heart.on{background:var(--rose);border-color:var(--rose);transform:scale(1.1)}
.body{padding:26px 28px;font-size:.9rem;display:flex;flex-direction:column;gap:3px;min-width:0}
h3{font-size:2.5rem}
.subtitle{display:flex;align-items:center;min-width:0;color:var(--gold2);font-size:1.25rem;margin-top:6px}
.profession{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.city-location{display:inline-flex;align-items:center;flex-shrink:0;white-space:nowrap;margin-left:.25em}
.city-flag{width:22px;height:15px;object-fit:cover;border-radius:2px;vertical-align:-2px;margin-left:6px;box-shadow:0 0 0 1px rgba(255,255,255,.25)}
.profile-price{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:max-content;margin-top:10px;padding:.55rem 1rem;border:1px solid rgba(224,180,92,.55);border-radius:999px;background:linear-gradient(135deg,rgba(224,180,92,.22),rgba(224,180,92,.08));box-shadow:0 8px 24px -14px rgba(224,180,92,.7)}
.profile-price span{color:var(--muted);font-size:.76rem;text-transform:uppercase;letter-spacing:.08em}
.profile-price strong{color:var(--gold2);font-size:1.15rem;letter-spacing:.02em}
.extra{display:flex;flex-direction:column;gap:12px;margin-top:12px;flex:1}
.about{color:var(--muted);font-size:.86rem;line-height:1.7}
.actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:auto}
.view,.pay,.whatsapp{width:100%;min-height:44px;padding:.65rem .8rem;font-size:.82rem;justify-content:center;text-align:center;border-radius:999px;box-shadow:0 8px 18px -12px rgba(0,0,0,.8);transition:.25s}
.view{grid-column:1/-1}
.view:hover,.pay:hover,.whatsapp:hover{transform:translateY(-2px);filter:brightness(1.08)}
.pay{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#1a1408}
.whatsapp{background:linear-gradient(135deg,#20b55a,#25d366);color:#fff}
.payment-overlay{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.78);backdrop-filter:blur(6px)}
.payment-dialog{position:relative;width:min(460px,100%);padding:34px;background:var(--bg);border:1px solid var(--line);border-radius:24px;box-shadow:0 24px 80px rgba(0,0,0,.55)}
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

/* tablet */
@media(max-width:860px){.media :deep(.av){width:340px;height:450px;min-height:0;aspect-ratio:34/45}.media :deep(.ini){font-size:5rem}}
/* phone: vertical card, full-width photo */
@media(max-width:640px){
  .card{display:flex;flex-direction:column}
  .card:hover{transform:none}
  .media :deep(.av){width:100%;height:auto;min-height:0;aspect-ratio:3/4}
  .media :deep(.ini){font-size:6rem}
  .body{padding:16px 18px 20px}
  h3{font-size:1.9rem}
  .subtitle{font-size:1.05rem}
  .actions{width:100%;grid-template-columns:repeat(2,minmax(0,1fr))}
  .view,.pay,.whatsapp{padding:.65rem .35rem;font-size:.76rem}
}
</style>
