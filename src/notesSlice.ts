import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

// Define the TS type for the notes slice's state
export interface NotesState {
  notesArray: { id: string; content: string; isChecked: boolean }[]
  status: 'idle' | 'loading' | 'failed'
}

// Define the initial value for the slice state
const initialState: NotesState = {
  notesArray: [],
  status: 'idle',
}

// Slices contain Redux reducer logic for updating state, and
// generate actions that can be dispatched to trigger those updates.
export const notesSlice = createSlice({
  name: 'notes',
  initialState,
  // The `reducers` field lets us define reducers and generate associated actions
  reducers: {
    addNote: (state, action: PayloadAction<string>) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.notesArray.push({
        id: Date.now().toString(),
        content: action.payload,
        isChecked: false,
      })
    },
    checkNote: (state, action: PayloadAction<string>) => {
      const note = state.notesArray.find((note) => note.id === action.payload)
      if (note) {
        note.isChecked = !note.isChecked
      }
    },
    removeNote: (state) => {
      state.notesArray.pop()
    },
    removeSelectedNotes: (state, action: PayloadAction<string[]>) => {
      state.notesArray = state.notesArray.filter(
        (note) => !action.payload.includes(note.id),
      )
    },
    clearNotes: () => initialState,
  },
  selectors: {},
})

// Export the generated action creators for use in components
export const {
  addNote,
  checkNote,
  removeNote,
  removeSelectedNotes,
  clearNotes,
} = notesSlice.actions

// Export the slice reducer for use in the store configuration
export default notesSlice.reducer
