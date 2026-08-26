const appTitle = import.meta.env.VITE_APP_TITLE || 'Task Manager Cloud'

export default function Header() {
  return (
    <header className="app-header">
      <h1>{appTitle}</h1>
      <p className="app-subtitle">
        Demo client-side state management &mdash; Pertemuan 15: Deployment &amp; Hosting Aplikasi
        Web di Cloud
      </p>
    </header>
  )
}
