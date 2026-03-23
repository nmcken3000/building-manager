import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getPeople, getPersonById } from "../services/peopleService";
import type { Person } from "../types/person";

export const fetchPeople = createAsyncThunk(
  "people/fetchAll",
  async () => await getPeople(),
);

export const fetchPersonById = createAsyncThunk(
  "people/fetchById",
  async (id: number) => await getPersonById(id),
);

interface PeopleState {
  items: Person[];
  selected: Person | null;
  loading: boolean;
  error: string | null;
}

const initialState: PeopleState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

const peopleSlice = createSlice({
  name: "people",
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPeople.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPeople.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchPeople.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load people";
      });

    builder
      .addCase(fetchPersonById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPersonById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchPersonById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load person";
      });
  },
});

export const { clearSelected } = peopleSlice.actions;
export default peopleSlice.reducer;
