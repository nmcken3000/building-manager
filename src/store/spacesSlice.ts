import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getSpaces, getSpaceById } from "../services/spacesService";
import type { Space } from "../types/space";

export const fetchSpaces = createAsyncThunk(
  "spaces/fetchAll",
  async () => await getSpaces(),
);

export const fetchSpaceById = createAsyncThunk(
  "spaces/fetchById",
  async (id: number) => await getSpaceById(id),
);

interface SpacesState {
  items: Space[];
  selected: Space | null;
  loading: boolean;
  error: string | null;
}

const initialState: SpacesState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

const spacesSlice = createSlice({
  name: "spaces",
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSpaces.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSpaces.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchSpaces.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load spaces";
      });

    builder
      .addCase(fetchSpaceById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSpaceById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchSpaceById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load space";
      });
  },
});

export const { clearSelected } = spacesSlice.actions;
export default spacesSlice.reducer;
