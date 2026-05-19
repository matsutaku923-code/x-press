import { supabase } from '../lib/supabase'

function getAvatarLetter(email) {
  return email ? email[0].toUpperCase() : '?'
}

function getUserHandle(email) {
  return email ? email.split('@')[0] : 'unknown'
}

export default function Header({ user }) {
  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <header className="sidebar">
      <div className="sidebar-inner">
        <div className="sidebar-logo">
          <span className="x-logo">X</span>
        </div>

        <nav className="sidebar-nav">
          <a className="nav-item active">
            <svg viewBox="0 0 24 24" className="nav-icon" fill="currentColor">
              <path d="M10 3H3v7h7V3zm0 11H3v7h7v-7zm11-11h-7v7h7V3zm0 11h-7v7h7v-7z" />
            </svg>
            <span>ホーム</span>
          </a>
        </nav>

        <div className="sidebar-user">
          <div className="sidebar-user-info">
            <div className="avatar avatar-blue">
              {getAvatarLetter(user.email)}
            </div>
            <div className="sidebar-user-text">
              <span className="sidebar-username">{getUserHandle(user.email)}</span>
              <span className="sidebar-handle">@{getUserHandle(user.email)}</span>
            </div>
          </div>
          <button
            className="btn-logout"
            onClick={handleLogout}
            title="ログアウト"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
