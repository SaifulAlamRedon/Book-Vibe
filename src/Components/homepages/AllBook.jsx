import { use } from 'react'
import { Link } from 'react-router'

const booksPromise = fetch('/booksData.json')
    .then((res) => {
        if (!res.ok) {
            throw new Error('Failed to fetch books data')
        }
        return res.json()
    })

const AllBook = () => {

    const books = use(booksPromise)

    return (
        <div className="min-h-screen bg-base-200/40 py-12">

            <div className="container mx-auto px-4">

              
                <div className="text-center mb-12">
                    <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-2">
                        Discover Your Next Favorite
                    </p>

                    <h2 className="font-extrabold text-3xl md:text-4xl text-base-content">
                        Explore All Books
                    </h2>

                    <p className="text-base-content/60 mt-3 max-w-xl mx-auto">
                        Find your next great read from our collection of amazing books.
                    </p>
                </div>

                {/* Books Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {books.map((book) => (

                        <div
                            key={book.bookId}
                            className="card bg-base-100 shadow-md hover:shadow-xl
                            transition-all duration-300 hover:-translate-y-2
                            border border-base-300/50 overflow-hidden"
                        >

                            {/* Book Image */}
                            <figure className="bg-base-200 p-6">
                                <Link
                                    to={`/books/${book.bookId}`}
                                    aria-label={`View ${book.bookName} details`}
                                >
                                    <img
                                        src={book.image}
                                        alt={book.bookName}
                                        className="h-64 w-full object-contain rounded-lg
                                        transition-transform duration-500 hover:scale-105"
                                    />
                                </Link>
                            </figure>

                            {/* Card Body */}
                            <div className="card-body p-6">

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {book.tags.map((tag, index) => (
                                        <span
                                            key={`${book.bookId}-${tag}-${index}`}
                                            className="badge badge-secondary badge-outline"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Book Name */}
                                <h2 className="card-title text-xl font-bold mt-2">
                                    <Link to={`/books/${book.bookId}`} className="hover:text-primary">
                                        {book.bookName}
                                    </Link>
                                </h2>

                                {/* Author */}
                                <p className="text-base-content/60 text-sm">
                                    By <span className="font-semibold text-base-content">
                                        {book.author}
                                    </span>
                                </p>

                                <p className="flex items-center gap-1 text-sm font-medium">
                                    <span className="text-warning" aria-hidden="true">★</span>
                                    <span aria-label={`Rating: ${book.rating} out of 5`}>
                                        {book.rating} / 5
                                    </span>
                                </p>

                                <div className="divider my-1"></div>

                                {/* Card Footer */}
                                <div className="card-actions justify-between items-center">

                                    <span className="text-sm text-base-content/50">
                                        Book ID: {book.bookId}
                                    </span>

                                    <Link
                                        to={`/books/${book.bookId}`}
                                        className="btn btn-primary btn-sm rounded-lg"
                                    >
                                        View Details
                                    </Link>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    )
}

export default AllBook;
