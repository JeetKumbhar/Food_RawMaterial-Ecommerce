// Not real authentication: a demo flag for this browser tab
export const DEMO_LOGIN = { email: 'owner@example.com', password: 'demo1234' }
const KEY = 'demo-admin'
let signedIn = false

export function isSignedIn() {
  try {
    return signedIn || sessionStorage.getItem(KEY) === 'yes'
  } catch {
    return signedIn
  }
}

export function signIn(email, password) {
  if (email.trim().toLowerCase() !== DEMO_LOGIN.email || password !== DEMO_LOGIN.password) return false
  signedIn = true
  try { sessionStorage.setItem(KEY, 'yes') } catch { /* lasts until reload */ }
  return true
}

export function signOut() {
  signedIn = false
  try { sessionStorage.removeItem(KEY) } catch { /* nothing stored */ }
}
