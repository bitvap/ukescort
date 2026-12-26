import { isIP } from 'node:net'
import { defineEventHandler, getHeader } from 'h3'
import { currencyCodeForCountry } from '../../utils/currency'

type IpLocation = {
  city?: string
  country?: string
  continent?: string
  country_code?: string
  success?: boolean
  message?: string
  flag?: {
    img?: string
  }
}

type IpInfoLocation = {
  city?: string
  country?: string
}

const normalizeIp = (ip: string) => ip.trim().replace(/^::ffff:/, '')

const isPrivateIp = (ip: string) => {
  if (ip === '::1' || ip === '0.0.0.0') return true
  if (ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('fe8') || ip.startsWith('fe9') || ip.startsWith('fea') || ip.startsWith('feb')) return true

  const parts = ip.split('.').map(Number)
  if (parts.length !== 4 || parts.some(part => !Number.isInteger(part))) return false

  return parts[0] === 10 ||
    (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
    (parts[0] === 192 && parts[1] === 168) ||
    (parts[0] === 127) ||
    (parts[0] === 169 && parts[1] === 254)
}

export default defineEventHandler(async event => {
  const forwardedFor = getHeader(event, 'x-forwarded-for')
  const requestIp = forwardedFor?.split(',')[0]?.trim() ||
    getHeader(event, 'x-real-ip') ||
    event.node.req.socket.remoteAddress ||
    ''
  const ip = normalizeIp(requestIp)

  if (!ip || isIP(ip) === 0 || isPrivateIp(ip)) {
    return {
      city: '',
      country: 'Europe',
      continent: 'Europe',
      flagUrl: '',
      countryCode: '',
      currencyCode: 'GBP'
    }
  }

  let location: IpLocation | undefined

  try {
    location = await $fetch<IpLocation>(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      timeout: 2500
    })
  } catch (error) {
    console.error(`IP geolocation request failed for ${ip}`, error)
  }

  if (location?.success && location.city?.trim()) {
    const countryCode = location.country_code?.trim().toUpperCase() || ''
    return {
      city: location.city.trim(),
      country: location.country?.trim() || 'Europe',
      continent: location.continent?.trim() || location.country?.trim() || 'Europe',
      flagUrl: location.flag?.img?.trim() || '',
      countryCode,
      currencyCode: currencyCodeForCountry(countryCode)
    }
  }

  if (location && !location.success) {
    console.error(`IP geolocation failed for ${ip}: ${location.message || 'Unknown error'}`)
  }

  try {
    const fallback = await $fetch<IpInfoLocation>(`https://ipinfo.io/${encodeURIComponent(ip)}/json`, {
      timeout: 2500
    })
    const countryCode = fallback.country?.trim()
    const country = location?.country?.trim() ||
      (countryCode ? new Intl.DisplayNames(['en'], { type: 'region' }).of(countryCode) : null) ||
      'Europe'

    return {
      city: fallback.city?.trim() || '',
      country,
      continent: location?.continent?.trim() || country,
      flagUrl: countryCode ? `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png` : '',
      countryCode: countryCode?.toUpperCase() || '',
      currencyCode: currencyCodeForCountry(countryCode || '')
    }
  } catch (error) {
    console.error(`IP geolocation fallback failed for ${ip}`, error)
    return {
      city: '',
      country: location?.country?.trim() || 'Europe',
      continent: location?.continent?.trim() || location?.country?.trim() || 'Europe',
      flagUrl: location?.flag?.img?.trim() || '',
      countryCode: location?.country_code?.trim().toUpperCase() || '',
      currencyCode: currencyCodeForCountry(location?.country_code || '')
    }
  }
})
