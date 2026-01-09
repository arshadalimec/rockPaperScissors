import {ChoiceBtn, ChoiceImg} from '../../styledComponents'

const PlayingView = props => {
  const {choice, onPlayerClick} = props
  const {id, imageUrl} = choice

  const onChoosing = () => {
    onPlayerClick(id)
  }
  return (
    <li>
      <ChoiceBtn
        type="button"
        data-testid={`${id.toLowerCase()}Button`}
        onClick={onChoosing}
      >
        <ChoiceImg src={imageUrl} alt={id} />
      </ChoiceBtn>
    </li>
  )
}

export default PlayingView
