import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { Alert, Keyboard, Pressable, TextInput, View } from 'react-native'
import { useAppDispatch, useAppSelector } from '../../store'
import { useContext, useState } from 'react'
import { ThemeContext } from '../../ThemeContext'
import { useTranslations } from '../../localization'
import { addNote, removeNotes } from './noteSlice'

export default function BottomBar() {
  const { borderColor, textColor, buttonBg } = useContext(ThemeContext)
  const t = useTranslations()

  const [text, onChangeText] = useState('')

  const dispatch = useAppDispatch()

  const { noteArray } = useAppSelector((state) => state.notes)

  return (
    <View
      style={{
        margin: 4,
        flexDirection: 'row',
        width: '98%',
        gap: 8,
      }}
    >
      <Pressable
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.85 : 1,
            backgroundColor: buttonBg,
            borderWidth: 1,
            borderColor: borderColor,
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 4,
          },
        ]}
        onPress={() => {
          if (!noteArray.length) return
          const checkedNotes = noteArray.filter((note) => note.isChecked)

          Alert.alert(
            checkedNotes.length === noteArray.length ||
              checkedNotes.length === 0
              ? t.clearAllNotes
              : t.clearSelectedNotes,
            '',
            [
              {
                text: t.cancel,
                style: 'cancel',
              },
              {
                text: t.confirm,
                style: 'default',
                onPress: () =>
                  dispatch(
                    removeNotes({ removeAll: checkedNotes.length === 0 }),
                  ),
              },
            ],
            {
              cancelable: true,
            },
          )
        }}
        onTouchStart={Keyboard.dismiss}
      >
        <MaterialCommunityIcons
          name='trash-can-outline'
          size={32}
          color={borderColor}
        />
      </Pressable>
      <TextInput
        style={{
          borderColor: borderColor,
          color: textColor,
          flex: 7,
          borderRadius: 4,
          fontSize: 18,
          backgroundColor: buttonBg,
          textAlign: 'center',
          borderWidth: 1,
          padding: 12,
        }}
        onChangeText={onChangeText}
        placeholder={t.addPlaceholder}
        placeholderTextColor={textColor}
        value={text}
        onSubmitEditing={({ nativeEvent: { text } }) => {
          if (!text.trim()) return // Prevent adding empty notes
          onChangeText('')
          dispatch(addNote(text))
        }}
      />
    </View>
  )
}
