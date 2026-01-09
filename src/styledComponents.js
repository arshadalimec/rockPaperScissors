import styled from 'styled-components'

export const BgContainer = styled.div`
  background-color: #223a5f;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
`

export const HeaderContainer = styled.div`
  font-family: 'Roboto';
  color: #ffffff;
  width: 60%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-color: #ffffff;
  border-radius: 20px;
  border-width: 1px;
  border-style: solid;
  padding: 15px;
`
export const HeaderBoxes = styled.div`
  width: ${props => (props.score ? '15%' : '20%')};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  border-width: 0px;
  color: ${props => (props.score ? '#223a5f' : '#ffffff')};
  background-color: ${props => (props.score ? '#ffffff' : 'transparent')};
  border-radius: ${props => (props.score ? '10px' : '0px')};
`
export const Heading = styled.h1`
  font-size: ${props => (props.para ? '20px' : '25px')};
  font-family: 'Roboto';
`
export const UlContainer = styled.ul`
  list-style: none;
  padding-left: 0px;
  width: 40%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
`
export const ChoiceBtn = styled.button`
  margin: 10px;
  cursor: pointer;
  background-color: transparent;
  border-width: 0px;
`
export const ChoiceImg = styled.img`
  width: 180px;
  height: 180px;
`
