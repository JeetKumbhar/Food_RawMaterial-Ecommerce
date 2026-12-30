import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Logo from '../../components/common/Logo'
import { DEMO_LOGIN, isSignedIn, signIn } from '../../services/adminService'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState({})

  if (isSignedIn()) return <Navigate to="/admin" replace />

  const submit = (e) => {
    e.preventDefault()
    const found = {}
    if (!email.trim()) found.email = 'Enter your email'
    if (!password) found.password = 'Enter your password'
    if (!found.email && !found.password && !signIn(email, password)) found.password = 'Email or password is incorrect'
    setErrors(found)
    if (!Object.keys(found).length) navigate('/admin', { replace: true })
  }

  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <form noValidate onSubmit={submit} className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-line bg-white p-6">
        <div className="text-primary"><Logo /></div>
        <h1 className="text-2xl font-extrabold">Owner login</h1>
        <p className="rounded-lg bg-page p-3 text-sm">Demo only. Email: {DEMO_LOGIN.email}<br />Password: {DEMO_LOGIN.password}</p>
        <Input label="Email" type="email" autoComplete="off" value={email} error={errors.email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Password" type={show ? 'text' : 'password'} autoComplete="off" value={password} error={errors.password} onChange={(e) => setPassword(e.target.value)} />
        <label className="flex min-h-11 items-center gap-2">
          <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Show password
        </label>
        <Button type="submit">Log in</Button>
      </form>
    </main>
  )
}
