import { computed, onMounted } from 'vue'
import { useState } from 'nuxt/app'
import { useVisitorLocation } from './useVisitorLocation'
import { fallbackGbpRates } from '../utils/currency'

type CurrencyResponse = {
  rates: Record<string, number>
}

export const useCurrency = () => {
  const visitorLocation = useVisitorLocation()
  const rates = useState<Record<string, number>>('exchange-rates', () => ({ ...fallbackGbpRates }))
  const loaded = useState('exchange-rates-loaded', () => false)

  onMounted(async () => {
    if (loaded.value) return
    loaded.value = true
    try {
      const response = await $fetch<CurrencyResponse>('/api/currency')
      rates.value = { ...fallbackGbpRates, ...response.rates }
    } catch (error) {
      console.error('Currency exchange request failed', error)
    }
  })

  const currencyCode = computed(() => visitorLocation.value.currencyCode || 'GBP')
  const format = (amountGBP: number) => {
    const rate = rates.value[currencyCode.value]
    if (!Number.isFinite(rate) || rate <= 0) {
      console.error(`No GBP exchange rate available for ${currencyCode.value}`)
      return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: 'GBP',
        maximumFractionDigits: 2
      }).format(amountGBP)
    }
    const amount = amountGBP * rate
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currencyCode.value,
      maximumFractionDigits: currencyCode.value === 'JPY' ? 0 : 2
    }).format(amount)
  }

  return { currencyCode, format }
}
