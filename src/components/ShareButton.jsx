import { useEffect, useRef, useState } from 'react'

export default function ShareButton() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const share = async () => {
    const url = window.location.href
    const payload = {
      title: 'My Tasks — by DHEE',
      text: 'A tiny to-do app. Try it:',
      url,
    }

    if (navigator.share) {
      try {
        await navigator.share(payload)
        return
      } catch {
        // User dismissed the share sheet — fall through to copying.
      }
    }

    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable; nothing else to do.
    }
  }

  return (
    <button type="button" className="ghost-button" onClick={share} title="Share this app">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="18" cy="5.5" r="2.3" />
        <circle cx="6" cy="12" r="2.3" />
        <circle cx="18" cy="18.5" r="2.3" />
        <path d="m8.1 10.9 7.8-4.3M8.1 13.1l7.8 4.3" />
      </svg>
      {copied ? 'Copied' : 'Share'}
    </button>
  )
}
