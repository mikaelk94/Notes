/* eslint-disable react-hooks/refs */
import { useMemo, useRef, useState } from 'react'
import { Keyboard, PanResponder, View } from 'react-native'
import NotesList from './NotesList'
import { useAppSelector } from '../../store'
import BottomBar from './BottomBar'
import DragBar from './DragBar'

const justifyContentOptions = ['flex-start', 'center', 'flex-end'] as const

export default function NotesScreen() {
  const [justifyContent, setJustifyContent] =
    useState<(typeof justifyContentOptions)[number]>('center')
  const [isPositioning, setIsPositioning] = useState(false)
  const positioningEnabledRef = useRef(false)
  const justifyContentRef = useRef(justifyContent)
  const containerHeightRef = useRef(0)
  const dragStartIndexRef = useRef(0)
  const dragStartDyRef = useRef(0)

  // eslint-disable-next-line react-hooks/preserve-manual-memoization
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponderCapture: (_, { dy }) =>
          positioningEnabledRef.current && Math.abs(dy) > 5,
        onPanResponderGrant: (_, { dy }) => {
          dragStartIndexRef.current = justifyContentOptions.indexOf(
            justifyContentRef.current,
          )
          dragStartDyRef.current = dy
        },
        onPanResponderMove: (_, { dy }) => {
          const stepSize = Math.max(containerHeightRef.current / 4, 1)
          const offset = Math.round((dy - dragStartDyRef.current) / stepSize)
          const nextIndex = Math.max(
            0,
            Math.min(
              justifyContentOptions.length - 1,
              dragStartIndexRef.current + offset,
            ),
          )
          const nextJustifyContent = justifyContentOptions[nextIndex]
          if (justifyContentRef.current !== nextJustifyContent) {
            justifyContentRef.current = nextJustifyContent
            setJustifyContent(nextJustifyContent)
          }
        },
        onPanResponderRelease: () => {
          positioningEnabledRef.current = false
          setIsPositioning(false)
        },
        onPanResponderTerminate: () => {
          positioningEnabledRef.current = false
          setIsPositioning(false)
        },
      }),
    [],
  )

  const onLongPress = () => {
    positioningEnabledRef.current = true
    setIsPositioning(true)
  }
  const onTouchEnd = () => {
    positioningEnabledRef.current = false
    setIsPositioning(false)
  }

  const { notesArray } = useAppSelector((state) => state.notes)

  return (
    <>
      <View
        {...panResponder.panHandlers}
        onTouchStart={Keyboard.dismiss}
        onLayout={({ nativeEvent }) => {
          containerHeightRef.current = nativeEvent.layout.height
        }}
        style={{
          width: '99%',
          flex: 1,
          margin: 4,
          justifyContent,
        }}
      >
        <View>
          {notesArray.length ? (
            <DragBar
              onLongPress={onLongPress}
              onTouchEnd={onTouchEnd}
              isPositioning={isPositioning}
              justifyContentRef={justifyContentRef}
            />
          ) : null}
          <View
            style={{
              marginBottom: justifyContentRef.current === 'center' ? 40 : 0,
            }}
          >
            <NotesList />
          </View>
        </View>
      </View>
      <BottomBar />
    </>
  )
}
