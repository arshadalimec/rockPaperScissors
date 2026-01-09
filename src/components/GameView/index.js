import {Component} from 'react'

import GameRules from '../GameRules'
import Header from '../Header'
import PlayingView from '../PlayingView'
import ResultsView from '../ResultsView'

import {BgContainer, UlContainer} from '../../styledComponents'

import '../../App.css'

const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

class GameView extends Component {
  state = {
    score: 0,
    userChoice: null,
    opponentChoice: null,
    result: '',
    gameON: true,
  }

  onPlayerClick = id => {
    const userChoice = choicesList.find(eachChoice => eachChoice.id === id)

    const opponentChoice =
      choicesList[Math.floor(Math.random() * choicesList.length)]

    let result = ''
    let scoreChange = 0

    if (userChoice.id === opponentChoice.id) {
      result = 'IT IS DRAW'
    } else if (
      (userChoice.id === 'ROCK' && opponentChoice.id === 'SCISSORS') ||
      (userChoice.id === 'SCISSORS' && opponentChoice.id === 'PAPER') ||
      (userChoice.id === 'PAPER' && opponentChoice.id === 'ROCK')
    ) {
      result = 'YOU WON'
      scoreChange = 1
    } else {
      result = 'YOU LOSE'
      scoreChange = -1
    }

    this.setState(prevState => ({
      userChoice,
      opponentChoice,
      result,
      score: prevState.score + scoreChange,
      gameON: false,
    }))
  }

  playAgain = () => {
    this.setState({
      userChoice: null,
      opponentChoice: null,
      result: '',
      gameON: true,
    })
  }

  render() {
    const {score, result, opponentChoice, userChoice, gameON} = this.state
    console.log(result)

    return (
      <BgContainer>
        <Header score={score} />

        {gameON === true ? (
          <UlContainer>
            {choicesList.map(eachChoice => (
              <PlayingView
                choice={eachChoice}
                onPlayerClick={this.onPlayerClick}
                key={eachChoice.id}
              />
            ))}
          </UlContainer>
        ) : (
          <ResultsView
            usersImg={userChoice.imageUrl}
            opponentsImg={opponentChoice.imageUrl}
            playAgain={this.playAgain}
            result={result}
          />
        )}
        <GameRules />
      </BgContainer>
    )
  }
}

export default GameView
