import { useState } from 'react'
import { Keyboard, View } from 'react-native'
import NoteList from './NoteList'
import { useAppSelector } from '../../store'
import BottomBar from './BottomBar'
import DragBar from './DragBar'
import { useMutablePosition } from '../../hooks/useMutablePosition'

export default function NoteScreen() {
  const [isPositioning, setIsPositioning] = useState(false)

  const {
    panResponder,
    positioningEnabledRef,
    containerHeightRef,
    noteListPosition,
  } = useMutablePosition(setIsPositioning)

  const onLongPress = () => {
    positioningEnabledRef.current = true
    setIsPositioning(true)
  }
  const onTouchEnd = () => {
    positioningEnabledRef.current = false
    setIsPositioning(false)
  }

  const { noteArray } = useAppSelector((state) => state.notes)

  return (
    <>
      <View
        {...panResponder?.panHandlers}
        onTouchStart={Keyboard.dismiss}
        onLayout={({ nativeEvent }) => {
          containerHeightRef.current = nativeEvent.layout.height
        }}
        style={{
          width: '99%',
          flex: 1,
          margin: 4,
          justifyContent: noteListPosition,
        }}
      >
        <View
          style={{
            marginBottom: noteListPosition === 'center' ? 40 : 0,
          }}
        >
          {noteArray.length ? (
            <DragBar
              onLongPress={onLongPress}
              onTouchEnd={onTouchEnd}
              isPositioning={isPositioning}
              arrowIcon={
                noteListPosition === 'flex-start'
                  ? 'arrow-down-thin'
                  : noteListPosition === 'flex-end'
                    ? 'arrow-up-thin'
                    : 'swap-vertical'
              }
            />
          ) : null}
          <NoteList />
        </View>
      </View>
      <BottomBar />
    </>
  )
}
