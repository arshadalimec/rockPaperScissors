import {HeaderContainer, HeaderBoxes, Heading} from '../../styledComponents'

const Header = props => {
  const {score} = props
  return (
    <HeaderContainer>
      <HeaderBoxes>
        <Heading>ROCK PAPER SCISSORS</Heading>
      </HeaderBoxes>
      <HeaderBoxes score>
        <Heading para as="p">
          Score
        </Heading>
        <Heading as="p">{score}</Heading>
      </HeaderBoxes>
    </HeaderContainer>
  )
}

export default Header
