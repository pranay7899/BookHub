import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import { TailSpin } from 'react-loader-spinner'
import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './index.css'

const SlickSlider = Slider.default || Slider

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const sliderSettings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
  ],
}

const HomeRoute = () => {
  const [topRatedBooks, setTopRatedBooks] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const navigate = useNavigate()

  const getTopRatedBooks = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/book-hub/top-rated-books'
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
        const updatedData = data.books.map(eachBook => ({
          id: eachBook.id,
          authorName: eachBook.author_name,
          coverPic: eachBook.cover_pic,
          title: eachBook.title,
        }))
        setTopRatedBooks(updatedData)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getTopRatedBooks()
  }, [])

  const onClickFindBooks = () => {
    navigate('/shelf')
  }

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <TailSpin color="#0284c7" height={50} width={50} />
    </div>
  )

  const renderSuccessView = () => (
    <div className="slider-container">
      <SlickSlider {...sliderSettings}>
        {topRatedBooks.map(eachBook => {
          const { id, title, coverPic, authorName } = eachBook
          return (
            <div key={id} className="top-rated-book-card">
              <Link to={`/books/${id}`} className="top-rated-book-link">
                <img
                  src={coverPic}
                  alt={title}
                  className="top-rated-book-cover"
                />
                <h1 className="top-rated-book-title">{title}</h1>
                <p className="top-rated-book-author">{authorName}</p>
              </Link>
            </div>
          )
        })}
      </SlickSlider>
    </div>
  )

  const renderFailureView = () => (
    <SomethingWentWrongComponent onClickTryAgain={getTopRatedBooks} />
  )

  const renderTopRatedBooksSection = () => {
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
    <div className="home-route-container">
      <HeaderComponent />
      <div className="home-body-content">
        <div className="home-hero-section">
          <h1 className="hero-heading">Find Your Next Favorite Books?</h1>
          <p className="hero-description">
            You are in the right place. Tell us what titles or genres you've
            enjoyed in the past, and we'll give you surprisingly insightful
            recommendations.
          </p>
          <div className="find-books-btn-container">
            <Link to="/shelf" className="find-books-link">
              <button
                type="button"
                className="find-books-button"
                onClick={onClickFindBooks}
              >
                Find Books
              </button>
            </Link>
          </div>
        </div>

        <div className="top-rated-section">
          <div className="top-rated-header">
            <h1 className="top-rated-heading">Top Rated Books</h1>
          </div>
          {renderTopRatedBooksSection()}
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default HomeRoute

