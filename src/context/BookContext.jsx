import { createContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

export const BookContext = createContext(null)

const READ_LIST_STORAGE_KEY = 'book-vibe-read-books'
const WISHLIST_STORAGE_KEY = 'book-vibe-wishlist'

const loadBookList = (storageKey) => {
    if (typeof window === 'undefined') {
        return []
    }

    try {
        const storedBooks = window.localStorage.getItem(storageKey)
        if (storedBooks === null) {
            return []
        }

        const books = JSON.parse(storedBooks)
        if (
            !Array.isArray(books) ||
            !books.every((book) => book && typeof book === 'object' && Number.isInteger(book.bookId))
        ) {
            throw new Error('Stored book list has an invalid format')
        }

        return books
    } catch (error) {
        console.error(`Unable to load ${storageKey} from localStorage`, error)
        return []
    }
}

const saveBookList = (storageKey, books) => {
    if (typeof window === 'undefined') {
        return
    }

    try {
        window.localStorage.setItem(storageKey, JSON.stringify(books))
    } catch (error) {
        console.error(`Unable to save ${storageKey} to localStorage`, error)
    }
}

const BookProvider = ({ children }) => {
    const [storeBooks, setStoreBooks] = useState(() => loadBookList(READ_LIST_STORAGE_KEY))
    const [wishlistBooks, setWishlistBooks] = useState(() => loadBookList(WISHLIST_STORAGE_KEY))

    useEffect(() => {
        saveBookList(READ_LIST_STORAGE_KEY, storeBooks)
    }, [storeBooks])

    useEffect(() => {
        saveBookList(WISHLIST_STORAGE_KEY, wishlistBooks)
    }, [wishlistBooks])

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