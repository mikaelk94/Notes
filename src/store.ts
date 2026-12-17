import type { Action, ThunkAction } from '@reduxjs/toolkit'
import { configureStore } from '@reduxjs/toolkit'
import notesReducer from './features/notes/noteSlice'
import themeReducer from './themeSlice'
import { useDispatch, useSelector } from 'react-redux'
import { rememberReducer, rememberEnhancer } from 'redux-remember'
import AsyncStorage from '@react-native-async-storage/async-storage'

const reducers = {
  notes: notesReducer,
  theme: themeReducer,
}

// https://redux-remember.js.org/usage/react-native-usage/

const rememberedKeys = ['notes', 'theme'] satisfies (keyof typeof reducers)[]

const reducer = rememberReducer(reducers)

export const store = configureStore({
  reducer: reducer,
  enhancers: (getDefaultEnhancers) =>
    getDefaultEnhancers().concat(
      rememberEnhancer(
        AsyncStorage,
        rememberedKeys, // list of keys to remember
      ),
    ),
})

// Infer the type of `store`
export type AppStore = typeof store
export type RootState = ReturnType<AppStore['getState']>
// Infer the `AppDispatch` type from the store itself
export type AppDispatch = AppStore['dispatch']
// Define a reusable type describing thunk functions
export type AppThunk<ThunkReturnType = void> = ThunkAction<
  ThunkReturnType,
  RootState,
  unknown,
  Action
>

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
