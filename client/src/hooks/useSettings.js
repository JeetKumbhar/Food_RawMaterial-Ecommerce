import { useSyncExternalStore } from 'react'
import { getSettings, subscribe } from '../services/settingsService'

export const useSettings = () => useSyncExternalStore(subscribe, getSettings)
