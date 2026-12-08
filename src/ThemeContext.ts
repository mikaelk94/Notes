import { createContext } from 'react'

export const ThemeContext = createContext({
  theme: 'dark',
  themeContainerBg: '#27374D',
  buttonBg: '#526D82',
  borderColor: '#3b3b3b',
  noteBorderColor: '#3b3b3b',
  textColor: '#ffffff',
})
