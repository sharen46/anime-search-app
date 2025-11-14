import { useCallback, useEffect } from 'react'
import SearchBar from '@/components/SearchBar'
import AnimeCard from '@/components/AnimeCard'
import Pagination from '@/components/Pagination'
import SkeletonCard from '@/components/SkeletonCard'
import { useAppDispatch, useAppSelector } from '@/hooks'
import { fetchSearch, setPage, setQuery } from './searchSlice'

export default function SearchPage(){
  const dispatch = useAppDispatch()
  const { query, page, pages, items, status, error, total } = useAppSelector(s => s.search)

  const trigger = useCallback((q: string, controller: AbortController) => {
    dispatch(fetchSearch({ q, page: 1, signal: controller.signal }))
  }, [dispatch])

  useEffect(() => {
    const controller = new AbortController()
    dispatch(fetchSearch({ q: '', page: 1, signal: controller.signal }))
    return () => controller.abort()
  }, [dispatch])

  const onPage = (p: number) => {
    const controller = new AbortController()
    dispatch(setPage(p))
    dispatch(fetchSearch({ q: query, page: p, signal: controller.signal }))
  }

  return (
    <div className="card">
      <SearchBar
        value={query}
        onChange={(v) => dispatch(setQuery(v))}
        onDebounced={trigger}
      />

      {status === 'failed' && <div className="center">Error: {error}</div>}

      {status === 'loading' && (
        <div className="grid" style={{ marginTop: 16 }}>
          {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i}/>) }
        </div>
      )}

      {status !== 'loading' && items.length === 0 && (
        <div className="center" style={{ marginTop: 12 }}>
          {query ? `No results for "${query}"` : 'Try searching for your favorite anime!'}
        </div>
      )}

      {items.length > 0 && (
        <>
          <div className="row" style={{ marginTop: 12 }}>
            <div className="badge">Total: {total}</div>
            <div className="badge">Showing page {page}</div>
          </div>
          <div className="grid" style={{ marginTop: 12 }}>
            {items.map(a => <AnimeCard key={a.mal_id} item={a} />)}
          </div>
          <Pagination page={page} pages={pages} onPage={onPage} />
        </>
      )}
    </div>
  )
}
