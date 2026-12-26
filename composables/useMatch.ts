import type { Profile } from '~/data/site'
// Shared single-page state: search filters + the profile open in the modal.
export const useFilters = () => useState('filters', () => ({ look: 'Bride', min: 21, max: 35, religion: '', city: '' }))
export const useOpenProfile = () => useState<Profile | null>('openProfile', () => null)
export const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
