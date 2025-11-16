import Matter from 'matter-js'
import { Dimensions } from 'react-native';

export const generatePipePair=(world,posX)=>{
    const {height:screenHeight} = Dimensions.get('window');
    const groundHeight = 100;
    const gap = 180 ;  // khoảng trống để chim bay qua
    const pipeWidth = 70;
  
    // Random chiều cao ống trên (giới hạn để tránh quá thấp)
    const topPipeHeight = Math.floor(Math.random() * (screenHeight - gap - groundHeight - 200)) + 50;
     const bottomPipeHeight = screenHeight - groundHeight - topPipeHeight - gap;

     const pipeTop = Matter.Bodies.rectangle(
        posX,
        topPipeHeight/2,
        pipeWidth,
        topPipeHeight,
        {isStatic:true}
     )

     const pipeBottom = Matter.Bodies.rectangle(
        posX,
        screenHeight - groundHeight - bottomPipeHeight/2, // khop dat
        pipeWidth,
        bottomPipeHeight,
        {isStatic:true}
     )

     Matter.World.add(world,[pipeTop,pipeBottom])

     return {top:pipeTop,bottom:pipeBottom}
}