import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { AnimeDetail } from '@/types'

type DetailState = { status: 'idle'|'loading'|'succeeded'|'failed', item?: AnimeDetail, error?: string }
const initialState: DetailState = { status: 'idle' }

export const fetchDetail = createAsyncThunk(
  'detail/fetch',
  async (id: string | number) => {
    const res = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`)
    if (!res.ok) throw new Error(`API ${res.status}`)
    const json = await res.json()
    return json.data as AnimeDetail
  }
)

const slice = createSlice({
  name: 'detail', initialState, reducers: { reset: () => initialState },
  extraReducers: b => {
    b.addCase(fetchDetail.pending, s => { s.status='loading'; s.error=undefined })
     .addCase(fetchDetail.fulfilled, (s, a) => { s.status='succeeded'; s.item=a.payload })
     .addCase(fetchDetail.rejected, (s, a) => { s.status='failed'; s.error=a.error.message })
  }
})

export const { reset } = slice.actions
export default slice.reducer
