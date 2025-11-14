import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { AnimeItem } from '@/types'

export type SearchState = {
  query: string
  page: number
  pages: number
  total: number
  items: AnimeItem[]
  status: 'idle'|'loading'|'succeeded'|'failed'
  error?: string
}

const initialState: SearchState = {
  query: '', page: 1, pages: 1, total: 0, items: [], status: 'idle'
}

export const fetchSearch = createAsyncThunk(
  'search/fetch',
  async (params: { q: string, page: number, signal: AbortSignal }) => {
    const url = new URL('https://api.jikan.moe/v4/anime')
    if (params.q) url.searchParams.set('q', params.q)
    url.searchParams.set('page', String(params.page))
    url.searchParams.set('sfw', 'true')

    const res = await fetch(url, { signal: params.signal })
    if (!res.ok) {
      const text = await res.text()
      throw new Error(`API ${res.status}: ${text || 'Request failed'}`)
    }
    const json = await res.json()
    const items: AnimeItem[] = json.data || []
    const pagination = json.pagination || { last_visible_page: 1, items: { total: items.length } }
    return {
      items,
      page: params.page,
      pages: pagination.last_visible_page ?? 1,
      total: pagination.items?.total ?? items.length,
      q: params.q,
    }
  }
)

const slice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>){
      state.query = action.payload
      state.page = 1
    },
    setPage(state, action: PayloadAction<number>){ state.page = action.payload },
    reset(state){ Object.assign(state, initialState) },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchSearch.pending, (state) => {
        state.status = 'loading'; state.error = undefined
      })
      .addCase(fetchSearch.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload.items
        state.page = action.payload.page
        state.pages = action.payload.pages
        state.total = action.payload.total
        state.query = action.payload.q
      })
      .addCase(fetchSearch.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  }
})

export const { setQuery, setPage, reset } = slice.actions
export default slice.reducer
