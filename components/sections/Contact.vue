<script setup lang="ts">
const form = reactive({ name: '', phone: '', subject: 'Help with registration', msg: '' })
const sent = ref(false)
const { phone } = useRuntimeConfig().public
function submit() {
  const text = `Name: ${form.name}\nPhone: ${form.phone}\nSubject: ${form.subject}\n${form.msg}`
  window.open(`https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank')
  sent.value = true
}
</script>
<template>
  <section id="contact" class="sec">
    <div class="head" v-reveal><p class="eyebrow">Contact</p><h2 class="title">We're here to help</h2><p class="muted">Questions about registration, plans or safety? Reach out any time.</p></div>
    <div class="container wrap">
      <div>
        <div class="box"><b>📞 Phone / WhatsApp</b><a :href="`tel:${phone}`" class="muted">{{ phone }}</a></div>
        <div class="box"><b>🕘 Hours</b><span class="muted">Mon–Sat, 9 am – 8 pm</span></div>
        <div class="box"><b>🛡️ Report a profile</b><span class="muted">Use the "Report" link on any profile, or message us — reviewed within 24 hours.</span></div>
      </div>
      <form @submit.prevent="submit">
        <label>Name<input v-model="form.name" required /></label>
        <label>Phone<input v-model="form.phone" type="tel" required /></label>
        <!-- <label>Subject<select v-model="form.subject"><option>Help with registration</option><option>Membership plans</option><option>Profile verification</option><option>Report a concern</option><option>Other</option></select></label> -->
        <label>Message<textarea v-model="form.msg" rows="4" /></label>
        <button class="btn btn-gold">Send via WhatsApp</button>
        <p v-if="sent" class="ok">✓ Opening WhatsApp…</p>
      </form>
    </div>
  </section>
</template>
<style scoped>
.wrap{display:grid;grid-template-columns:1fr 1fr;gap:60px}
.box{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 20px;margin-bottom:16px}
form{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:30px;display:flex;flex-direction:column;gap:16px}
label{display:flex;flex-direction:column;gap:6px;font-size:.85rem;color:var(--muted)}
input,select,textarea{background:var(--bg2);border:1px solid var(--line);color:var(--text);border-radius:10px;padding:.75rem 1rem;font:inherit;outline:none}
input:focus,select:focus,textarea:focus{border-color:var(--gold)}
.ok{color:#25d366}
@media(max-width:820px){.wrap{grid-template-columns:1fr}}
</style>
