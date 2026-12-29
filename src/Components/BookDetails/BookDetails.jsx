import React from 'react'
import { useLoaderData, useParams, Link } from 'react-router'
import { useContext } from 'react'
import { BookContext } from '../../context/BookContext'

const BookDetails = () => {

    const { bookId: bookParamsId } = useParams()
    const books = useLoaderData()

    const expectedBook = books.find(
        (book) => book.bookId === Number(bookParamsId)
    )

    const {
        storeBooks,
        handlerMarkAsRead,
        handlerAddToWishlist,
    } = useContext(BookContext)

    if (!expectedBook) {
        return (
            <div className="container mx-auto px-4 py-10" role="alert">
                Book not found.
                <Link to="/books" className="btn btn-outline ml-4">
                    Back to All Books
                </Link>
            </div>
        )
    }

    const {
        bookId,
        bookName,
        author,
        rating,
        tags,
        image,
        review,
        totalPages,
        category,
        publisher,
        yearOfPublishing
    } = expectedBook
    const isAlreadyRead = storeBooks.some((book) => book.bookId === bookId)

    return (
        <div className="min-h-screen bg-base-200/50 py-10">

            <div className="container mx-auto px-4 max-w-6xl">

                <div className="bg-base-100 rounded-2xl shadow-lg overflow-hidden">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 p-6 md:p-10">

                        {/* Book Cover */}
                        <div className="bg-base-200 rounded-2xl flex items-center justify-center p-8 min-h-[400px]">

                            <img
                                src={image}
                                alt={bookName}
                                className="max-h-[450px] w-full object-contain drop-shadow-2xl hover:scale-105 transition duration-500"
                            />

                        </div>

                        {/* Book Information */}
                        <div className="flex flex-col justify-center">

                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="badge badge-primary badge-outline p-3">
                                    {category}
                                </span>

                                <span className="badge badge-secondary badge-outline p-3">
                                    Book ID: {bookId}
                                </span>
                            </div>

                            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
                                {bookName}
                            </h1>

                            <p className="text-base-content/60 mt-3 text-lg">
                                By <span className="font-semibold text-base-content">{author}</span>
                            </p>

                            <div className="divider"></div>

                            {/* Rating */}
                            <div className="flex items-center gap-3">
                                <div className="rating rating-sm">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <input
                                            key={star}
                                            type="radio"
                                            className="mask mask-star-2 bg-orange-400"
                                            checked={star === Math.round(rating)}
                                            readOnly
                                        />
                                    ))}
                                </div>

                                <span className="font-bold">{rating}/5</span>
                            </div>

                            {/* Review */}
                            <div className="mt-5">
                                <h3 className="font-bold text-lg mb-2">
                                    About This Book
                                </h3>

                                <p className="text-base-content/70 leading-7">
                                    {review}
                                </p>
                            </div>

                            {/* Tags */}
                            <div className="mt-6">
                                <h3 className="font-bold mb-3">Book Tags</h3>

                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag, index) => (
                                        <span
                                            key={`${bookId}-${index}`}
                                            className="badge badge-success badge-outline p-3"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="divider"></div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-3">

                                <button className="btn btn-primary px-8" onClick={() => handlerMarkAsRead(expectedBook)}>
                                    Marks as Read
                                </button>

                                <button
                                    className="btn btn-outline btn-secondary px-8"
                                    onClick={() => handlerAddToWishlist(expectedBook)}
                                    disabled={isAlreadyRead}
                                >
                                    {isAlreadyRead ? 'Already in Read List' : 'Add to Wishlist'}
                                </button>

                            </div>

                        </div>

                    </div>

                    {/* Book Specifications */}
                    <div className="border-t border-base-300 p-6 md:p-10">

                        <h2 className="text-2xl font-bold mb-6">
                            Book Information
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                            <div className="bg-base-200 rounded-xl p-5">
                                <p className="text-sm text-base-content/60">
                                    Total Pages
                                </p>
                                <h3 className="text-xl font-bold mt-2">
                                    {totalPages}
                                </h3>
                            </div>

                            <div className="bg-base-200 rounded-xl p-5">
                                <p className="text-sm text-base-content/60">
                                    Publisher
                                </p>
                                <h3 className="text-lg font-bold mt-2">
                                    {publisher}
                                </h3>
                            </div>

                            <div className="bg-base-200 rounded-xl p-5">
                                <p className="text-sm text-base-content/60">
                                    Published Year
                                </p>
                                <h3 className="text-xl font-bold mt-2">
                                    {yearOfPublishing}
                                </h3>
                            </div>

                            <div className="bg-base-200 rounded-xl p-5">
                                <p className="text-sm text-base-content/60">
                                    Category
                                </p>
                                <h3 className="text-xl font-bold mt-2">
                                    {category}
                                </h3>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Back Button */}
                <div className="mt-8 text-center">
                    <Link to="/books" className="btn btn-outline">
                        ← Back to All Books
                    </Link>
                </div>

            </div>

        </div>
    )
}
export default BookDetails;