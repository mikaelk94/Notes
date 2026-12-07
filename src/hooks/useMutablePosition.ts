import { PanResponder } from 'react-native'
import { useEffect, useRef, useState } from 'react'

export const noteListPositionOptions = [
  'flex-start',
  'center',
  'flex-end',
] as const

/**
 *
 * @param setIsPositioning
 * @returns Functionality to handle drag and drop positioning of the note list. It returns a panResponder, refs for positioning state, container height, and the current note list position.
 */
export function useMutablePosition(
  setIsPositioning: React.Dispatch<React.SetStateAction<boolean>>,
): {
  panResponder: ReturnType<typeof PanResponder.create> | null
  positioningEnabledRef: React.RefObject<boolean>
  containerHeightRef: React.RefObject<number>
  noteListPosition: (typeof noteListPositionOptions)[number]
} {
  const positioningEnabledRef = useRef(false)
  const containerHeightRef = useRef(0)
  const dragStartIndexRef = useRef(0)
  const dragStartDyRef = useRef(0)

  const noteListPositionRef = useRef(
    'center' as (typeof noteListPositionOptions)[number],
  )

  const [noteListPosition, setnoteListPosition] = useState(
    'center' as (typeof noteListPositionOptions)[number],
  )

  const [panResponder, setPanResponder] = useState<ReturnType<
    typeof PanResponder.create
  > | null>(null)

  useEffect(() => {
    setPanResponder(
      PanResponder.create({
        onMoveShouldSetPanResponderCapture: (_, { dy }) =>
          positioningEnabledRef.current && Math.abs(dy) > 5,
        onPanResponderGrant: (_, { dy }) => {
          dragStartIndexRef.current = noteListPositionOptions.indexOf(
            noteListPositionRef.current,
          )
          dragStartDyRef.current = dy
        },
        onPanResponderMove: (_, { dy }) => {
          const stepSize = Math.max(containerHeightRef.current / 4, 1)
          const offset = Math.round((dy - dragStartDyRef.current) / stepSize)
          const nextIndex = Math.max(
            0,
            Math.min(
              noteListPositionOptions.length - 1,
              dragStartIndexRef.current + offset,
            ),
          )
          const nextNoteListPosition = noteListPositionOptions[nextIndex]
          if (noteListPositionRef.current !== nextNoteListPosition) {
            noteListPositionRef.current = nextNoteListPosition
            setnoteListPosition(nextNoteListPosition)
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
    )
  }, [noteListPositionRef, setnoteListPosition, setIsPositioning])

  return {
    panResponder,
    positioningEnabledRef,
    containerHeightRef,
    noteListPosition,
  }
}
