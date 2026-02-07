import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchExamButtons = createAsyncThunk('examButtons/fetch', async () => {
  const res = await fetch('/api/app-settings');
  const data = await res.json();
  return Array.isArray(data) ? data : [];
});

const examButtonsSlice = createSlice({
  name: 'examButtons',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchExamButtons.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExamButtons.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchExamButtons.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erreur chargement';
      });
  },
});

export default examButtonsSlice.reducer;
