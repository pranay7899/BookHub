import './index.css'

const NoBooksComponent = ({ searchText }) => {
  return (
    <div className="no-books-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-books-img.png"
        alt="no books"
        className="no-books-image"
      />
      <p className="no-books-text">
        Your search for {searchText} did not find any matches.
      </p>
    </div>
  )
}

export default NoBooksComponent
