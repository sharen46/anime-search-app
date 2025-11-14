interface Props {
  page: number
  pages: number
  onPage: (p: number) => void
}

export default function Pagination({ page, pages, onPage }: Props){
  if (pages <= 1) return null
  const prev = () => onPage(Math.max(1, page - 1))
  const next = () => onPage(Math.min(pages, page + 1))

  return (
    <div className="row" style={{ marginTop: 16 }}>
      <button className="btn" onClick={prev} disabled={page===1}>Prev</button>
      <div className="badge">Page {page} / {pages}</div>
      <button className="btn" onClick={next} disabled={page===pages}>Next</button>
    </div>
  )
}
