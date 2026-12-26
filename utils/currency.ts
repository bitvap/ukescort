export const fallbackGbpRates: Record<string, number> = {
  GBP: 1,
  USD: 1.27,
  EUR: 1.17,
  INR: 106.5,
  AED: 4.67,
  AUD: 1.96,
  CAD: 1.74,
  NZD: 2.12,
  JPY: 191
}

export const currencyCodeForCountry = (countryCode: string) => {
  const currencies: Record<string, string> = {
    GB: 'GBP', US: 'USD', IN: 'INR', AU: 'AUD', CA: 'CAD', NZ: 'NZD',
    JP: 'JPY', CN: 'CNY', SG: 'SGD', HK: 'HKD', MY: 'MYR', TH: 'THB',
    ID: 'IDR', PH: 'PHP', KR: 'KRW', BD: 'BDT', PK: 'PKR', LK: 'LKR',
    NP: 'NPR', SA: 'SAR', QA: 'QAR', KW: 'KWD', BH: 'BHD', OM: 'OMR',
    TR: 'TRY', ZA: 'ZAR', NG: 'NGN', EG: 'EGP', KE: 'KES', BR: 'BRL',
    MX: 'MXN', AR: 'ARS', CL: 'CLP', CO: 'COP', PE: 'PEN', DK: 'DKK',
    NO: 'NOK', SE: 'SEK', CH: 'CHF', PL: 'PLN', CZ: 'CZK', HU: 'HUF',
    RO: 'RON', RU: 'RUB', UA: 'UAH', IL: 'ILS', AE: 'AED', AF: 'AFN',
    FR: 'EUR', DE: 'EUR', IT: 'EUR', ES: 'EUR', NL: 'EUR', BE: 'EUR',
    PT: 'EUR', IE: 'EUR', AT: 'EUR', FI: 'EUR', GR: 'EUR', LU: 'EUR'
  }
  return currencies[countryCode.toUpperCase()] || 'GBP'
}
