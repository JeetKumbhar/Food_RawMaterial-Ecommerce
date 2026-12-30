import { getSettings } from '../services/settingsService'

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', currencyDisplay: getSettings().currencyDisplay,
    minimumFractionDigits: 0, maximumFractionDigits: 2,
  }).format(amount)
