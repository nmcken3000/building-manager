// Redux slice for the Buildings feature.
// Manages the list of buildings and the currently selected building detail.
// createAsyncThunk handles the fetch lifecycle: pending → fulfilled/rejected.

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getBuildings, getBuildingById } from "../services/buildingsService";
import type { Building } from "../types/building";

// ---- Async thunks --------------------------------------------------------

// Fetch all buildings — used on the BuildingList page
export const fetchBuildings = createAsyncThunk(
  "buildings/fetchAll",
  async () => {
    // Any error thrown here is caught by RTK and triggers the rejected case
    return await getBuildings();
  },
);

// Fetch a single building by id — used on the BuildingDetail page
export const fetchBuildingById = createAsyncThunk(
  "buildings/fetchById",
  async (id: number) => {
    return await getBuildingById(id);
  },
);

// ---- State ---------------------------------------------------------------

interface BuildingsState {
  items: Building[];
  selected: Building | null;
  loading: boolean;
  error: string | null;
}

const initialState: BuildingsState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

// ---- Slice ---------------------------------------------------------------

const buildingsSlice = createSlice({
  name: "buildings",
  initialState,
  reducers: {
    // Clears the selected building when navigating away from a detail page.
    // Prevents stale data flashing when navigating between detail views.
    clearSelected(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    // -- fetchBuildings
    builder
      .addCase(fetchBuildings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBuildings.fulfilled, (state, action) => {
        state.loading = false;
        // action.payload is the return value of the thunk — typed as Building[]
        state.items = action.payload;
      })
      .addCase(fetchBuildings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load buildings";
      });

    // -- fetchBuildingById
    builder
      .addCase(fetchBuildingById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBuildingById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchBuildingById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load building";
      });
  },
});

export const { clearSelected } = buildingsSlice.actions;
export default buildingsSlice.reducer;
