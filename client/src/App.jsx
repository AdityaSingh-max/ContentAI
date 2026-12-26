import React, { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Sparkle } from 'lucide-react'
import { Button } from '@base-ui/react'
import axios from 'axios'
import api from './api'
import GenerateContent from './pages/GenerateContent'

function AuthScreen(){
  const navigate = useNavigate()
  return (
    <div className='flex min-h-screen items-center justify-center bg-muted/30 p-4'>
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-col items-center justify-center">
          <div className='mb-2 flex size-12 items-center justify-center rounded-2xl bg-gray-800'>
            <Sparkle className='size-6' color='white'/>
          </div>
          <CardTitle className="text-2xl">Welcome to ContentAI</CardTitle>
          <CardDescription>Sign in or create an account to start generating content.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Button onClick={()=>navigate("/login")} className='w-full bg-gray-800 rounded-xl p-1 text-white'>Login</Button>
          <Button onClick={()=>navigate("/register")} variant="outline" className='w-full'>Create Account</Button>
        </CardContent>
      </Card>
    </div>
  )
}

const App = () => {
  const [user,setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const checkAuth = async()=>{
      try {
        const result = await api.get("/api/auth/get-user")
        // console.log(result)
        setUser(result.data.user)
        setLoading(false)
      } catch (error) {
        console.log(error)
        setUser(null)
        setLoading(false)
      }
    }
    checkAuth()
  },[])

  if(loading){
    return(
      <div className='flex min-h-screen items-center justify-center'>
        <div className='size-8 animate-spin rounded-full border-2 border-muted border-t-blue-500'/>
      </div>
    )
  }

  return (
    <Routes>
      <Route path='/' element={user ? <Navigate to="/dashboard" replace/> : <AuthScreen/>}/>
      <Route path='/login' element={user ? <Navigate to="/dashboard" replace/> : <Login onLogin={setUser}/>}/>
      <Route path='/register' element={user ? <Navigate to="/dashboard" replace/> : <Register onLogin={setUser}/>}/>
      <Route path='/dashboard' element={user ? <Dashboard onLogout={setUser}/> : <Navigate to="/" replace/>}/>
      <Route path='/generate' element={user ? <GenerateContent onLogout={setUser}/> : <Navigate to="/" replace/>}/>
      <Route path='*' element={<Navigate to="/" replace/>}/>
    </Routes>
  )
}

export default App