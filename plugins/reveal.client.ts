export default defineNuxtPlugin((nuxtApp) => {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
  nuxtApp.vueApp.directive('reveal', { mounted: el => { el.classList.add('reveal'); io.observe(el) } })
})
