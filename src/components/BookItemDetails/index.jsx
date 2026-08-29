import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Cookies from 'js-cookie'
import { TailSpin } from 'react-loader-spinner'
import { BsFillStarFill } from 'react-icons/bs'
import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const BookItemDetails = () => {
  const [bookDetailsData, setBookDetailsData] = useState({})
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const { id } = useParams()

  const getBookItemDetails = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/book-hub/books/${id}`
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
        const bookDetails = data.book_details
        const updatedData = {
          id: bookDetails.id,
          authorName: bookDetails.author_name,
          coverPic: bookDetails.cover_pic,
          aboutBook: bookDetails.about_book,
          rating: bookDetails.rating,
          readStatus: bookDetails.read_status,
          title: bookDetails.title,
          aboutAuthor: bookDetails.about_author,
        }
        setBookDetailsData(updatedData)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getBookItemDetails()
  }, [id])

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <TailSpin color="#0284c7" height={50} width={50} />
    </div>
  )

  const renderSuccessView = () => {
    const {
      title,
      authorName,
      coverPic,
      rating,
      readStatus,
      aboutAuthor,
      aboutBook,
    } = bookDetailsData

    return (
      <div className="book-item-details-card">
        <div className="book-details-header-section">
          <img src={coverPic} alt={title} className="details-cover-image" />
          <div className="details-main-info">
            <h1 className="details-title">{title}</h1>
            <p className="details-author">{authorName}</p>
            <div className="details-rating-container">
              <p className="details-avg-rating">Avg Rating</p>
              <BsFillStarFill className="details-star-icon" />
              <p className="details-rating-val">{rating}</p>
            </div>
            <div className="details-status-container">
              <p className="details-read-status">Status</p>
              <span className="status-highlight">{readStatus}</span>
            </div>
          </div>
        </div>

        <hr className="details-separator" />

        <div className="details-section">
          <h1 className="section-title">About Author</h1>
          <p className="section-content">{aboutAuthor}</p>
        </div>

        <div className="details-section">
          <h1 className="section-title">About Book</h1>
          <p className="section-content">{aboutBook}</p>
        </div>
      </div>
    )
  }

  const renderFailureView = () => (
    <SomethingWentWrongComponent onClickTryAgain={getBookItemDetails} />
  )

  const renderBookDetailsView = () => {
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

  return (
    <div className="book-details-route-container">
      <HeaderComponent />
      <div className="book-details-body-content">
        {renderBookDetailsView()}
      </div>
      <Footer />
    </div>
  )
}

export default BookItemDetails

