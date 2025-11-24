//@ts-nocheck
class ScoreController extends Component{
    score = 0
    start(){
        Events.addEventListener("EnemyDeath", this)
    }
    update(){
        this.gameObject.getComponent(Text).text = "Score: " + this.score
        if(GameGlobals.highScore < this.score){
            GameGlobals.highScore = this.score
            document.cookie = GameGlobals.highScore
        }
    }
    handleEvent(signal, event){
        if(signal == "EnemyDeath"){
            this.score++
        }
    }
}