import { createBrowserRouter } from 'react-router'
import Homepage from '../Pages/homepage/Homepage'
import MainLayout from '../layout/MainLayout'
import Books from '../books/Books'
import ErrorPage from '../ErrorPage/ErrorPage'
import BookDetails from '../Components/BookDetails/BookDetails'
export const router = createBrowserRouter([
  {
    path:'/',
    element:< MainLayout/>,
    children: [
      {
        index: true,
        element: <Homepage />
      },
      {
        path: '/books',
        element: <Books />
      },
      {
        path: '/books/:bookId',
        element: <BookDetails />,
        loader: () => fetch('/booksData.json'),
        hydrateFallbackElement: <div role="status">Loading book details...</div>,
      }
    ],
    errorElement: <ErrorPage />
  }
])
