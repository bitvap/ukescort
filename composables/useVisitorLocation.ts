import { onMounted } from 'vue'
import { useState } from 'nuxt/app'
import { currencyCodeForCountry } from '../utils/currency'

export type VisitorLocation = {
  city: string
  country: string
  continent: string
  flagUrl: string
  countryCode: string
  currencyCode: string
}

type IpLocation = {
  city?: string
  country?: string
  continent?: string
  country_code?: string
  success?: boolean
  flag?: {
    img?: string
  }
}

type IpInfoLocation = {
  city?: string
  country?: string
}

const fetchJson = async <T>(url: string): Promise<T> => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 2500)
  try {
    const response = await fetch(url, { signal: controller.signal, mode: 'cors' })
    if (!response.ok) throw new Error(`Location request failed with status ${response.status}`)
    return await response.json() as T
  } finally {
    clearTimeout(timeout)
  }
}

export const replaceEurope = (text: string, continent: string) =>
  text.replace(/\bEurope\b/g, continent || 'Europe')

export const useVisitorLocation = () => {
  const location = useState<VisitorLocation>('visitor-location', () => ({
    city: '',
    country: 'Europe',
    continent: 'Europe',
    flagUrl: '',
    countryCode: '',
    currencyCode: 'GBP'
  }))
  const loaded = useState('visitor-location-loaded', () => false)

  onMounted(async () => {
    if (loaded.value) return
    loaded.value = true

    try {
      const ipLocation = await fetchJson<IpLocation>('https://ipwho.is/')
      if (ipLocation.success) {
        const countryCode = ipLocation.country_code?.trim().toUpperCase() || ''
        location.value = {
          city: ipLocation.city?.trim() || '',
          country: ipLocation.country?.trim() || 'Europe',
          continent: ipLocation.continent?.trim() ||
            ipLocation.country?.trim() ||
            'Europe',
          flagUrl: ipLocation.flag?.img?.trim() || '',
          countryCode,
          currencyCode: currencyCodeForCountry(countryCode)
        }
        return
      }
    } catch (error) {
      console.error('Browser IP location request failed', error)
    }

    try {
      const ipInfo = await fetchJson<IpInfoLocation>('https://ipinfo.io/json')
      const countryCode = ipInfo.country?.trim().toUpperCase() || ''
      const country = countryCode
        ? new Intl.DisplayNames(['en'], { type: 'region' }).of(countryCode) || 'Europe'
        : 'Europe'
      if (ipInfo.city?.trim()) {
        location.value = {
          city: ipInfo.city.trim(),
          country,
          continent: country,
          flagUrl: countryCode ? `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png` : '',
          countryCode,
          currencyCode: currencyCodeForCountry(countryCode)
        }
        return
      }
    } catch (error) {
      console.error('Browser IPInfo request failed', error)
    }

    try {
      location.value = await $fetch<VisitorLocation>('/api/location')
    } catch (error) {
      console.error('Server IP location request failed', error)
    }
  })

  return location
}
