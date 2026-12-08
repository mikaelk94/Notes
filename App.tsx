import { StatusBar } from 'expo-status-bar'
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  useColorScheme,
} from 'react-native'
import NoteScreen from './src/features/notes/NoteScreen'
import { useState } from 'react'
import { NavigationBar } from 'expo-navigation-bar'
import { FloatingActionButton } from './src/features/notes/FAB'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Provider } from 'react-redux'
import { store } from './src/store'
import { ThemeContext } from './src/ThemeContext'

export default function App() {
  const colorScheme = useColorScheme()
  const [localScheme, setLocalScheme] = useState(colorScheme ?? 'dark')

  const themeObject = {
    theme: localScheme,
    themeContainerBg: localScheme === 'light' ? '#e9e9e9' : '#222222',
    buttonBg: localScheme === 'light' ? '#fff' : '#343434',
    borderColor: localScheme === 'light' ? '#5f5f63' : '#b1b1b1',
    noteBorderColor: localScheme === 'light' ? '#b3b3b3' : '#b1b1b1',
    textColor: localScheme === 'light' ? '#000' : '#e9e9e9',
  }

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
              onPress={() =>
                setLocalScheme(localScheme === 'light' ? 'dark' : 'light')
              }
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
