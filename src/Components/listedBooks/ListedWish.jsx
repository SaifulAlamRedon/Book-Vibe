import { useContext } from 'react'
import { Link } from 'react-router'
import { BookContext } from '../../context/BookContext'

const ListedWish = () => {
    const { wishlistBooks } = useContext(BookContext)

    return (
        <section>
            <div className="mb-6 flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold md:text-3xl">My Wishlist</h1>
                    <p className="mt-1 text-base-content/60">
                        {wishlistBooks.length} {wishlistBooks.length === 1 ? 'book' : 'books'} saved
                    </p>
                </div>
            </div>

            {wishlistBooks.length === 0 ? (
                <p className="rounded-2xl bg-base-100 p-8 text-center text-base-content/60 shadow-sm">
                    Your wishlist is empty. Add a book you would like to read.
                </p>
            ) : (
                <div className="grid gap-6 lg:grid-cols-2">
                    {wishlistBooks.map((book) => (
                        <article
                            key={book.bookId}
                            className="card grid overflow-hidden border border-base-300/60 bg-base-100 shadow-sm transition-shadow hover:shadow-lg sm:grid-cols-[minmax(220px,40%)_minmax(0,1fr)]"
                        >
                            <figure className="m-0 flex min-h-72 items-center justify-center bg-base-200 p-5 sm:min-h-[380px]">
                                <Link
                                    to={`/books/${book.bookId}`}
                                    aria-label={`View ${book.bookName} details`}
                                    className="block w-full"
                                >
                                    <img
                                        src={book.image}
                                        alt={book.bookName}
                                        className="mx-auto h-72 w-full max-w-[260px] rounded-lg object-contain sm:h-[380px]"
                                    />
                                </Link>
                            </figure>
                            <div className="card-body gap-3 p-5">
                                <div className="flex flex-wrap gap-2">
                                    <span className="badge badge-primary badge-outline">
                                        {book.category}
                                    </span>
                                    <span className="badge badge-secondary badge-outline">
                                        {book.totalPages} pages
                                    </span>
                                </div>
                                <h2 className="card-title text-xl">
                                    <Link
                                        to={`/books/${book.bookId}`}
                                        className="hover:text-primary"
                                    >
                                        {book.bookName}
                                    </Link>
                                </h2>
                                <p className="text-sm text-base-content/60">
                                    By <span className="font-medium text-base-content">{book.author}</span>
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {book.tags.map((tag) => (
                                        <span key={tag} className="badge badge-success badge-outline">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    <p><span className="text-base-content/60">Rating:</span> {book.rating}/5</p>
                                    <p><span className="text-base-content/60">Published:</span> {book.yearOfPublishing}</p>
                                    <p className="col-span-2">
                                        <span className="text-base-content/60">Publisher:</span> {book.publisher}
                                    </p>
                                </div>
                                <p className="text-sm leading-6 text-base-content/70 line-clamp-3">
                                    {book.review}
                                </p>
                                <Link
                                    to={`/books/${book.bookId}`}
                                    className="btn btn-outline btn-secondary btn-sm mt-auto self-start"
                                >
                                    View Details
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    )
}

export default ListedWish
