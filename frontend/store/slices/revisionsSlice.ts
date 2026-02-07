import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { revisionService, AdaptedRevision, RevisionFilters, CreateRevisionData, UpdateRevisionData } from '../../services/revisionService';

interface RevisionsState {
  items: AdaptedRevision[];
  selected: AdaptedRevision | null;
  isLoading: boolean;
  isSaving: boolean;
  isDeleting: boolean;
  error: string | null;
  filters: RevisionFilters;
  search: string;
}

const initialState: RevisionsState = {
  items: [],
  selected: null,
  isLoading: false,
  isSaving: false,
  isDeleting: false,
  error: null,
  filters: {},
  search: '',
};

export const fetchRevisionsAsync = createAsyncThunk(
  'revisions/fetchAll',
  async (params: (RevisionFilters & { isAdminRequest?: boolean }) | undefined, { rejectWithValue }) => {
    try {
      console.log('🚀 Fetching revisions with params:', params);
      const { isAdminRequest, ...filters } = params || {};
      const data = await revisionService.getAll(filters, isAdminRequest);
      console.log('✅ Revisions fetched successfully:', data);
      return data;
    } catch (e: any) {
      console.error('❌ Error fetching revisions:', e);
      return rejectWithValue(e.message || 'Failed to load revisions');
    }
  }
);

export const fetchRevisionByIdAsync = createAsyncThunk(
  'revisions/fetchOne',
  async (id: number, { rejectWithValue }) => {
    try {
      return await revisionService.getById(id);
    } catch (e: any) {
      return rejectWithValue(e.message || 'Failed to load revision');
    }
  }
);

export const createRevisionAsync = createAsyncThunk(
  'revisions/create',
  async (payload: CreateRevisionData, { rejectWithValue }) => {
    try {
      return await revisionService.create(payload);
    } catch (e: any) {
      return rejectWithValue(e.message || 'Failed to create revision');
    }
  }
);

export const updateRevisionAsync = createAsyncThunk(
  'revisions/update',
  async (params: { id: number; data: UpdateRevisionData }, { rejectWithValue }) => {
    try {
      return await revisionService.update(params.id, params.data);
    } catch (e: any) {
      return rejectWithValue(e.message || 'Failed to update revision');
    }
  }
);

export const deleteRevisionAsync = createAsyncThunk(
  'revisions/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await revisionService.delete(id);
      return id;
    } catch (e: any) {
      return rejectWithValue(e.message || 'Failed to delete revision');
    }
  }
);

// Mettre à jour meeting_link d'une modality (revision)
export const updateRevisionModalityMeetingLinkAsync = createAsyncThunk(
  'revisions/updateModalityMeetingLink',
  async (params: { modalityId: number; meetingLink: string | null }, { rejectWithValue }) => {
    try {
      const modality = await revisionService.updateRevisionModalityMeetingLink(params.modalityId, params.meetingLink);
      return modality; // raw modality api shape
    } catch (e: any) {
      return rejectWithValue(e.message || 'Failed to update modality meeting link');
    }
  }
);

export const deleteRevisionModalityAsync = createAsyncThunk(
  'revisions/deleteModality',
  async (modalityId: number, { rejectWithValue }) => {
    try {
      await revisionService.deleteRevisionModality(modalityId);
      return modalityId;
    } catch (e: any) {
      return rejectWithValue(e.message || 'Failed to delete modality');
    }
  }
);

