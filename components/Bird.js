import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'

const Bird = ({body}) => {
    const width = body.bounds.max.x - body.bounds.min.x;
    const height = body.bounds.max.y - body.bounds.min.y;

    const x = body.position.x - width /2;
    const y =body.position.y - height/2;

  return (
    <Image
    source={require('../assets/bird.png')}
    resizeMode='contain'
    style={{
        position:'absolute',
        left:x,
        top:y,
        width:width,
        height:height,
    }}
    pointerEvents="none"
    />
   
  )
}

export default Bird

const styles = StyleSheet.create({})