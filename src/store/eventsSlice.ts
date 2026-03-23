import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getEvents, getEventById } from "../services/eventsService";
import type { Event } from "../types/event";

export const fetchEvents = createAsyncThunk(
  "events/fetchAll",
  async () => await getEvents(),
);

export const fetchEventById = createAsyncThunk(
  "events/fetchById",
  async (id: number) => await getEventById(id),
);

interface EventsState {
  items: Event[];
  selected: Event | null;
  // Split into two flags so fetching a single event doesn't affect the list
  // loading state. Previously one shared flag meant fetchEventById.pending
  // would trigger a re-render on the Dashboard while items was mid-update.
  loadingList: boolean;
  loadingDetail: boolean;
  error: string | null;
}

const initialState: EventsState = {
  items: [],
  selected: null,
  loadingList: false,
  loadingDetail: false,
  error: null,
};

const eventsSlice = createSlice({
  name: "events",
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.pending, (state) => {
        state.loadingList = true;
        state.error = null;
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.loadingList = false;
        state.items = action.payload;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.loadingList = false;
        state.error = action.error.message ?? "Failed to load events";
      });

    builder
      .addCase(fetchEventById.pending, (state) => {
        // Only the detail loading flag — does not touch items or loadingList
        state.loadingDetail = true;
        state.error = null;
      })
      .addCase(fetchEventById.fulfilled, (state, action) => {
        state.loadingDetail = false;
        state.selected = action.payload;
      })
      .addCase(fetchEventById.rejected, (state, action) => {
        state.loadingDetail = false;
        state.error = action.error.message ?? "Failed to load event";
      });
  },
});

export const { clearSelected } = eventsSlice.actions;
export default eventsSlice.reducer;
