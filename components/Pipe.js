import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'

const Pipe = ({body,flip}) => {
    const width = body.bounds.max.x - body.bounds.min.x;
    const height = body.bounds.max.y - body.bounds.min.y;

    const x = body.position.x - width/2;
    const y = body.position.y - height/2;

  return (
    <Image 
    source={require("../assets/pipe2.png")}
    resizeMode='stretch'
    style={{
        position:'absolute',
        left:body.position.x -width/2,
        top:body.position.y -height/2,
        width,
        height,
        transform: [{ rotate: flip ? "180deg" : "0deg" }],    }}
    />
  )
}

export default Pipe

const styles = StyleSheet.create({})