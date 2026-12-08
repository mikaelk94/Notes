import { Checkbox } from 'expo-checkbox'
import { useContext } from 'react'
import { Pressable, Text } from 'react-native'
import { ThemeContext } from '../../ThemeContext'
import { useAppDispatch } from '../../store'
import { checkNote } from './noteSlice'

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
      onPress={() => {
        dispatch(checkNote(props.id))
      }}
      onLongPress={props.onLongPress}
      onTouchEnd={props.onTouchEnd}
      delayLongPress={300}
      style={() => [
        {
          flex: 1,
          padding: 2,
          borderWidth: 1,
          borderRadius: 2,
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: buttonBg,
          borderColor: borderColor,
        },
        props.isChecked && { opacity: 0.7 },
      ]}
    >
      <Text
        style={{
          color: textColor,
          fontSize: 18,
          flex: 1,
          paddingLeft: 10,
        }}
      >
        {props.title}
      </Text>
      <Checkbox
        color={borderColor}
        style={{ margin: 8 }}
        value={props.isChecked}
        onValueChange={() => dispatch(checkNote(props.id))}
      />
    </Pressable>
  )
}
