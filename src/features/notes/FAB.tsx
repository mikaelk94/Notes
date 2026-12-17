import React, { useContext } from 'react'
import { Pressable, StyleSheet } from 'react-native'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { ThemeContext } from '../../ThemeContext'
import { useAppSelector } from '../../store'

export function FloatingActionButton(props: { onPress: () => void }) {
  const { buttonBg, textColor } = useContext(ThemeContext)
  const { theme } = useAppSelector((state) => state.theme)

  return (
    <Pressable
      onPress={props.onPress}
      style={({ pressed }) => [
        styles.fab,
        pressed && styles.pressed,
        { backgroundColor: theme === 'light' ? '#9b9ca1' : buttonBg },
      ]}
      accessibilityRole='button'
      accessibilityLabel='Floating action button'
    >
      <MaterialCommunityIcons
        name='theme-light-dark'
        size={24}
        color={textColor}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignSelf: 'flex-end',
    marginRight: 7,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
    // Android shadow
    elevation: 6,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.96 }],
  },
})
