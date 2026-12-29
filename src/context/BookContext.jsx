import { createContext, useState } from 'react'
import { toast } from 'react-toastify'

export const BookContext = createContext(null)

const BookProvider = ({ children }) => {
    const [storeBooks, setStoreBooks] = useState([])
    const [wishlistBooks, setWishlistBooks] = useState([])

    const handlerMarkAsRead = (currentBook) => {
        const isAlreadyRead = storeBooks.some(
            (book) => book.bookId === currentBook.bookId
        )

        if (isAlreadyRead) {
            toast.error('Already marked as read')
            return
        }

        const updatedBooks = [...storeBooks, currentBook]
        setStoreBooks(updatedBooks)
        setWishlistBooks((books) =>
            books.filter((book) => book.bookId !== currentBook.bookId)
        )
        toast.success('Book marked as read')
        console.log('Listed books:', updatedBooks)
    }

    const handlerAddToWishlist = (currentBook) => {
        const isAlreadyRead = storeBooks.some(
            (book) => book.bookId === currentBook.bookId
        )

        if (isAlreadyRead) {
            toast.error('This book is already in your read list')
            return
        }

        const isAlreadyWishlisted = wishlistBooks.some(
            (book) => book.bookId === currentBook.bookId
        )

        if (isAlreadyWishlisted) {
            toast.error('Already added to wishlist')
            return
        }

        const updatedWishlist = [...wishlistBooks, currentBook]
        setWishlistBooks(updatedWishlist)
        toast.success('Book added to wishlist')
        console.log('Wishlist books:', updatedWishlist)
    }

    const data = {
        storeBooks,
        handlerMarkAsRead,
        wishlistBooks,
        handlerAddToWishlist,
    }

    return (
        <BookContext.Provider value={data}>
            {children}
        </BookContext.Provider>
    )
}

export default BookProvider;