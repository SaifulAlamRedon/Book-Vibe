import React from 'react'
import { Link } from 'react-router'
import bookImg from '../../assets/hero_img.jpg'
const Banner = () => {
    return (
        <div className="hero bg-base-200 min-h-[70vh] rounded-2xl my-8 container mx-auto">
  <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between">
    <Link to="/books/1" aria-label="View book details">
      <img
        src={bookImg}
        alt="A stack of books"
        className="max-w-sm rounded-lg shadow-2xl cursor-pointer"
      />
    </Link>
    <div>
      <h1 className="text-5xl font-bold">Books to Freshen <br />Your Mind and Soul</h1>
      <p className="py-6">
    
      </p>
      <Link to="/books/1" className="btn btn-success mt-4">
        View Book Details
      </Link>
    </div>
  </div>
</div>
    )
}
export default Banner;