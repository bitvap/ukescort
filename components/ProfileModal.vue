<script setup lang="ts">
import { replaceEurope, useVisitorLocation } from '../composables/useVisitorLocation'

const open = useOpenProfile()
const visitorLocation = useVisitorLocation()
const panel = ref<HTMLElement>()
const paymentOpen = ref(false)
const paymentMethod = ref('UPI')
const { phone } = useRuntimeConfig().public
const whatsappLink = computed(() => {
  if (!open.value) return ''
  const message = `Hi, I am interested in ${open.value.name}.`
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
})
const paymentLink = computed(() => {
  if (!open.value) return ''
  const message = `Hi, I want to make a ₹999 payment for ${open.value.name} via ${paymentMethod.value}.`
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
})
const close = () => (open.value = null)
const closePayment = () => (paymentOpen.value = false)
const continuePayment = () => {
  window.open(paymentLink.value, '_blank', 'noopener')
  closePayment()
}
const key = (e: KeyboardEvent) => {
  if (e.key !== 'Escape') return
  if (paymentOpen.value) closePayment()
  else close()
}
watch([open, paymentOpen], ([profile, payment]) => {
  document.body.style.overflow = profile || payment ? 'hidden' : ''
  nextTick(() => panel.value?.scrollTo(0, 0))
})
onMounted(() => window.addEventListener('keydown', key))
onBeforeUnmount(() => window.removeEventListener('keydown', key))
onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>
<template>
  <Teleport to="body">
    <Transition name="m">
      <div v-if="open" class="ov" @click.self="close">
        <div ref="panel" class="panel" role="dialog" aria-modal="true" :aria-label="open.name">
          <button class="x" aria-label="Close" @click="close">✕</button>
          <div class="top">
            <div class="photo"><Avatar :p="open" size="lg" /></div>
            <div class="details">
              <h2>{{ open.name }}</h2>
              <p class="sub">{{ replaceEurope(open.profession, visitorLocation.continent) }} · {{ open.city }}</p>
              <p class="about">{{ replaceEurope(open.about, visitorLocation.continent) }}</p>
              <div class="actions">
                <a :href="whatsappLink" target="_blank" rel="noopener" class="btn whatsapp"><span>💬</span> WhatsApp</a>
                <button type="button" class="btn pay" @click="paymentOpen = true"><span>💳</span> Pay</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
  <Teleport to="body">
    <Transition name="payment">
      <div v-if="paymentOpen" class="payment-overlay" @click.self="closePayment">
        <div class="payment-dialog" role="dialog" aria-modal="true" aria-label="Payment">
          <button type="button" class="payment-close" aria-label="Close payment" @click="closePayment">✕</button>
          <p class="payment-label">Secure payment</p>
          <h2>Pay for {{ open?.name }}</h2>
          <p class="payment-amount">₹999 <span>one-time payment</span></p>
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
.ov{position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.75);backdrop-filter:blur(6px);display:grid;place-items:center;padding:20px}
.panel{position:relative;width:min(1000px,100%);max-height:96vh;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;background:var(--bg);border:1px solid var(--line);border-radius:24px;padding:24px}
.panel::-webkit-scrollbar{display:none}
.x{position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--text);cursor:pointer;z-index:2}
.top{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:24px;align-items:center}
.photo{border-radius:var(--radius);overflow:hidden;border:1px solid var(--line)}
.photo :deep(.av){width:100%;height:auto;max-width:100%;margin-inline:auto;display:block;aspect-ratio:auto}
.photo :deep(.av img){position:static;width:100%;height:auto;object-fit:contain;object-position:center}
.details h2{font-size:clamp(2.2rem,5vw,3.6rem);line-height:1.1}
.sub{color:var(--gold2);font-size:1.05rem;margin-top:10px}
.about{color:var(--muted);font-size:1rem;line-height:1.8;margin-top:24px}
.actions{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:28px}
.actions .btn{min-height:46px;justify-content:center;border-radius:999px}
.whatsapp{background:linear-gradient(135deg,#20b55a,#25d366);color:#fff}
.pay{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#1a1408}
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
.m-enter-active,.m-leave-active{transition:.25s}.m-enter-from,.m-leave-to{opacity:0}
.m-enter-from .panel{transform:translateY(20px)}
@media(max-width:820px){.panel{padding:16px}.top{grid-template-columns:1fr;gap:16px}.photo :deep(.av){width:100%;height:auto}.details h2{font-size:2.2rem}.about{margin-top:14px}.actions{margin-top:18px;grid-template-columns:1fr 1fr}}
</style>
