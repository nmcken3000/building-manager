import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getCompanies, getCompanyById } from "../services/companiesService";
import type { Company } from "../types/company";

export const fetchCompanies = createAsyncThunk(
  "companies/fetchAll",
  async () => await getCompanies(),
);

export const fetchCompanyById = createAsyncThunk(
  "companies/fetchById",
  async (id: number) => await getCompanyById(id),
);

interface CompaniesState {
  items: Company[];
  selected: Company | null;
  loading: boolean;
  error: string | null;
}

const initialState: CompaniesState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

const companiesSlice = createSlice({
  name: "companies",
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCompanies.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCompanies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load companies";
      });

    builder
      .addCase(fetchCompanyById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCompanyById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchCompanyById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load company";
      });
  },
});

export const { clearSelected } = companiesSlice.actions;
export default companiesSlice.reducer;
