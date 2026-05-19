import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import Auth from './components/Auth'
import Feed from './components/Feed'
import PostForm from './components/PostForm'
import Header from './components/Header'

function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-logo">X</div>
      </div>
    )
  }

  if (!session) {
    return <Auth />
  }

  return (
    <div className="app-layout">
      <Header user={session.user} />
      <main className="main-content">
        <div className="feed-container">
          <div className="feed-header">
            <h2>ホーム</h2>
          </div>
          <PostForm user={session.user} />
          <Feed />
        </div>
      </main>
    </div>
  )
}

export default App
