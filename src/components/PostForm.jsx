import { useState } from 'react'
import { supabase } from '../lib/supabase'

const MAX_CHARS = 280

export default function PostForm({ user }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const remaining = MAX_CHARS - content.length
  const isOverLimit = remaining < 0
  const isEmpty = content.trim().length === 0
  const isNearLimit = remaining <= 20 && remaining >= 0

  const getAvatarLetter = (email) => email ? email[0].toUpperCase() : '?'

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isEmpty || isOverLimit || loading) return

    setLoading(true)
    setError(null)

    const { error } = await supabase.from('posts').insert({
      user_id: user.id,
      content: content.trim(),
    })

    if (error) {
      setError(error.message)
    } else {
      setContent('')
    }

    setLoading(false)
  }

  return (
    <div className="post-form">
      <div className="post-form-inner">
        <div className="avatar avatar-blue">
          {getAvatarLetter(user.email)}
        </div>
        <div className="post-form-right">
          <form onSubmit={handleSubmit}>
            <textarea
              className="post-textarea"
              placeholder="いま何してる？"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={3}
              maxLength={MAX_CHARS + 10}
            />
            {error && <p className="post-error">{error}</p>}
            <div className="post-form-footer">
              <div className="char-counter-wrap">
                {content.length > 0 && (
                  <>
                    <svg className="counter-ring" viewBox="0 0 36 36">
                      <circle
                        className="counter-ring-bg"
                        cx="18" cy="18" r="15.9"
                        fill="none"
                        strokeWidth="2.5"
                      />
                      <circle
                        className={`counter-ring-fill ${isOverLimit ? 'over-limit' : isNearLimit ? 'near-limit' : ''}`}
                        cx="18" cy="18" r="15.9"
                        fill="none"
                        strokeWidth="2.5"
                        strokeDasharray={`${Math.min((content.length / MAX_CHARS) * 100, 100)} 100`}
                        strokeLinecap="round"
                        transform="rotate(-90 18 18)"
                      />
                    </svg>
                    {remaining <= 20 && (
                      <span className={`char-count-text ${isOverLimit ? 'over-limit' : isNearLimit ? 'near-limit' : ''}`}>
                        {remaining}
                      </span>
                    )}
                  </>
                )}
              </div>
              <button
                type="submit"
                className="btn-tweet"
                disabled={isEmpty || isOverLimit || loading}
              >
                {loading ? '投稿中...' : 'つぶやく'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
