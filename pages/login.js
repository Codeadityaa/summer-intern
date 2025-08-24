import { useState } from 'react';
import Nav from '../components/Nav';
import axios from 'axios';
import Router from 'next/router';
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const submit = async (e) => { e.preventDefault(); try{ const res = await axios.post('/api/auth/login',{ email, password }); localStorage.setItem('token', res.data.token); Router.push('/dashboard'); }catch(err){ alert('Login failed'); } }
  return (<div className='container'><Nav /><h2>Login</h2><form onSubmit={submit} className='card'><input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} /><input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><button type='submit'>Login</button></form></div>)
}
