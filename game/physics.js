import Matter from "matter-js";

const Physics = (entities, { time }) => {
  const { engine } = entities.physics;
  const bird = entities.bird.body;
  const gameState = entities.gameState;

  if (!gameState.running) {
    Matter.Body.setVelocity(bird, { x: 0, y: 0 });
    Matter.Body.setAngularVelocity(bird, 0);
    return entities; // chưa chạy thì không cần update engine
  }

  Matter.Engine.update(engine, time.delta);
  return entities;
};

export default Physics;