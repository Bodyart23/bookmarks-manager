import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoginPage.css'
import Input from '../input/Input'
import BookmarkLabel from '../bookmark-label/BookmarkLabel'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/lib/getErrorMessage'

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!email.trim() || !password.trim()) {
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      await login(email.trim(), password)
      navigate('/home')
    } catch (err) {
      setError(getErrorMessage(err, 'Login failed'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="layout">
      <div className="card">
        <BookmarkLabel />
        <div className="card-content">
          <div className="content-header">
            <p className="title">Log in to your account</p>
            <p className="description">Welcome back! Please enter your details.</p>
          </div>
          <form className="form" onSubmit={handleSubmit} noValidate>
            {error && <p className="auth-error">{error}</p>}
            <Input
              label="Email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Password"
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="log-in" disabled={submitting}>
              {submitting ? 'Logging in…' : 'Log In'}
            </button>
          </form>
        </div>
        <div className="card-footer">
          <p>
            Forgot password?<span onClick={() => { navigate('/forgot-password', { replace: true }) }}> Reset it</span>
          </p>
          <p>
            Don&apos;t have an account?<span onClick={() => { navigate('/create-account', { replace: true }) }}> Sign up</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
