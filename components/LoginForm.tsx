'use client'
import { useState } from 'react'

export default function LoginForm() {
  const [error, setError] = useState('')

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user: form.get('user'), password: form.get('password') }),
    })
    if (res.ok) window.location.href = '/dashboard'
    else setError((await res.json()).error)
  }

  return (
    <form method="post" onSubmit={submit}>
      <input name="user" placeholder="User" aria-label="User" autoComplete="username" required />
      <input name="password" type="password" placeholder="Password" aria-label="Password" autoComplete="current-password" required />
      <button>Sign in</button>
      <p role="alert" className="attack">{error}</p>
    </form>
  )
}
