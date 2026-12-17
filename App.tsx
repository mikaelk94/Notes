import { StatusBar } from 'expo-status-bar'
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  useColorScheme,
} from 'react-native'
import NoteScreen from './src/features/notes/NoteScreen'
import { NavigationBar } from 'expo-navigation-bar'
import { FloatingActionButton } from './src/features/notes/FAB'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Provider } from 'react-redux'
import { store, useAppDispatch, useAppSelector } from './src/store'
import { ThemeContext } from './src/ThemeContext'
import { toggleTheme } from './src/themeSlice'

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}

function AppContent() {
  const colorScheme = useColorScheme()
  const dispatch = useAppDispatch()
  const { theme } = useAppSelector((state) => state.theme)

  const localScheme = theme ?? colorScheme ?? 'dark'

  const themeObject = {
    themeContainerBg:
      theme === ''
        ? colorScheme === 'light'
          ? '#e9e9e9'
          : '#222222'
        : theme === 'light'
          ? '#e9e9e9'
          : '#222222',
    buttonBg:
      theme === ''
        ? colorScheme === 'light'
          ? '#fff'
          : '#343434'
        : theme === 'light'
          ? '#fff'
          : '#343434',
    borderColor:
      theme === ''
        ? colorScheme === 'light'
          ? '#5f5f63'
          : '#b1b1b1'
        : theme === 'light'
          ? '#5f5f63'
          : '#b1b1b1',
    noteBorderColor:
      theme === ''
        ? colorScheme === 'light'
          ? '#b3b3b3'
          : '#b1b1b1'
        : theme === 'light'
          ? '#b3b3b3'
          : '#b1b1b1',
    textColor:
      theme === ''
        ? colorScheme === 'light'
          ? '#000'
          : '#e9e9e9'
        : theme === 'light'
          ? '#000'
          : '#e9e9e9',
  }

  // Keep the rest of the current App implementation here,
  // but remove its outer <Provider>.

  return (
    <Provider store={store}>
      <ThemeContext.Provider value={{ ...themeObject }}>
        <SafeAreaView
          style={{
            flex: 1,
            backgroundColor: themeObject.themeContainerBg,
          }}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[
              styles.container,
              { backgroundColor: themeObject.themeContainerBg },
            ]}
          >
            <StatusBar style={localScheme === 'light' ? 'dark' : 'light'} />
            <NavigationBar style={localScheme === 'light' ? 'dark' : 'light'} />
            <FloatingActionButton
              onPress={() => {
                dispatch(toggleTheme())
              }}
            />
            <NoteScreen />
          </KeyboardAvoidingView>
        </SafeAreaView>
      </ThemeContext.Provider>
    </Provider>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 3,
    borderColor: 'red',
    backgroundColor: '#fff',
    alignItems: 'center',
    flex: 1,
  },
})
