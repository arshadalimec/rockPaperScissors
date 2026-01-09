import Popup from 'reactjs-popup'

import 'reactjs-popup/dist/index.css'
import {RiCloseLine} from 'react-icons/ri'

import '../../App.css'

const GameRules = () => (
  <div className="popup-container">
    <Popup
      modal
      trigger={
        <button type="button" className="trigger-button">
          RULES
        </button>
      }
    >
      {close => (
        <div className="modal-container">
          <button
            type="button"
            className="close-button"
            onClick={() => close()}
          >
            <RiCloseLine />
          </button>
          <div>
            <img
              src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
              alt="rules"
              className="rules-img"
            />
          </div>
        </div>
      )}
    </Popup>
  </div>
)

export default GameRules
