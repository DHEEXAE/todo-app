import { useEffect, useState } from 'react'

/**
 * A small wrapper around localStorage that keeps a piece of React state
 * in sync with it. Storage errors (private mode, quota, disabled cookies)
 * are swallowed so the app still works for the current session.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored === null ? initialValue : JSON.parse(stored)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore: the app keeps working in memory.
    }
  }, [key, value])

  return [value, setValue]
}
