import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/hooks'
import { fetchDetail, reset } from './detailSlice'

export default function DetailPage(){
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const { item, status, error } = useAppSelector(s => s.detail)

  useEffect(() => {
    if (id) dispatch(fetchDetail(id))
    return () => { dispatch(reset()) }
  }, [id, dispatch])

  if (status === 'loading') return <div className="card center">Loading…</div>
  if (status === 'failed') return <div className="card center">Error: {error}</div>
  if (!item) return null

  return (
    <div className="card">
      <Link to="/" className="link">← Back to search</Link>
      <div className="row" style={{ marginTop: 12, alignItems:'flex-start' }}>
        <img className="img" style={{ maxWidth: 300 }} src={item.images?.jpg?.large_image_url || item.images?.jpg?.image_url} alt={item.title} />
        <div style={{ flex: 1, marginLeft: 16 }}>
          <h2 style={{ marginTop: 0 }}>{item.title}</h2>
          {item.genres?.length ? (
            <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:8 }}>
              {item.genres.map(g => <span key={g.name} className="badge">{g.name}</span>)}
            </div>
          ) : null}
          <p style={{ color:'#c8d4e3' }}>{item.synopsis || 'No synopsis available.'}</p>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginTop: 8 }}>
            {item.type && <span className="badge">{item.type}</span>}
            {typeof item.episodes==='number' && <span className="badge">Episodes: {item.episodes}</span>}
            {typeof item.score==='number' && <span className="badge">Score: {item.score}</span>}
            {item.rating && <span className="badge">{item.rating}</span>}
            {item.status && <span className="badge">{item.status}</span>}
            {item.year && <span className="badge">Year: {item.year}</span>}
          </div>
          {item.trailer?.url && (
            <p style={{ marginTop:12 }}>
              <a className="link" href={item.trailer.url} target="_blank">Watch Trailer</a>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
