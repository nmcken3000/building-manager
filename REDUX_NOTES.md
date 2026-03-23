# Understanding Redux Toolkit — createSlice & createAsyncThunk

## What Redux actually is

Redux is just one JavaScript object that holds your entire app's data:

```ts
{
  auth: { loggedIn: true, user: {...} },
  buildings: { items: [...], loading: false },
  events: { items: [...], loading: false },
}
```

That's it. The whole store is that object. Every component in the app can read from it. The rule is: **you can never change it directly**. You have to send a message describing what happened, and a function decides how the state should change in response.

That message is called an **action**. That function is called a **reducer**.

---

## The simplest possible example

Imagine a counter. The state is just `{ count: 0 }`.

You send actions like `{ type: "increment" }` or `{ type: "decrement" }`.

The reducer receives the current state and the action, and returns the new state:

```ts
function counterReducer(state = { count: 0 }, action) {
  if (action.type === "increment") {
    return { count: state.count + 1 }
  }
  return state
}
```

That's all Redux fundamentally is. A function that takes `(currentState, action)` and returns `newState`.

---

## So what is `createSlice`?

In old Redux, for every feature you had to manually write:
- The action type strings (`"buildings/fetchAll"`)
- The action creator functions (`fetchBuildings()`)
- The reducer with a switch statement

For a real app with 10 features that's hundreds of lines of boilerplate that all looks the same.

`createSlice` generates all three from one object. You give it:
1. A name
2. The initial state
3. The reducers (functions that describe how state changes)

And it hands back the action creators and the reducer automatically. Here's the counter rewritten with `createSlice`:

```ts
const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 0 },
  reducers: {
    // "increment" is both the function name AND generates the action type "counter/increment"
    increment(state) {
      state.count += 1  // looks like mutation — Immer makes this safe (see below)
    },
    decrement(state) {
      state.count -= 1
    },
  },
})

// createSlice generated these for you — you didn't write them:
export const { increment, decrement } = counterSlice.actions
export default counterSlice.reducer
```

When you call `dispatch(increment())`, Redux sends `{ type: "counter/increment" }` to the reducer. `createSlice` wired that up — you never wrote the string or the switch case.

### Why does `state.count += 1` look like mutation?

Old Redux required you to return a new object every time:

```ts
// Old Redux — immutability by hand
case "increment":
  return { ...state, count: state.count + 1 }
```

RTK includes a library called **Immer** which wraps the state in a Proxy. It intercepts your "mutations" and produces a new immutable object behind the scenes. The Redux store still gets a new reference — Immer just lets you write it as if you're mutating, because that's easier to read.

---

## So what is `createAsyncThunk`?

The `createSlice` pattern above only works for synchronous, instant changes. But fetching data from an API takes time. You can't do `await` inside a reducer — reducers must be pure, synchronous functions.

`createAsyncThunk` solves this by wrapping your async work and automatically dispatching three actions:

- `pending` — the moment you call it (request has started)
- `fulfilled` — when the async function resolves (data came back)
- `rejected` — if it throws (request failed)

```ts
export const fetchBuildings = createAsyncThunk(
  "buildings/fetchAll",  // prefix used to name the three actions in DevTools
  async () => {
    return await getBuildings()  // just return the data — RTK handles the rest
  }
)
```

When you call `dispatch(fetchBuildings())`, RTK automatically dispatches:
1. `{ type: "buildings/fetchAll/pending" }`
2. Then, when the promise resolves: `{ type: "buildings/fetchAll/fulfilled", payload: [...buildings] }`
3. Or, if it throws: `{ type: "buildings/fetchAll/rejected", error: ... }`

You never dispatch those manually. You just return the data.

---

## Where `extraReducers` comes in

Those three auto-generated actions aren't inside the slice — they were created above it by `createAsyncThunk`. So you can't handle them in the `reducers` section. That's what `extraReducers` is for: "I want to respond to these actions that were defined elsewhere."

```ts
extraReducers: (builder) => {
  builder
    .addCase(fetchBuildings.pending, (state) => {
      state.loading = true   // show a spinner
    })
    .addCase(fetchBuildings.fulfilled, (state, action) => {
      state.loading = false
      state.items = action.payload  // payload is the array returned by the thunk
    })
    .addCase(fetchBuildings.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message  // show an error message
    })
}
```

`action.payload` in the fulfilled case is exactly whatever you returned from the `createAsyncThunk` function — in this case, the array of buildings.

### `reducers` vs `extraReducers` — the one-line rule

| | `reducers` | `extraReducers` |
|---|---|---|
| **Used for** | Actions this slice owns | Actions defined outside this slice |
| **Example** | `clearSelected` | `fetchBuildings.fulfilled` |

---

## The full picture

```
User visits /buildings
       ↓
BuildingList calls dispatch(fetchBuildings())
       ↓
createAsyncThunk fires → dispatches "pending"
       ↓                    → state.loading = true → spinner shows
getBuildings() runs (axios → MSW → returns data)
       ↓
Promise resolves → dispatches "fulfilled" with payload
       ↓                    → state.loading = false, state.items = buildings
Component re-renders with the data
```

---

## How it maps to old Redux

| Old Redux | RTK equivalent |
|---|---|
| Action type constants | Generated from `createSlice` name + reducer name |
| Action creator functions | `slice.actions.increment` etc — auto-generated |
| Switch statement in reducer | `reducers` object in `createSlice` |
| Manual thunk with try/catch | `createAsyncThunk` |
| Separate pending/success/failure actions | `.pending`, `.fulfilled`, `.rejected` — auto-generated |
| Spread operator for immutability | Direct mutation via Immer |
