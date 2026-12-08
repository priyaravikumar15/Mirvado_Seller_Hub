import { useState } from 'react'
import { api } from '../api.js'
import { Field } from '../components/ui.jsx'
import { BUSINESS_TYPES } from '../util.js'

export default function Login({ onDone }) {
  const [mode, setMode] = useState('login')
  const [f, setF] = useState({ email: '', password: '', business_name: '', shop_slug: '', order_prefix: '', name: '', whatsapp_number: '', business_type: 'Jewellery' })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true)
    try {
      const body = mode === 'login' ? { email: f.email, password: f.password }
        : { ...f, order_prefix: f.order_prefix || f.business_name.replace(/[^a-z]/gi, '').slice(0, 2).toUpperCase() || 'OR' }
      onDone(await api(`/api/auth/${mode}`, { method: 'POST', body, auth: false }))
    } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }

  return (
    <div className="login">
      <form className="login-card" onSubmit={submit}>
        <div className="brand big">Seller Hub</div>
        <p className="muted">Stock, orders, stall billing and shipping in one place, for sellers who sell online and offline.</p>
        {mode === 'register' && <>
          <Field label="Business name"><input value={f.business_name} onChange={set('business_name')} required placeholder="Your business name" /></Field>
          <Field label="What do you sell?"><select value={f.business_type} onChange={set('business_type')}>{BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
          <div className="two">
            <Field label="Shop link" hint="Your shop page address"><input value={f.shop_slug} onChange={set('shop_slug')} required placeholder="yourshop" /></Field>
            <Field label="Order prefix" hint="Order numbers like AB1001"><input value={f.order_prefix} onChange={set('order_prefix')} maxLength={4} placeholder="AB" /></Field>
          </div>
          <div className="two">
            <Field label="Your name"><input value={f.name} onChange={set('name')} required /></Field>
            <Field label="WhatsApp number"><input value={f.whatsapp_number} onChange={set('whatsapp_number')} inputMode="tel" placeholder="98xxxxxxxx" /></Field>
          </div>
        </>}
        <Field label="Email"><input type="email" value={f.email} onChange={set('email')} required autoComplete="email" /></Field>
        <Field label="Password"><input type="password" value={f.password} onChange={set('password')} required minLength={mode === 'register' ? 6 : 1} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></Field>
        {err && <p className="err">{err}</p>}
        <button className="b p full" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create my account'}</button>
        {mode === 'login'
          ? <>
            <button type="button" className="b full" onClick={() => setF({ ...f, email: 'demo@sellerhub.app', password: 'demo1234' })}>Try the demo store</button>
            <p className="muted center">New seller? <button type="button" className="link" onClick={() => setMode('register')}>Create an account</button></p>
          </>
          : <p className="muted center">Have an account? <button type="button" className="link" onClick={() => setMode('login')}>Log in</button></p>}
      </form>
    </div>
  )
}
