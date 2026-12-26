import { defineEventHandler } from 'h3'
import { fallbackGbpRates } from '../../utils/currency'

type CurrencyResponse = {
  result?: string
  rates?: Record<string, number>
}

export default defineEventHandler(async () => {
  try {
    const response = await $fetch<CurrencyResponse>('https://open.er-api.com/v6/latest/GBP', {
      timeout: 2500
    })
    if (response.result === 'success' && response.rates) {
      return {
        rates: {
          ...fallbackGbpRates,
          ...Object.fromEntries(
            Object.entries(response.rates).filter(([, rate]) =>
              typeof rate === 'number' && Number.isFinite(rate) && rate > 0
            )
          )
        }
      }
    }
  } catch (error) {
    console.error('Currency exchange request failed', error)
  }

  return { rates: fallbackGbpRates }
})
