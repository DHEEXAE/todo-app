import { useEffect, useState } from 'react'

export default function InstallPrompt() {
  const [promptEvent, setPromptEvent] = useState(null)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    const onBeforeInstall = (event) => {
      event.preventDefault()
      setPromptEvent(event)
    }
    const onInstalled = () => {
      setInstalled(true)
      setPromptEvent(null)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    if (window.matchMedia('(display-mode: standalone)').matches) setInstalled(true)

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (!promptEvent || installed) return null

  const install = async () => {
    promptEvent.prompt()
    const choice = await promptEvent.userChoice
    if (choice.outcome === 'accepted') setInstalled(true)
    setPromptEvent(null)
  }

  return (
    <button
      type="button"
      className="ghost-button ghost-button--accent"
      onClick={install}
      title="Install this app on your device"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4v10m0 0 4-4m-4 4-4-4M5 19h14" />
      </svg>
      Install
    </button>
  )
}
