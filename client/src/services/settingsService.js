import { mockSettings } from '../data/mockSettings'
import { createStore } from './storage'

const store = createStore('demo-settings', [mockSettings])
const listeners = new Set()
let current

export function getSettings() {
  current ??= { ...mockSettings, ...store.read()[0] }
  return current
}

export function saveSettings(settings) {
  current = settings
  const kept = store.write([settings])
  listeners.forEach((notify) => notify())
  return kept
}

export function subscribe(notify) {
  listeners.add(notify)
  return () => listeners.delete(notify)
}
