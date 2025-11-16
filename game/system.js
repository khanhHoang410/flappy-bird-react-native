import Matter from "matter-js";
import { generatePipePair } from "./Pipes";

let nextPipeId = 1;

const MovePipes = (entities, { time }) => {
  const engine = entities.physics.engine;

  if (!entities.gameState.running|| entities.gameState.isReady) return entities;



  let shouldCreateNewPipe = false;
  let savedTopRenderer = null;
  let savedBottomRenderer = null;

  Object.keys(entities).forEach((key) => {
    if (key.startsWith("pipeTop") || key.startsWith("pipeBottom")) {
      const pipeEntity = entities[key];
      const pipe = pipeEntity.body;

      // Di chuyển
      Matter.Body.translate(pipe, { x: -1.5, y: 0 });

      // Nếu ra khỏi màn hình
      if (pipe.position.x < -60) {

        // Lưu renderer cho pipe TRÊN/DƯỚI
        if (key.startsWith("pipeTop")) {
          savedTopRenderer = pipeEntity.renderer;
        }
        if (key.startsWith("pipeBottom")) {
          savedBottomRenderer = pipeEntity.renderer;
          shouldCreateNewPipe = true; // CHỈ ĐÁNH DẤU SAU PIPE DƯỚI
        }

        // Remove Matter + entity
        Matter.World.remove(engine.world, pipe);
        delete entities[key];
      }
    }
  });

  // Spawn cặp mới
  if (shouldCreateNewPipe && savedTopRenderer && savedBottomRenderer) {
    
    const newX = 400;
    const pair = generatePipePair(engine.world, newX);

    entities[`pipeTop_${nextPipeId}`] = {
      body: pair.top,
      renderer: savedTopRenderer,
      scored: false,
    };

    entities[`pipeBottom_${nextPipeId}`] = {
      body: pair.bottom,
      renderer: savedBottomRenderer,
      scored: false,
    };

    nextPipeId++;
  }

  return entities;
};

export default MovePipes;
