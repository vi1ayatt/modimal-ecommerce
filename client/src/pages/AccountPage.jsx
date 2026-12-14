import { useEffect, useState } from 'react'
import { api } from '../lib/api'

export default function AccountPage() {
  const [mode,setMode]=useState('login')
  const [user,setUser]=useState(null)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  useEffect(()=>{if(localStorage.getItem('modimal_token'))api('/api/auth/me').then((result)=>setUser(result.data)).catch(()=>{localStorage.removeItem('modimal_token')})},[])
  const submit=async(event)=>{
    event.preventDefault();setError('');setBusy(true)
    const form=new FormData(event.currentTarget)
    const data=Object.fromEntries(form.entries())
    try{const result=await api(`/api/auth/${mode==='login'?'login':'register'}`,{method:'POST',body:JSON.stringify(data)});localStorage.setItem('modimal_token',result.data.token);setUser(result.data.user);const next=new URLSearchParams(window.location.search).get('next');if(next)window.location.href=next}catch(exception){setError(exception.message)}finally{setBusy(false)}
  }
  if(user)return <main className="page-shell account-page"><span className="eyebrow">YOUR MODIMAL</span><h1>Welcome, {user.name}.</h1><p>Signed in as {user.email}.</p><button className="outline-button" onClick={()=>{localStorage.removeItem('modimal_token');setUser(null)}}>Sign out</button><a className="dark-button" href="/cart">View your bag</a></main>
  return <main className="account-page page-shell"><div className="account-card"><span className="eyebrow">YOUR MODIMAL</span><h1>{mode==='login'?'Welcome back.':'Create an account.'}</h1><p>{mode==='login'?'Sign in to your account to continue.':'Join us for a more considered wardrobe.'}</p><form onSubmit={submit}>{mode==='register'&&<label>Full name<input name="name" autoComplete="name" minLength="2" required/></label>}<label>Email address<input name="email" type="email" autoComplete="email" required/></label><label>Password<input name="password" type="password" autoComplete={mode==='login'?'current-password':'new-password'} minLength="8" required/></label>{error&&<p className="form-error" role="alert">{error}</p>}<button className="add-to-bag" disabled={busy}>{busy?'Please wait…':mode==='login'?'Sign in':'Create account'}</button></form><p className="account-switch">{mode==='login'?"New to Modimal?":"Already have an account?"} <button onClick={()=>{setError('');setMode(mode==='login'?'register':'login')}}>{mode==='login'?'Create an account':'Sign in'}</button></p></div></main>
}
