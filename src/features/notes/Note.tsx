import { Checkbox } from 'expo-checkbox'
import { useContext } from 'react'
import { Pressable, StyleSheet, Text } from 'react-native'
import { ThemeContext } from '../../ThemeContext'
import { useAppDispatch } from '../../store'
import { checkNote } from './notesSlice'

export default function Note(props: {
  id: string
  title: string
  onLongPress?: () => void
  onTouchEnd?: () => void
  isChecked: boolean
}) {
  const { buttonBg, borderColor, textColor } = useContext(ThemeContext)

  const dispatch = useAppDispatch()

  return (
    <Pressable
      style={({ pressed }) => [
        {
          backgroundColor: pressed ? 'rgb(210, 230, 255)' : 'white',
        },
        styles.section,
        props.isChecked && styles.checked,
        {
          borderColor: borderColor,
          backgroundColor: buttonBg,
        },
      ]}
      onPress={() => {
        dispatch(checkNote(props.id))
      }}
      onLongPress={props.onLongPress}
      onTouchEnd={props.onTouchEnd}
      delayLongPress={300}
    >
      <Text
        style={[
          styles.paragraph,
          { color: textColor, fontSize: 18, flex: 1, paddingLeft: 10 },
        ]}
      >
        {props.title}
      </Text>
      <Checkbox
        color={borderColor}
        style={styles.checkbox}
        value={props.isChecked}
        onValueChange={() => dispatch(checkNote(props.id))}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  section: {
    flex: 1,
    padding: 2,
    borderWidth: 1,
    borderRadius: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  paragraph: {
    fontSize: 15,
  },
  checked: {
    opacity: 0.6,
  },
  checkbox: {
    margin: 8,
  },
})
