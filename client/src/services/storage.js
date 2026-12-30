// A list kept in memory and copied to localStorage when the browser allows it
export function createStore(key, fallback) {
  let cache
  const read = () => {
    if (!cache) {
      try {
        const data = JSON.parse(localStorage.getItem(key))
        cache = Array.isArray(data) ? data : fallback
      } catch {
        cache = fallback
      }
    }
    return cache
  }
  // Returns false if the change will be lost on reload
  const write = (list) => {
    cache = list
    try {
      localStorage.setItem(key, JSON.stringify(list))
      return true
    } catch {
      return false
    }
  }
  return { read, write }
}
