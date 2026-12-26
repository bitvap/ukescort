<script setup lang="ts">
const step = ref(1)
const done = ref(false)
const photoPreview = ref('')
const f = reactive({
  createdBy: 'Self', gender: 'Bride', name: '', dob: '', phone: '', email: '',
  religion: '', community: '', motherTongue: '', city: '', height: '', maritalStatus: 'Never married',
  education: '', profession: '', income: '', diet: 'Vegetarian', about: '', partner: '',
  consentAge: false, consentPublish: false, consentPhoto: false
})
const minAge = computed(() => (f.gender === 'Groom' ? 21 : 18)) // legal marriage age in India
const age = computed(() => {
  if (!f.dob) return 0
  const d = new Date(f.dob), n = new Date()
  return n.getFullYear() - d.getFullYear() - (n < new Date(n.getFullYear(), d.getMonth(), d.getDate()) ? 1 : 0)
})
const ageError = computed(() => f.dob && age.value < minAge.value ? `Minimum legal age to marry for a ${f.gender.toLowerCase()} is ${minAge.value}.` : '')
function onPhoto(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  if (file.size > 5_000_000) { alert('Please choose a photo under 5 MB.'); return }
  photoPreview.value = URL.createObjectURL(file)
}
function next() { if (step.value === 1 && ageError.value) return; step.value++ }
function submit() {
  // TODO: send to your backend / API. Nothing is stored yet.
  done.value = true
}
</script>
<template>
  <section id="register" class="sec alt">
    <div class="head" v-reveal><p class="eyebrow">Register free</p><h2 class="title">Create your profile</h2><p class="muted">Takes about 3 minutes. Your photo stays private until you accept an interest.</p></div>
    <div class="container">
      <div v-if="done" class="card done">
        <h2 class="gold">🎉 Profile submitted!</h2>
        <p class="muted">Our team will verify your details and phone number within 24 hours. You'll be notified once your profile is live.</p>
        <a href="#profiles" class="btn btn-gold">Browse profiles</a>
      </div>
      <form v-else class="card" @submit.prevent="step < 3 ? next() : submit()">
        <ol class="prog"><li v-for="(s, i) in ['Basic', 'Background', 'About & photo']" :key="s" :class="{ on: step >= i + 1 }"><b>{{ i + 1 }}</b>{{ s }}</li></ol>

        <div v-show="step === 1" class="fields">
          <label>Profile for<select v-model="f.createdBy"><option>Self</option><option>Parent</option><option>Sibling</option></select></label>
          <label>Looking to register as<select v-model="f.gender"><option>Bride</option><option>Groom</option></select></label>
          <label>Full name<input v-model="f.name" :required="step === 1" /></label>
          <label>Date of birth<input v-model="f.dob" type="date" :required="step === 1" /><small v-if="ageError" class="err">{{ ageError }}</small></label>
          <label>Mobile number<input v-model="f.phone" type="tel" pattern="[0-9+ ]{10,15}" :required="step === 1" /></label>
          <label>Email<input v-model="f.email" type="email" /></label>
        </div>

        <div v-show="step === 2" class="fields">
          <label>Religion<input v-model="f.religion" :required="step === 2" /></label>
          <label>Community / caste<input v-model="f.community" /></label>
          <label>Mother tongue<input v-model="f.motherTongue" /></label>
          <label>City<input v-model="f.city" :required="step === 2" /></label>
          <label>Height<input v-model="f.height" placeholder="e.g. 5 ft 6 in" /></label>
          <label>Marital status<select v-model="f.maritalStatus"><option>Never married</option><option>Divorced</option><option>Widowed</option></select></label>
          <label>Education<input v-model="f.education" :required="step === 2" /></label>
          <label>Profession<input v-model="f.profession" :required="step === 2" /></label>
          <label>Annual income<select v-model="f.income"><option value="">Prefer not to say</option><option>Below ₹5 LPA</option><option>₹5–10 LPA</option><option>₹10–20 LPA</option><option>₹20+ LPA</option></select></label>
          <label>Diet<select v-model="f.diet"><option>Vegetarian</option><option>Non-vegetarian</option><option>Eggetarian</option><option>Vegan</option></select></label>
        </div>

        <div v-show="step === 3" class="fields one">
          <label>About {{ f.createdBy === 'Self' ? 'yourself' : 'the member' }}<textarea v-model="f.about" rows="4" :required="step === 3" /></label>
          <label>Partner preference<textarea v-model="f.partner" rows="3" /></label>
          <label>Profile photo (optional)
            <input type="file" accept="image/jpeg,image/png,image/webp" @change="onPhoto" />
            <img v-if="photoPreview" :src="photoPreview" class="prev" alt="Preview" />
          </label>
          <div class="consents">
            <label class="ck"><input v-model="f.consentAge" type="checkbox" required /> The member is of legal marriageable age ({{ minAge }}+).</label>
            <label class="ck"><input v-model="f.consentPublish" type="checkbox" required /> The member has personally agreed to this profile being created and listed.</label>
            <label v-if="photoPreview" class="ck"><input v-model="f.consentPhoto" type="checkbox" required /> The photo is of the member, and they consent to sharing it with accepted matches.</label>
          </div>
        </div>

        <div class="nav">
          <button v-if="step > 1" type="button" class="btn btn-ghost" @click="step--">← Back</button>
          <button class="btn btn-gold">{{ step < 3 ? 'Continue →' : 'Submit profile' }}</button>
        </div>
      </form>
    </div>
  </section>
</template>
<style scoped>
.card{max-width:820px;margin:0 auto;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:34px}
.done{text-align:center;display:flex;flex-direction:column;gap:16px;align-items:center}
.prog{list-style:none;display:flex;gap:10px;margin-bottom:30px}
.prog li{flex:1;display:flex;gap:10px;align-items:center;color:var(--muted);font-size:.9rem;padding-bottom:10px;border-bottom:3px solid var(--line)}
.prog li b{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--bg2);font-size:.8rem}
.prog li.on{color:var(--text);border-color:var(--gold)}.prog li.on b{background:var(--gold);color:#1a1408}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:18px}.fields.one{grid-template-columns:1fr}
label{display:flex;flex-direction:column;gap:6px;font-size:.85rem;color:var(--muted)}
input,select,textarea{background:var(--bg2);border:1px solid var(--line);color:var(--text);border-radius:10px;padding:.75rem 1rem;font:inherit;outline:none}
input:focus,select:focus,textarea:focus{border-color:var(--gold)}
.err{color:#e57373}
.prev{width:140px;aspect-ratio:4/5;object-fit:cover;border-radius:12px;margin-top:8px}
.consents{display:flex;flex-direction:column;gap:10px;background:var(--bg2);border-radius:12px;padding:16px}
.ck{flex-direction:row;align-items:flex-start;gap:10px;color:var(--text)}.ck input{margin-top:4px}
.nav{display:flex;justify-content:flex-end;gap:12px;margin-top:28px}
@media(max-width:700px){.fields{grid-template-columns:1fr}.prog{font-size:.75rem}}
</style>
