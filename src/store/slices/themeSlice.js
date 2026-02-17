import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 'dark',
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setToLight: (state) => {
      state.value = 'light'
    },
    setToDark: (state) => {
      state.value = 'dark'
    },
  },
})

export const { setToLight, setToDark } =
  themeSlice.actions

export default themeSlice.reducer
