// Interests & shortlist kept in localStorage until a backend exists.
export function useInterests() {
  const sent = useState<string[]>('interests', () => [])
  const shortlist = useState<string[]>('shortlist', () => [])
  onMounted(() => {
    sent.value = JSON.parse(localStorage.getItem('sb-interests') || '[]')
    shortlist.value = JSON.parse(localStorage.getItem('sb-shortlist') || '[]')
  })
  const save = () => {
    localStorage.setItem('sb-interests', JSON.stringify(sent.value))
    localStorage.setItem('sb-shortlist', JSON.stringify(shortlist.value))
  }
  const sendInterest = (id: string) => { if (!sent.value.includes(id)) sent.value.push(id); save() }
  const toggleShortlist = (id: string) => {
    shortlist.value = shortlist.value.includes(id) ? shortlist.value.filter(x => x !== id) : [...shortlist.value, id]; save()
  }
  return { sent, shortlist, sendInterest, toggleShortlist }
}
