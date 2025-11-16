
const ScoreSystem = (entities,{dispatch})=>{
    const gameState = entities.gameState;

    // if(!entities.gameState.running){
    //     return entities
    // }
    // if (entities.gameState.isReady) return entities;

    if (!gameState.running || gameState.isReady) return entities;


    const bird = entities.bird.body;
    const score = entities.score;

    Object.keys(entities).forEach(key=>{
        if(key.includes("pipeTop")){
            const pipeEntity = entities[key];
            const pipe = pipeEntity.body;

            // neu chim vuot qua ong (chim.x > ong.x) +1 diem
            if (!pipeEntity.scored && pipe.position.x < bird.position.x) {
                pipeEntity.scored = true;
                score.value += 1;
                dispatch({ type: "score", value: score.value });
            }
        }
    });
    return entities;

}
export default ScoreSystem;