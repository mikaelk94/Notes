import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { useContext } from 'react'
import { Pressable, View } from 'react-native'
import { ThemeContext } from '../../ThemeContext'

export default function DragBar(props: {
  onLongPress: () => void
  onTouchEnd: () => void
  isPositioning: boolean
  arrowIcon: 'arrow-down-thin' | 'arrow-up-thin' | 'swap-vertical'
}) {
  const { borderColor } = useContext(ThemeContext)

  return (
    <Pressable
      onLongPress={props.onLongPress}
      onTouchEnd={props.onTouchEnd}
      delayLongPress={0}
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
        }}
      >
        {props.isPositioning && (
          <>
            <MaterialCommunityIcons
              name={props.arrowIcon}
              size={32}
              color={borderColor}
              style={{
                alignSelf: 'center',
              }}
            />
          </>
        )}
      </View>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
        }}
      >
        <MaterialCommunityIcons
          name='drag-horizontal-variant'
          size={40}
          color={borderColor}
        />
      </View>
      <View style={{ flex: 1, flexDirection: 'row' }} />
    </Pressable>
  )
}
