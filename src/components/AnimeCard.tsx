import { Link } from 'react-router-dom'
import { AnimeItem } from '@/types'

export default function AnimeCard({ item }: { item: AnimeItem }) {
  const img = item.images?.jpg?.image_url
  return (
    <div className="card">
      <Link to={`/anime/${item.mal_id}`} className="link">
        {img ? <img className="img" src={img} alt={item.title} loading="lazy"/> : <div className="skeleton"/>}
        <h3 style={{ margin: '10px 0 6px' }}>{item.title}</h3>
      </Link>
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', color:'#9fb0c3', fontSize:12 }}>
        {item.type && <span className="badge">{item.type}</span>}
        {typeof item.episodes === 'number' && <span className="badge">Eps: {item.episodes}</span>}
        {typeof item.score === 'number' && <span className="badge">Score: {item.score}</span>}
      </div>
    </div>
  )
}
