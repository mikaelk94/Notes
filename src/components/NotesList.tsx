import { FlatList } from 'react-native'
import Note from './Note'

export default function NotesList(props: {
  listOfNotes: string[]
  onLongPress?: () => void
  onTouchEnd?: () => void
  selections?: {
    selectedIndexes: number[]
    setSelectedIndexes: (indexes: number[]) => void
  }
}) {
  const { listOfNotes, onLongPress, onTouchEnd, selections } = props

  return (
    <FlatList
      contentContainerStyle={{
        margin: 2,
        flexGrow: 1,
        justifyContent: 'center',
        gap: 8,
        marginBottom: 12,
      }}
      data={listOfNotes}
      renderItem={({ item, index }) => (
        <Note
          index={index}
          title={item}
          onLongPress={onLongPress}
          onTouchEnd={onTouchEnd}
          selections={selections}
        />
      )}
      keyExtractor={(item, index) => index.toString()}
    />
  )
}
