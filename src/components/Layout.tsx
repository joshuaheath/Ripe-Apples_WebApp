import { Link, Outlet } from 'react-router'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-dark">
      <header className="bg-title p-4 text-light">
        <Link to="/" className="font-display text-2xl font-bold">
          🍎 Ripe Apples 🍎
        </Link>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 p-6">
        <Outlet />
      </main>

      <footer className="bg-copyright p-4 text-center text-sm text-light">
        © 2026 Ripe Apples. All rights reserved.
      </footer>
    </div>
  )
}