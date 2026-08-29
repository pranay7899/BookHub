import './index.css'

const SomethingWentWrongComponent = ({ onClickTryAgain }) => {
  return (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="failure-view-image"
      />
      <p className="failure-view-text">
        Something went wrong. Please try again
      </p>
      <button
        type="button"
        className="try-again-button"
        onClick={onClickTryAgain}
      >
        Try Again
      </button>
    </div>
  )
}

export default SomethingWentWrongComponent
