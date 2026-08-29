import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import { TailSpin } from 'react-loader-spinner'
import { BsSearch, BsFillStarFill } from 'react-icons/bs'
import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'
import NoBooksComponent from '../NoBooksComponent'
import './index.css'

const bookshelvesList = [
  {
    id: '22526c8e-680e-4419-a041-b05cc239ece4',
    value: 'ALL',
    label: 'All',
  },
  {
    id: '37e09397-f735-467a-880e-a8db5f386802',
    value: 'READ',
    label: 'Read',
  },
  {
    id: '2abac6b7-005d-4c40-817e-001c9494c2b2',
    value: 'CURRENTLY_READING',
    label: 'Currently Reading',
  },
  {
    id: 'e9b615ea-2710-408f-b61d-a80a5f104616',
    value: 'WANT_TO_READ',
    label: 'Want to Read',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const BookShelvesRoute = () => {
  const [activeShelf, setActiveShelf] = useState(bookshelvesList[0].value)
  const [activeShelfLabel, setActiveShelfLabel] = useState(bookshelvesList[0].label)
  const [searchInput, setSearchInput] = useState('')
  const [appliedSearch, setAppliedSearch] = useState('')
  const [booksList, setBooksList] = useState([])
  const [allBooksList, setAllBooksList] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getBooksData = async (shelf = activeShelf, search = appliedSearch) => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/book-hub/books?shelf=${shelf}&search=${search}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(url, options)
      if (response.ok === true) {
        const data = await response.json()
        const updatedData = data.books.map(each => ({
          id: each.id,
          title: each.title,
          readStatus: each.read_status,
          rating: each.rating,
          authorName: each.author_name,
          coverPic: each.cover_pic,
        }))
        setBooksList(updatedData)
        if (search === '' && shelf === 'ALL') {
          setAllBooksList(updatedData)
        }
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getBooksData(activeShelf, appliedSearch)
  }, [activeShelf, appliedSearch])

  const onClickShelf = shelfObj => {
    setActiveShelf(shelfObj.value)
    setActiveShelfLabel(shelfObj.label)
    setSearchInput('')
    setAppliedSearch('')
    setShowSuggestions(false)
  }

  const onChangeSearchInput = event => {
    const value = event.target.value
    setSearchInput(value)
    setAppliedSearch(value)
    setShowSuggestions(true)
  }

  const onClickSearchButton = () => {
    setAppliedSearch(searchInput)
    setShowSuggestions(false)
  }

  const onKeyDownSearchInput = event => {
    if (event.key === 'Enter') {
      setAppliedSearch(searchInput)
      setShowSuggestions(false)
    }
  }

  const onSelectSuggestion = suggestion => {
    setSearchInput(suggestion.title)
    setAppliedSearch(suggestion.title)
    setShowSuggestions(false)
  }

  const sourceList = booksList.length > 0 ? booksList : allBooksList
  const matchingSuggestions = sourceList.filter(
    book =>
      book.title.toLowerCase().includes(searchInput.trim().toLowerCase()) ||
      book.authorName.toLowerCase().includes(searchInput.trim().toLowerCase()),
  )

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <TailSpin color="#0284c7" height={50} width={50} />
    </div>
  )

  const renderSuccessView = () => {
    if (booksList.length === 0) {
      return <NoBooksComponent searchText={appliedSearch} />
    }

    return (
      <ul className="books-list">
        {booksList.map(eachBook => {
          const { id, title, readStatus, rating, authorName, coverPic } = eachBook
          return (
            <li key={id} className="book-item" data-testid="bookItem">
              <Link to={`/books/${id}`} className="book-item-link">
                <img src={coverPic} alt={title} className="book-cover-image" />
                <div className="book-details-info">
                  <h1 className="book-title">{title}</h1>
                  <p className="book-author-name">{authorName}</p>
                  <div className="book-rating-container">
                    <p className="rating-label">Avg Rating</p>
                    <BsFillStarFill className="star-icon" />
                    <p className="rating-value">{rating}</p>
                  </div>
                  <div className="book-status-container">
                    <p className="book-read-status">Status</p>
                    <span className="status-highlight">{readStatus}</span>
                  </div>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    )
  }

  const renderFailureView = () => (
    <SomethingWentWrongComponent
      onClickTryAgain={() => getBooksData(activeShelf, appliedSearch)}
    />
  )

  const renderBooksView = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  const renderSearchInputWrapper = () => (
    <div className="search-container-relative">
      <div className="search-input-wrapper">
        <input
          type="search"
          className="search-input"
          placeholder="Search"
          value={searchInput}
          onChange={onChangeSearchInput}
          onKeyDown={onKeyDownSearchInput}
          onFocus={() => setShowSuggestions(true)}
        />
        <button
          type="button"
          className="search-button"
          data-testid="searchButton"
          onClick={onClickSearchButton}
          aria-label="Search"
        >
          <BsSearch className="search-icon" />
        </button>
      </div>

      {showSuggestions && searchInput.trim().length > 0 && (
        <ul className="search-suggestions-dropdown">
          {matchingSuggestions.length > 0 ? (
            matchingSuggestions.map(suggestion => (
              <li key={suggestion.id} className="suggestion-item">
                <Link
                  to={`/books/${suggestion.id}`}
                  className="suggestion-link"
                  onClick={() => onSelectSuggestion(suggestion)}
                >
                  <img
                    src={suggestion.coverPic}
                    alt={suggestion.title}
                    className="suggestion-cover-img"
                  />
                  <div className="suggestion-info">
                    <p className="suggestion-title">{suggestion.title}</p>
                    <p className="suggestion-author">{suggestion.authorName}</p>
                  </div>
                </Link>
              </li>
            ))
          ) : (
            <li className="no-suggestions-item">No matching books found</li>
          )}
        </ul>
      )}
    </div>
  )

  return (
    <div className="bookshelves-route-container">
      <HeaderComponent />
      <div className="bookshelves-body-content">
        <div className="bookshelves-layout">
          <div className="shelves-filter-sidebar">
            <h1 className="shelves-heading">Bookshelves</h1>
            <ul className="shelves-list">
              {bookshelvesList.map(eachShelf => {
                const isActive = activeShelf === eachShelf.value
                return (
                  <li key={eachShelf.id} className="shelf-item">
                    <button
                      type="button"
                      className={`shelf-button ${isActive ? 'active-shelf' : ''}`}
                      onClick={() => onClickShelf(eachShelf)}
                    >
                      {eachShelf.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="books-content-area">
            <div className="books-header">
              <h1 className="active-shelf-title">{activeShelfLabel} Books</h1>
              <div className="search-container">
                {renderSearchInputWrapper()}
              </div>
            </div>

            {renderBooksView()}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default BookShelvesRoute

