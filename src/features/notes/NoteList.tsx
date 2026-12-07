import { FlatList } from 'react-native'
import Note from './Note'
import { useAppSelector } from '../../store'
import { useEffect } from 'react'

export default function NoteList(props: {
  onLongPress?: () => void
  onTouchEnd?: () => void
}) {
  const { onLongPress, onTouchEnd } = props

  const { noteArray } = useAppSelector((state) => state.notes)

  useEffect(() => {
    console.log('noteArray state changed: ', JSON.stringify(noteArray, null, 2))
  }, [noteArray])

  return (
    <FlatList
      contentContainerStyle={{
        margin: 2,
        flexGrow: 1,
        justifyContent: 'center',
        gap: 8,
        marginBottom: 12,
      }}
      data={noteArray?.map((note) => note)}
      renderItem={({ item, index }) => (
        <Note
          id={item.id}
          title={item.content}
          isChecked={item.isChecked}
          onLongPress={onLongPress}
          onTouchEnd={onTouchEnd}
        />
      )}
      keyExtractor={(item, index) => index.toString()}
    />
  )
}
