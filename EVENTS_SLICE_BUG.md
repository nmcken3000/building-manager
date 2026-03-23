# Bug Fix — Events Slice Shared Loading Flag

## What was wrong

`fetchEvents` (list) and `fetchEventById` (detail) shared one `loading` flag in the slice.

When you visited an event detail page and then navigated back to Dashboard:

1. `fetchEventById.pending` fired → set `loading = true`
2. Dashboard rendered — `events.items` was in a bad state mid-update
3. Line 55 in Dashboard called `events.items.filter(...)` unconditionally
4. `filter is not a function` 💥

The problem was that **one thunk's loading state could corrupt another thunk's data read**.

---

## The sequence that caused it

```
User visits /events/1 (EventDetail)
        ↓
fetchEventById dispatched
        ↓
fetchEventById.PENDING fires
        ↓
state.loading = true   ← ⚠️ shared flag flipped
        ↓
User navigates to /dashboard before request resolves
        ↓
Dashboard renders
        ↓
events.items.filter(...)  ← 💥 called while items is in bad state
```

---

## eventsSlice.ts — before vs after

### State shape

```ts
// ❌ BEFORE — one shared loading flag
interface EventsState {
  items: Event[];
  selected: Event | null;
  loading: boolean;       // used by BOTH thunks
  error: string | null;
}
```

```ts
// ✅ AFTER — separate flags, each thunk owns its own
interface EventsState {
  items: Event[];
  selected: Event | null;
  loadingList: boolean;   // only fetchEvents touches this
  loadingDetail: boolean; // only fetchEventById touches this
  error: string | null;
}
```

---

### extraReducers

```ts
// ❌ BEFORE — both thunks set the same flag
.addCase(fetchEvents.pending, (state) => {
  state.loading = true;   // ← same flag
})
.addCase(fetchEvents.fulfilled, (state, action) => {
  state.loading = false;  // ← same flag
  state.items = action.payload;
})

.addCase(fetchEventById.pending, (state) => {
  state.loading = true;   // ← same flag — this is the one that caused the crash
})
.addCase(fetchEventById.fulfilled, (state, action) => {
  state.loading = false;  // ← same flag
  state.selected = action.payload;
})
```

```ts
// ✅ AFTER — each thunk has its own flag, no interference
.addCase(fetchEvents.pending, (state) => {
  state.loadingList = true;
})
.addCase(fetchEvents.fulfilled, (state, action) => {
  state.loadingList = false;
  state.items = action.payload;
})

.addCase(fetchEventById.pending, (state) => {
  state.loadingDetail = true;   // only touches detail flag
})
.addCase(fetchEventById.fulfilled, (state, action) => {
  state.loadingDetail = false;  // only touches detail flag
  state.selected = action.payload;
  // items is never touched here — Dashboard is now safe
})
```

---

## Files changed and what was updated in each

| File | Change |
|---|---|
| `src/store/eventsSlice.ts` | Split `loading` into `loadingList` and `loadingDetail` |
| `src/features/events/EventList.tsx` | Reads `loadingList` instead of `loading` |
| `src/features/events/EventDetail.tsx` | Reads `loadingDetail` instead of `loading` |
| `src/features/dashboard/Dashboard.tsx` | Reads `loadingList` for the stat card |

---

## The rule this teaches

> **Any time two async thunks share a slice, give each one its own loading flag — unless you explicitly want one to block the other.**

A shared `loading` flag means any in-flight request can trigger a re-render that
affects components which depend on the other thunk's data. For a list + detail
pattern (which every feature in this app uses), separate flags are always correct.
