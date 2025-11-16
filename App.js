import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React,{useState, useRef, useMemo, useEffect} from 'react'
import Matter from "matter-js";
import {GameEngine} from "react-native-game-engine";
import Bird from "./components/Bird";
import Physics from "./game/physics";
import {generatePipePair} from './game/Pipes'
import MovePipes from './game/system'
import Pipe from './components/Pipe';
import ScoreSystem from './game/ScoreSystem'
import LinearGradient from 'react-native-linear-gradient';
import { ImageBackground } from 'react-native';
import ScoreText from './components/ScoreText'
const App = () => {
  const [score,setScore] = React.useState(0);
  const gameStateRef = useRef({
    running:false,
    isReady:true
  });

  const [isGameOver, setIsGameOver] = useState(false);
  const [restartKey,setRestartKey] = React.useState(0);

  const [isReady,setIsReady] = React.useState(true);



  // Tạo engine/world/bird một lần duy nhất với useMemo
  const {engine, world, bird, pipes, ground} = useMemo(() => {
    // Tạo world
    const eng = Matter.Engine.create({enableSleeping:false});
    const w = eng.world;

    // Tạo bird
    const b = Matter.Bodies.rectangle(100,300,40,40);
    Matter.World.add(w,[b]);

    // spawn cặp ống đầu tiên
    const p = generatePipePair(w,400);

    // Ground (đất)
    const g = Matter.Bodies.rectangle(
      200,
      700,
      400,
      50,
      {isStatic:true}
    )
    Matter.World.add(w,[g]);

    return {engine: eng, world: w, bird: b, pipes: p, ground: g};
  }, [restartKey]); // Chỉ tạo một lần khi mount

  // Lắng nghe va chạm - chỉ setup một lần mỗi restart
  useEffect(() => {
    const handleCollision = () => {
      gameStateRef.current.running = false;
      setIsGameOver(true);
    };

    Matter.Events.on(engine, "collisionStart", handleCollision);

    return () => {
      Matter.Events.off(engine, "collisionStart", handleCollision);
    };
  }, [engine]);

  // restartGame 
  const restartGame=()=>{
   // setIsReady(true),
    setScore(0);
    setIsGameOver(false);
    gameStateRef.current.running = false;
    gameStateRef.current.isReady = true;
    setIsReady(true);
    setRestartKey(prev=>prev+1) // tao lai toan bo the gioi
  }

  const DirtPattern=()=>{
    return(
      <View style={styles.dirtPattern}>
          {[...Array(20)].map((_, i) => (
        <View key={i} style={[styles.diagonalLine, { left: i * 20 }]} />
      ))}
      </View>
    )
  }
 

  

  return (
    
    <View style={styles.container}>

    {/* Bầu trời (Gradient nền) */}
   <ImageBackground 
   source={require('./assets/anhnenchim.jpeg')}
   style={styles.backGround}
   resizeMode="cover"
   />

    {/* Mặt đất */}
    <View style={styles.groundContainer}>
    <View style={styles.grassLayer} >
    <DirtPattern />

    </View>
    <View style={styles.dirtLayer} />
    
    </View>

    <ScoreText value={score} />

    {
      isReady&&(
       <View style={styles.readyContainer} pointerEvents="none">
        <Text style={styles.readyText}>GET READY</Text>
       </View>
      )
    }

    <Pressable style={styles.gameArea} onPress={()=>{
      if (gameStateRef.current.isReady) {
        gameStateRef.current.isReady = false;
        gameStateRef.current.running = true;
        setIsReady(false);
      }
      if (!gameStateRef.current.running) return;
      Matter.Body.setVelocity(bird,{x:0,y:-8})
    }}>
      <GameEngine 
        pointerEvents='none'
        key={restartKey} // resetGameEngine khi restart
        systems={[Physics,MovePipes,ScoreSystem]}


        onEvent={(e)=>{
          if(e.type==='score'){
            setScore(e.value)
          }
        }}
        
        entities={{

          physics:{engine,world},

          bird:{body:bird,renderer:Bird},

          pipeTop_0:{
            body:pipes.top, renderer: (props)=>
              <Pipe {...props} flip={true} />,
              scored: false
          },

          pipeBottom_0:{
            body:pipes.bottom,
            renderer: (props) => <Pipe {...props} flip={false} />,
            scored: false
          },

          ground:{body:ground,renderer:()=>null},

          score:{value:0},

          gameState: gameStateRef.current
          
        }}
        running={!isGameOver} 
        style={styles.gameContainer}
        />
    </Pressable>
      
      {/* ✅ Overlay Game Over */}
      {isGameOver && (
        <View style={styles.overlay}>
        <Text style={styles.gameOverText}>Game Over</Text>
        <TouchableOpacity style={styles.restartButton} onPress={restartGame}>
            <Text style={styles.restartText}>Restart</Text>
        </TouchableOpacity>
        </View>
      )}
       
      
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container:{
    flex:1,
    position:'relative',
    zIndex:999
  },
  gameContainer:{
    flex:1,
    backgroundColor:'#4ec0ca',
    backgroundColor: 'transparent', 
    
  },
  gameArea:{
    flex:1
  },
  score:{
    position:"absolute",
    top:50,
    left:'50%',
    transform:[{translateX:-20}],
    color:'white',
    fontSize:40,
    fontWeight:'bold',
    zIndex:10,


  },
  overlay:{
    position:"absolute",
    top:0,left:0,right:0,bottom:0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems:'center',
    justifyContent:"center",
  },
  gameOverText:{
    color:'white',
    fontSize:48,
    fontWeight:'bold',
    marginBottom:20,

  }
  ,restartButton:{
    backgroundColor: '#ffcc00',
    paddingHorizontal:40,
    paddingVertical:15,
    borderRadius:30,
  },
  restartText:{
    fontSize:20,
    fontWeight:'bold'
  },
  groundContainer:{
    position:'absolute',
    bottom:0,
    width:'100%',
    height:100
  },
  grassLayer:{
    height:30,
    backgroundColor: '#3ecb39', // xanh lá tươi
    borderTopWidth: 2,
    borderTopColor: '#2a9d22',
  },
  dirtLayer: {
    flex: 1,
    backgroundColor: '#c8b05e', // màu vàng nâu
    borderTopWidth: 3,
    borderTopColor: '#b19147',
    overflow: 'hidden',
  },
  dirtPattern:{
    position:'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  diagonalLine:{
    position:'absolute',
    width:20,
    height:100,
    backgroundColor: 'rgba(0,0,0,0.05)',
  transform: [{ rotate: '45deg' }],
  },
  backGround:{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
  },
  readyContainer: {
    position: "absolute",
    top: 150,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 50,
  },
  
  readyText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "white",
    textShadowColor: "black",
    textShadowRadius: 6,
  },
})