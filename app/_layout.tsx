import { View, Text } from 'react-native'
import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { Slot } from 'expo-router'
import { Colors } from '@/constants/theme'

const rootLayout = () => {
  return (
    <View style={{backgroundColor:Colors.background, flex:1}}>
      <Text>Header</Text>
      <Slot/>
      <StatusBar style='light'></StatusBar>
    </View>
  )
}

export default rootLayout;