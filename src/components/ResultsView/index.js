import {ChoiceImg, Heading} from '../../styledComponents'
import '../../App.css'

const ResultsView = props => {
  const {usersImg, opponentsImg, result, playAgain} = props

  const onPlayAgain = () => {
    playAgain()
  }
  return (
    <div className="result-container">
      <div className="comparision-container">
        <div className="choice-container">
          <h1>YOU</h1>
          <ChoiceImg src={usersImg} alt="your choice" />
        </div>
        <div className="choice-container">
          <h1>OPPONENT</h1>
          <ChoiceImg src={opponentsImg} alt="opponent choice" />
        </div>
      </div>
      <Heading as="p">{result}</Heading>
      <button onClick={onPlayAgain} className="play-again-btn">
        Play Again
      </button>
    </div>
  )
}

export default ResultsView
