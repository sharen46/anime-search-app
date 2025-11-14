import { Outlet, Link } from 'react-router-dom'

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <Link to="/" className="link" style={{ fontWeight: 700, fontSize: 20 }}>Anime Search</Link>
        <span className="badge">React · TS · Redux</span>
      </header>
      <Outlet />
      <footer className="center" style={{ marginTop: 24 }}>
        Powered by <a className="link" href="https://docs.api.jikan.moe/" target="_blank">Jikan API</a>
      </footer>
    </div>
  )
}