const revisionsSlice = createSlice({
  name: 'revisions',
  initialState,
  reducers: {
    setRevisionFilters: (state, action: PayloadAction<RevisionFilters>) => {
      state.filters = action.payload;
    },
    setRevisionSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    clearRevisionError: (state) => { state.error = null; },
    clearSelectedRevision: (state) => { state.selected = null; },
  },
  extraReducers: (builder) => {
    builder
      // fetch all
      .addCase(fetchRevisionsAsync.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchRevisionsAsync.fulfilled, (state, action) => { state.isLoading = false; state.items = action.payload; })
      .addCase(fetchRevisionsAsync.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      // fetch one
      .addCase(fetchRevisionByIdAsync.pending, (state) => { state.isLoading = true; state.error = null; state.selected = null; })
      .addCase(fetchRevisionByIdAsync.fulfilled, (state, action) => { state.isLoading = false; state.selected = action.payload; })
      .addCase(fetchRevisionByIdAsync.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      // create
      .addCase(createRevisionAsync.pending, (state) => { state.isSaving = true; state.error = null; })
      .addCase(createRevisionAsync.fulfilled, (state, action) => { state.isSaving = false; state.items.unshift(action.payload); })
      .addCase(createRevisionAsync.rejected, (state, action) => { state.isSaving = false; state.error = action.payload as string; })
      // update
      .addCase(updateRevisionAsync.pending, (state) => { state.isSaving = true; state.error = null; })
      .addCase(updateRevisionAsync.fulfilled, (state, action) => {
        state.isSaving = false;
        const idx = state.items.findIndex(r => r.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
        if (state.selected?.id === action.payload.id) state.selected = action.payload;
      })
      .addCase(updateRevisionAsync.rejected, (state, action) => { state.isSaving = false; state.error = action.payload as string; })
      // delete
      .addCase(deleteRevisionAsync.pending, (state) => { state.isDeleting = true; state.error = null; })
      .addCase(deleteRevisionAsync.fulfilled, (state, action) => { state.isDeleting = false; state.items = state.items.filter(r => r.id !== action.payload); if (state.selected?.id === action.payload) state.selected = null; })
      .addCase(deleteRevisionAsync.rejected, (state, action) => { state.isDeleting = false; state.error = action.payload as string; });

      // update modality meeting link (we must adjust inside adapted structure)
      builder
        .addCase(updateRevisionModalityMeetingLinkAsync.fulfilled, (state, action) => {
          const modality = action.payload as any; // RevisionModalityApi
          // Need to find revisions containing that modality by id (in adapted groups)
          state.items = state.items.map(rev => {
            const newModalities = rev.modalities.map(group => ({
              ...group,
              options: group.options.map(opt => {
                // Adapted options do not have id; so cannot update precisely unless we re-fetch revision
                // For now: if time+day+instructorId match we update meetingLink
                if (opt.day === modality.day && opt.time === modality.time && opt.instructorId === modality.instructor_id) {
                  return { ...opt, meetingLink: modality.meeting_link || undefined };
                }
                return opt;
              })
            }));
            return { ...rev, modalities: newModalities };
          });
          if (state.selected) {
            state.selected = state.items.find(r => r.id === state.selected!.id) || state.selected;
          }
        })
        .addCase(updateRevisionModalityMeetingLinkAsync.rejected, (state, action) => {
          state.error = action.payload as string;
        });

      builder
        .addCase(deleteRevisionModalityAsync.fulfilled, (state, action) => {
          const modalityId = action.payload as number;
          state.items = state.items.map(rev => ({
            ...rev,
            modalities: rev.modalities.map(group => ({
              ...group,
              options: group.options.filter(opt => opt.id !== modalityId)
            }))
          }));
          if (state.selected) {
            state.selected = state.items.find(r => r.id === state.selected!.id) || state.selected;
          }
        })
        .addCase(deleteRevisionModalityAsync.rejected, (state, action) => {
          state.error = action.payload as string;
        });
  }
});

export const { setRevisionFilters, setRevisionSearch, clearRevisionError, clearSelectedRevision } = revisionsSlice.actions;

export const selectRevisionsState = (state: any) => state.revisions as RevisionsState;
export const selectRevisions = (state: any) => selectRevisionsState(state).items;
export const selectRevisionLoading = (state: any) => selectRevisionsState(state).isLoading;
export const selectRevisionError = (state: any) => selectRevisionsState(state).error;
export const selectSelectedRevision = (state: any) => selectRevisionsState(state).selected;

export default revisionsSlice.reducer;
