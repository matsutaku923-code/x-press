import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function timeAgo(dateString) {
  const now = new Date()
  const date = new Date(dateString)
  const diffMs = now - date
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSecs < 60) return `${diffSecs}秒前`
  if (diffMins < 60) return `${diffMins}分前`
  if (diffHours < 24) return `${diffHours}時間前`
  if (diffDays < 7) return `${diffDays}日前`

  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function getAvatarLetter(email) {
  return email ? email[0].toUpperCase() : '?'
}

function getUserHandle(email) {
  return email ? email.split('@')[0] : 'unknown'
}

function PostCard({ post }) {
  const email = post.user_email || post.user_id
  const handle = getUserHandle(post.user_email)
  const letter = getAvatarLetter(post.user_email)

  return (
    <article className="post-card">
      <div className="post-card-avatar">
        <div className="avatar">
          {letter}
        </div>
      </div>
      <div className="post-card-body">
        <div className="post-card-header">
          <span className="post-username">{handle}</span>
          <span className="post-handle">@{handle}</span>
          <span className="post-dot">·</span>
          <span className="post-time" title={new Date(post.created_at).toLocaleString('ja-JP')}>
            {timeAgo(post.created_at)}
          </span>
        </div>
        <p className="post-content">{post.content}</p>
      </div>
    </article>
  )
}

export default function Feed() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from('posts')
      .select('id, content, created_at, user_id, user_email')
      .order('created_at', { ascending: false })

    if (error) {
      // If user_email column doesn't exist yet, fall back without it
      const { data: fallback, error: fallbackError } = await supabase
        .from('posts')
        .select('id, content, created_at, user_id')
        .order('created_at', { ascending: false })

      if (fallbackError) {
        setError(fallbackError.message)
      } else {
        setPosts(fallback || [])
      }
    } else {
      setPosts(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchPosts()

    const channel = supabase
      .channel('public:posts')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'posts' },
        () => {
          fetchPosts()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  if (loading) {
    return (
      <div className="feed-loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="feed-error">
        <p>エラーが発生しました: {error}</p>
        <button className="btn-secondary" onClick={fetchPosts}>再試行</button>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="feed-empty">
        <div className="feed-empty-icon">💬</div>
        <h3>まだ投稿がありません</h3>
        <p>最初のつぶやきを投稿してみましょう！</p>
      </div>
    )
  }

  return (
    <div className="feed">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}
