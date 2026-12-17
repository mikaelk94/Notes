import { createSlice } from '@reduxjs/toolkit'

// Define the TS type for the theme slice's state
export interface ThemeState {
  theme: 'light' | 'dark' | ''
}

// Define the initial value for the slice state
const initialState: ThemeState = {
  theme: '',
}

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  // The `reducers` field lets us define reducers and generate associated actions
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
    },
  },
})

// Export the generated action creators for use in components
export const { toggleTheme } = themeSlice.actions

// Export the slice reducer for use in the store configuration
export default themeSlice.reducer
