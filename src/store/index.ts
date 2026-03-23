import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import authReducer from './authSlice';
import buildingsReducer from './buildingsSlice';
import companiesReducer from './companiesSlice';
import spacesReducer from './spacesSlice';
import peopleReducer from './peopleSlice';
import eventsReducer from './eventsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    buildings: buildingsReducer,
    companies: companiesReducer,
    spaces: spacesReducer,
    people: peopleReducer,
    events: eventsReducer,
  },
});

// Infer the store's RootState and AppDispatch types directly from the store itself.
// This means they stay in sync automatically as we add more slices.
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed versions of useDispatch and useSelector.
// Always import these instead of the plain react-redux versions to get
// full TypeScript support for thunks and state shape.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
